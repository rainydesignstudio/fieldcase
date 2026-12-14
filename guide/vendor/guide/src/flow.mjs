const fieldTypes = new Set(["language", "choice", "multi", "toggle", "text"]);
const identifier = /^[A-Za-z][A-Za-z0-9_-]{0,79}$/;

export function localized(value, locale) {
  if (typeof value === "string") return value;
  return value?.[locale] ?? value?.["zh-CN"] ?? value?.["en-US"] ?? "";
}

export function matches(rule, values) {
  if (!rule) return true;
  if (rule.any && !rule.any.some(option => matches(option, values))) return false;
  const value = values.get(rule.field);
  let match = true;
  if (Object.hasOwn(rule, "equals")) match = value === rule.equals;
  if (Object.hasOwn(rule, "notEquals")) match = match && value !== rule.notEquals;
  if (Object.hasOwn(rule, "includes")) match = match && Array.isArray(value) && value.includes(rule.includes);
  if (Object.hasOwn(rule, "present")) match = match && hasValue(value) === rule.present;
  return match && matches(rule.and, values);
}

export function hasValue(value) {
  return Array.isArray(value) ? value.length > 0 : value !== undefined && value !== null && value !== "";
}

function assertConfig(condition, reason) {
  if (!condition) throw new Error("Epic Guide · " + reason);
}

export function validateConfig(config) {
  assertConfig(config?.schemaVersion === 1 && identifier.test(config.id ?? ""), "Invalid configuration identity");
  assertConfig(Array.isArray(config.steps) && config.steps.length >= 2, "At least one step and a review are required");
  const ids = new Set();
  const fields = new Set();
  const validateCondition = (rule) => {
    if (!rule) return;
    assertConfig(typeof rule === "object", "Expected a condition object");
    if (Object.hasOwn(rule, "any")) {
      assertConfig(Array.isArray(rule.any) && rule.any.length > 0, "Expected alternatives for the condition");
      rule.any.forEach(validateCondition);
    } else {
      assertConfig(fields.has(rule.field), "Conditions must refer to an earlier field");
    }
    validateCondition(rule.and);
  };
  for (const [index, step] of config.steps.entries()) {
    assertConfig(identifier.test(step.id ?? "") && !ids.has(step.id), "Each step needs a unique ID");
    ids.add(step.id);
    assertConfig(["page", "welcome", "review"].includes(step.view ?? "page"), "Unsupported step view");
    if (step.view === "welcome") assertConfig(index === 0, "Welcome belongs at the start");
    assertConfig((step.view === "review") === (index === config.steps.length - 1), "Review belongs at the end");
    validateCondition(step.when);
    if (step.supplementWhen) {
      assertConfig(step.when && step.fields?.length, "A supplemental step needs a condition and a field");
      validateCondition(step.supplementWhen);
    }
    if (step.view === "review") assertConfig(!step.when, "The review must always be available");
    for (const field of step.fields ?? []) {
      assertConfig(identifier.test(field.id ?? "") && !fields.has(field.id), "Each field needs a unique ID");
      assertConfig(fieldTypes.has(field.type), "Unsupported field type");
      validateCondition(field.when);
      validateCondition(field.enabledWhen);
      validateCondition(field.defaultWhen);
      if (["language", "choice", "multi"].includes(field.type)) {
        const options = field.options ?? [];
        assertConfig(Array.isArray(options) && options.length > 0, "A choice needs options");
        const values = options.map(option => option.value);
        assertConfig(values.every(value => typeof value === "string" && value.trim() !== "") && new Set(values).size === values.length, "Option values must be unique strings");
        options.forEach(option => validateCondition(option.when));
      }
      fields.add(field.id);
    }
  }
  return config;
}

function usable(field, value) {
  if (field.type === "toggle") return typeof value === "boolean" ? value : undefined;
  if (field.type === "text") return typeof value === "string" ? value : undefined;
  const allowed = new Set(field.options.map(option => option.value));
  if (field.type === "multi") {
    if (!Array.isArray(value)) return undefined;
    const selected = new Set(value.filter(item => allowed.has(item)));
    return field.includeEmpty ? field.options.map(option => option.value).filter(item => selected.has(item)) : [...selected];
  }
  return allowed.has(value) ? value : undefined;
}

export function evaluateFlow(config, edits) {
  const active = [];
  const values = new Map();
  const available = new Map();
  const supplements = [];
  for (const step of config.steps) {
    const supplement = step.supplementWhen && matches(step.supplementWhen, values)
      && edits.has(step.fields[0].id);
    if (!matches(step.when, values) && !supplement) continue;
    const fields = [];
    for (const spec of step.fields ?? []) {
      if (!matches(spec.when, values)) continue;
      const field = { ...spec, options: spec.options?.filter(option => matches(option.when, values)) ?? [] };
      const edited = usable(field, edits.get(field.id));
      if (edits.has(field.id)) {
        if (edited === undefined) edits.delete(field.id);
        else edits.set(field.id, edited);
      }
      const planned = field.defaultWhen ? matches(field.defaultWhen, values) : field.default;
      const value = edited ?? usable(field, planned);
      if (!matches(field.enabledWhen, values)) {
        field.disabled = true;
        field.draftValue = value;
      }
      values.set(field.id, field.disabled ? undefined : value);
      available.set(field.id, field);
      fields.push(field);
    }
    (supplement ? supplements : active).push({ ...step, fields });
  }
  for (const id of edits.keys()) if (!available.has(id)) edits.delete(id);
  if (supplements.length) active.splice(-1, 0, ...supplements);
  return { active, values, available };
}

export function isRelativePath(value) {
  return !/^(?:[~\/\\]|[A-Za-z]:)/.test(value)
    && !value.split(/[\/\\]/).some(piece => piece === ".." || piece === ".git")
    && !/[\u0000-\u001f]/.test(value);
}

export function fieldError(field, value) {
  if (field.disabled) return null;
  if (field.type === "text" && typeof value === "string") {
    const text = value.trim();
    if (field.maxLength && value.length > field.maxLength) return "length";
    if (text && field.relativePath && !isRelativePath(text)) return "path";
    return field.required && !text ? "required" : null;
  }
  return field.required && !hasValue(value) ? "required" : null;
}

export function validStep(step, values) {
  return step.fields.every(field => !fieldError(field, values.get(field.id)));
}

export function answerText(field, value, locale, strings) {
  if (field.includeEmpty && Array.isArray(value) && !value.length) return localized(field.emptyLabel, locale);
  if (!hasValue(value)) return "";
  if (field.type === "toggle") return value ? strings.on : strings.off;
  if (field.type === "text") return value.trim();
  const selected = Array.isArray(value) ? value : [value];
  return selected.map(id => localized(field.options.find(option => option.value === id)?.label, locale)).filter(Boolean).join(locale === "zh-CN" ? "、" : ", ");
}

export function createAnswer(config, flow, confirmed, locale) {
  const entries = [];
  for (const step of flow.active) {
    if (step.view === "review") continue;
    if (!confirmed.has(step.id) || !validStep(step, flow.values)) throw new Error("The form has unconfirmed or invalid steps");
    for (const field of step.fields) {
      const value = flow.values.get(field.id);
      if (field.includeEmpty && Array.isArray(value)) entries.push([field.id, value]);
      else if (hasValue(value) && !(field.type === "text" && !value.trim())) entries.push([field.id, field.type === "text" ? value.trim() : value]);
    }
  }
  return { schemaVersion: 1, guideId: config.id, locale, answers: Object.fromEntries(entries) };
}
