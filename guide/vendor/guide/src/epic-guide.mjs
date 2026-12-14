import { fieldError, validateConfig, localized, evaluateFlow, validStep, answerText, createAnswer, matches, projectPlan } from "./flow.mjs";
import { renderProjectComparison, uiText, choiceListMarkup, shellMarkup, drawRail, appendPendingSlot, welcomeMarkup, stepMarkup, reviewMarkup, resultMarkup, resultFooterMarkup, updateScene } from "./views.mjs";

let mountedCount = 0;

export function codexSubmit(api) {
  if (typeof api?.sendFollowUpMessage !== "function") return null;
  return async (answer, json) => {
    const title = answer.locale === "zh-CN" ? "提交行匣 JSON 到当前会话" : "Submit Fieldcase JSON to this chat";
    const result = await api.sendFollowUpMessage({ title, prompt: json });
    if (result === false || result?.cancelled || result?.status === "cancelled" || result?.status === "canceled") {
      throw new Error("Submission cancelled");
    }
    return result;
  };
}

export function mountEpicGuide(container, configuration, options = {}) {
  const config = validateConfig(configuration);
  const instance = "epic-" + ++mountedCount;
  const motion = () => options.motion !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const receiver = () => options.onSubmit ?? (options.nativeSubmit === false ? null : codexSubmit(options.codex ?? window.openai));
  const edits = new Map();
  const confirmed = new Set();
  const rejectedEmptyFields = new Set();
  let rejectionAnimations = [];
  let flow = evaluateFlow(config, edits);
  let current = flow.active[0].id;
  let locale = options.locale ?? config.defaultLocale ?? "zh-CN";
  let intro = Boolean(flow.active[0].view === "welcome" && motion());
  let workGroup = 0;
  let changing = false;
  let preview = false;
  let result = null;
  let json = "";
  let status = "";
  let editingIdentity = false;
  let lastTool = null;
  let sending = false;
  let sent = false;
  let railFlight = null;
  let collecting = null;
  let returning = null;
  let timer = null;
  let greetingEpoch = 0;
  let temporaryScene = "";
  const listeners = new AbortController();
  const listen = { signal: listeners.signal };
  container.innerHTML = shellMarkup(instance, intro, locale);
  const root = container.firstElementChild;
  if (options.embedded) root.dataset.embedded = "";
  if (["light", "dark"].includes(options.appearance)) root.dataset.appearance = options.appearance;
  if (!motion()) root.dataset.motion = "off";
  const panel = root.querySelector("[data-guide-panel]");
  const content = root.querySelector("[data-guide-content]");
  const introButton = root.querySelector("[data-guide-welcome]");
  const pane = root.querySelector("[data-pane]");
  const layout = root.querySelector("[data-layout]");
  const rail = root.querySelector("[data-rail]");
  const choiceList = root.querySelector("[data-choice-list]");
  let choiceTrigger = null;
  const heading = () => panel.querySelector("h1");
  const step = () => flow.active.find(item => item.id === current);
  const delay = (callback, ms) => window.setTimeout(callback, ms);
  const nextButton = () => panel.querySelector('[data-action="next"], [data-action="prepare"]');
  const textInputs = () => Array.from(panel.querySelectorAll('input[type="text"][data-field]'));

  function inputError(input) {
    const id = input.dataset.field;
    const field = flow.available.get(id);
    return field ? fieldError(field, flow.values.get(id)) : null;
  }

  function optionEditorId(id, value) {
    const option = flow.available.get(id)?.options.find(item => item.value === value);
    const editor = option?.inputFields?.find(fieldId => {
      const field = flow.available.get(fieldId);
      return field?.type === "text" && !field.disabled;
    });
    return editor ? instance + "-" + editor : "";
  }

  function focusInput(input) {
    input.focus({ preventScroll: true });
    const scroll = input.closest("[data-scroll]");
    if (!scroll) return;
    const field = input.getBoundingClientRect();
    const bounds = scroll.getBoundingClientRect();
    if (field.top < bounds.top) scroll.scrollTop -= bounds.top - field.top;
    else if (field.bottom > bounds.bottom) scroll.scrollTop += field.bottom - bounds.bottom;
  }

  function isSigning() {
    return canAddIdentity() && !!result && Object.hasOwn(result.answers,"gitIdentity");
  }
  function forgetIdentity(){
    for(const id of ["gitIdentity","gitName","gitEmail"])edits.delete(id);
    confirmed.delete("git-identity");
    editingIdentity=false;
  }

  function canAddIdentity() {
    const step = config.steps.find(item => item.id === "git-identity");
    return Boolean(step?.supplementWhen && matches(step.supplementWhen, flow.values));
  }

  function syncFlow() {
    const previous = flow;
    flow = evaluateFlow(config, edits);
    const signature = (item, state) => JSON.stringify(item?.fields.map(field => [
      field.id, field.options.map(option => option.value), state.values.get(field.id)
    ]));
    for (const id of confirmed) {
      const existing = flow.active.find(item => item.id === id);
      const before = previous.active.find(item => item.id === id);
      if (!existing || !validStep(existing, flow.values) || signature(existing, flow) !== signature(before, previous)) {
        confirmed.delete(id);
      }
    }
  }

  function stepLabel(item) {
    const t = uiText(locale);
    if (item.railFromNote) {
      const note = item.noteCases?.find(row => matches(row.when, flow.values));
      if (note) return localized(note.text, locale);
    }
    const answer = item.fields.find(field => field.type !== "text");
    const value = answer && answerText(answer, flow.values.get(answer.id), locale, t);
    return [localized(item.title, locale), value].filter(Boolean).join(" · ");
  }

  function railEntry(item) {
    const value = flow.values.get("decision" + item.ordinal);
    const pending = Boolean(item.comparison && (value === "later" || value === "request"));
    const prefix = pending ? (locale === "zh-CN" ? "待裁定 · " : "Pending · ") : "";
    return { id:item.id, pending, label:prefix + stepLabel(item) };
  }

  function railEntries() {
    const here = flow.active.findIndex(item => item.id === current);
    return flow.active.slice(0, here).filter(item => confirmed.has(item.id)).map(railEntry);
  }

  function fitRailLabel(slot) {
    const label = slot?.querySelector(".epic-rail-label");
    if (!label) return;
    label.style.removeProperty("--rail-label-offset");
    const bounds = label.getBoundingClientRect();
    const frame = root.getBoundingClientRect();
    const offset = Math.max(frame.left + 8 - bounds.left, Math.min(0, frame.right - 8 - bounds.right));
    if (offset) label.style.setProperty("--rail-label-offset", offset + "px");
  }

  function closeChoiceList(restore = false) {
    if (!choiceTrigger) return;
    const trigger = choiceTrigger;
    choiceTrigger = null;
    trigger.setAttribute("aria-expanded", "false");
    choiceList.hidden = true;
    if (restore && trigger.isConnected) trigger.focus({ preventScroll: true });
  }

  function positionChoiceList() {
    if (!choiceTrigger) return;
    const anchor = choiceTrigger.getBoundingClientRect();
    const frame = root.getBoundingClientRect();
    if (anchor.bottom < frame.top || anchor.top > frame.bottom) {
      closeChoiceList();
      return;
    }
    const inset = 8;
    const gap = 6;
    const width = frame.width - 2 * inset;
    choiceList.style.minWidth = Math.min(width, Math.max(anchor.width, 128)) + "px";
    choiceList.style.maxWidth = width + "px";
    const below = Math.max(0, frame.bottom - anchor.bottom - gap - inset);
    const above = Math.max(0, anchor.top - frame.top - gap - inset);
    const flip = below < choiceList.scrollHeight && above > below;
    choiceList.style.maxHeight = (flip ? above : below) + "px";
    const size = choiceList.getBoundingClientRect();
    choiceList.style.left = Math.max(frame.left + inset, Math.min(anchor.left, frame.right - size.width - inset)) + "px";
    choiceList.style.top = (flip ? anchor.top - gap - size.height : anchor.bottom + gap) + "px";
  }

  function openChoiceList(trigger) {
    if (choiceTrigger === trigger) {
      closeChoiceList(true);
      return;
    }
    closeChoiceList();
    const field = flow.available.get(trigger.dataset.field);
    if (!field || field.disabled) return;
    choiceTrigger = trigger;
    trigger.setAttribute("aria-expanded", "true");
    choiceList.setAttribute("aria-label", trigger.getAttribute("aria-label"));
    choiceList.innerHTML = choiceListMarkup(field, flow.values.get(field.id), locale);
    choiceList.hidden = false;
    positionChoiceList();
    const selected = choiceList.querySelector('[aria-selected="true"]') ?? choiceList.firstElementChild;
    if (!choiceList.hidden) selected?.focus();
  }

  function draw(focus = false, restoreId = "", scrollTop = 0) {
    closeChoiceList();
    const item = step();
    root.dataset.page = result ? "result" : current;
    const comparing = renderProjectComparison(root, result ? null : item, flow, locale);
    const hasScene = comparing || (!result && updateScene(root, item, flow, temporaryScene));
    if (result) root.querySelector("[data-scene-anchor]").hidden = true;
    pane.dataset.centered = String(!hasScene);
    layout.dataset.centered = String(!hasScene);
    rail.style.visibility = result ? "hidden" : "";
    if (!collecting && !returning) drawRail(rail, result ? [] : railEntries(), locale);
    lastTool = null;
    if (result) panel.innerHTML = resultMarkup(locale, json, status, Boolean(receiver()), sent, sending, instance,
      Boolean(item.requestLabel), options.embedded, canAddIdentity(), isSigning(),
      Boolean(item.projectSite && projectPlan(item.projectSite, result.answers).pending.length));
    else if (item.view === "welcome") panel.innerHTML = welcomeMarkup(config, item, flow.values, locale, instance);
    else if (item.view === "review") panel.innerHTML = reviewMarkup(item, flow, locale, preview);
    else panel.innerHTML = stepMarkup(item, flow, locale, instance, {
      first: flow.active[0] === item || (item.secondary && flow.active[0].view === "welcome" && flow.active[1] === item),
      valid: validStep(item, flow.values), group: workGroup,
      revealProtection: motion() && !panel.querySelector('[data-field="protectionTargets"]'),
    });
    const scroll = panel.querySelector("[data-scroll]");
    if (scrollTop && scroll) scroll.scrollTop = scrollTop;
    const restore = restoreId ? Array.from(panel.querySelectorAll("[id]")).find(node => node.id === restoreId) : null;
    if (restore?.matches('input[type="text"]')) focusInput(restore);
    else if (restore) restore.focus({ preventScroll: true });
    else if (focus) heading()?.focus({ preventScroll: true });
    container.lang = locale;
    syncNextButton();
  }

  function syncNextButton() {
    const button = nextButton();
    if (!button) return;
    const invalidFields = new Set();
    let emptyField = false;
    for (const input of textInputs()) {
      const id = input.dataset.field;
      const error = inputError(input);
      if (flow.available.get(id)?.occupied) {
        const warning = panel.querySelector("[data-name-warning]");
        if (warning) warning.hidden = error !== "folder";
      }
      if (error) invalidFields.add(id);
      if (error === "required") emptyField = true;
      if (error && (error !== "required" || rejectedEmptyFields.has(id))) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    for (const id of rejectedEmptyFields) {
      if (!invalidFields.has(id)) rejectedEmptyFields.delete(id);
    }
    const idle = !changing && !collecting && !returning && !sending;
    const ready = idle
      && (step().view === "review" ? !preview : validStep(step(), flow.values));
    const incomplete = idle && button.dataset.action === "next" && emptyField;
    button.disabled = !ready && !incomplete;
    button.toggleAttribute("data-missing-fields", incomplete);
    const label = button.querySelector(".guide-nav-label > span");
    if (label) {
      const t = uiText(locale);
      label.textContent = incomplete ? t.requiredEmpty : t.next;
      if (incomplete) button.setAttribute("aria-description", t.requiredEmpty);
      else button.removeAttribute("aria-description");
    }
    if (incomplete) button.setAttribute("aria-disabled", "true");
    else button.removeAttribute("aria-disabled");
    if ("ready" in button.dataset) button.dataset.ready = String(ready);
  }

  function showMissingInputs() {
    const missing = textInputs().filter(input => inputError(input) === "required");
    if (!missing.length) return;
    for (const input of missing) rejectedEmptyFields.add(input.dataset.field);
    syncNextButton();
    focusInput(missing[0]);
    for (const animation of rejectionAnimations) animation.cancel();
    rejectionAnimations = [];
    if (!motion()) return;
    const shake = ["0 0", "-4px 0", "4px 0", "-2px 0", "0 0"].map(translate => ({ translate }));
    const bounce = ["0 0", "0 -4px", "0 0"].map(translate => ({ translate }));
    const next = nextButton();
    if (next) rejectionAnimations.push(next.animate(shake, { duration: 230, easing: "ease-out" }));
    for (const input of missing) {
      const shell = input.closest(".fieldcase-input-shell");
      if (shell) rejectionAnimations.push(shell.animate(bounce, { duration: 230, easing: "ease-out" }));
    }
  }

  function finishIntro() {
    if (!intro) return;
    intro = false;
    window.clearTimeout(timer);
    introButton.hidden = true;
    content.hidden = false;
    content.inert = false;
    heading()?.focus({ preventScroll: true });
    const form = panel.querySelector(".guide-welcome");
    if (!motion() || !form) return;
    const wave = form.querySelector("[data-guide-wave]");
    const typed = form.querySelector("[data-guide-typed]");
    const greeting = form.querySelector("[data-guide-greeting]");
    const lines = [...form.querySelectorAll("[data-guide-line]")];
    const completeText = typed.textContent;
    const epoch = ++greetingEpoch;
    wave.dataset.waving = "true";
    typed.textContent = "";
    greeting.dataset.expanded = "true";
    for (const line of lines) {
      line.style.visibility = "hidden";
      line.inert = true;
    }
    const alive = () => form.isConnected && epoch === greetingEpoch;
    delay(() => {
      if (!alive()) return;
      wave.dataset.waving = "false";
      const characters = Array.from(completeText);
      const speed = locale === "zh-CN" ? 75 : 46;
      let offset = 0;
      const tick = () => {
        if (!alive()) return;
        offset += 1;
        typed.textContent = characters.slice(0, offset).join("");
        if (offset < characters.length) delay(tick, speed);
        else {
          greeting.dataset.expanded = "false";
          lines.forEach((line, index) => delay(() => {
            if (!alive()) return;
            line.style.visibility = "";
            line.inert = false;
            line.animate([{ opacity: 0, translate: "0 0.75rem" }, { opacity: 1, translate: "0 0" }], { duration: 500, easing: "cubic-bezier(.2,0,0,1)" });
          }, 160 + index * 180));
        }
      };
      tick();
    }, 480);
  }

  function skipIntro() {
    if (!intro || introButton.dataset.leaving === "true") return;
    introButton.dataset.leaving = "true";
    delay(finishIntro, motion() ? 200 : 0);
  }

  function anchorText() {
    if (!motion()) return null;
    let selected = panel.querySelector('[aria-pressed="true"] [data-language-title], input[type="radio"]:checked + label [data-choice-title], input[type="checkbox"]:checked + label [data-choice-title], [data-field][type="text"], [data-note]');
    let label = selected?.matches("input") ? selected.value : selected?.textContent.trim();
    if (!label?.trim()) {
      selected = heading();
      label = selected?.textContent.trim();
    }
    if (!selected || !label) return null;
    const style = getComputedStyle(selected);
    let box;
    if (selected.matches("input")) {
      const field = selected.getBoundingClientRect();
      const canvas = document.createElement("canvas").getContext("2d");
      if (!canvas) return null;
      canvas.font = style.font;
      const height = Number.parseFloat(style.lineHeight) || field.height;
      const left = Number.parseFloat(style.paddingLeft) || 0;
      const right = Number.parseFloat(style.paddingRight) || 0;
      const width = Math.min(canvas.measureText(label).width, field.width - left - right);
      box = new DOMRect(field.left + left, field.top + (field.height - height) / 2, width, height);
    } else {
      const range = document.createRange();
      range.selectNodeContents(selected);
      box = range.getBoundingClientRect();
    }
    if (box.width <= 0 || box.height <= 0) return null;
    // An incoming panel is still translating when its return flight starts.
    const [offsetX, offsetY] = (getComputedStyle(panel).translate || "").split(/\s+/).map(Number.parseFloat);
    const rect = new DOMRect(box.left - (offsetX || 0), box.top - (offsetY || 0), box.width, box.height);
    const lineHeight = Number.parseFloat(style.lineHeight);
    const wrapped = !selected.matches("input") && box.height > lineHeight * 1.2;
    return { selected, rect, font: style.font, letterSpacing: style.letterSpacing, label, wrapped };
  }

  function animateAnswer(anchor, point, id, reverse = false) {
    if (!anchor?.label || !point?.width || !motion()) return;
    const { rect } = anchor;
    railFlight?.remove();
    const item = document.createElement("span");
    railFlight = item;
    item.className = "epic-flight pointer-events-none fixed z-60 flex origin-center items-center justify-center overflow-hidden whitespace-nowrap rounded-full text-primary";
    item.setAttribute("aria-hidden", "true");
    item.dataset.reverse = String(reverse);
    item.dataset.flightStep = id;
    if (anchor.wrapped) item.dataset.wrapped = "true";
    item.textContent = anchor.label;
    Object.assign(item.style, {
      left: rect.left + "px", top: rect.top + "px", width: rect.width + "px", height: rect.height + "px",
      font: anchor.font, letterSpacing: anchor.letterSpacing,
    });
    item.style.setProperty("--guide-dx", (point.left + point.width / 2 - rect.left - rect.width / 2) + "px");
    item.style.setProperty("--guide-dy", (point.top + point.height / 2 - rect.top - rect.height / 2) + "px");
    item.style.setProperty("--guide-sx", Math.min(1, point.width / rect.width));
    item.style.setProperty("--guide-sy", Math.min(1, point.height / rect.height));
    root.append(item);
    return item;
  }

  function watchFlight(state, fraction, phase, finish) {
    const flight = state.flight;
    const duration = (Number.parseFloat(getComputedStyle(flight).animationDuration) || .72) * 1000;
    const animation = flight.getAnimations().find(item => item.animationName === "guide-collect");
    if (animation) {
      const track = () => {
        if (!flight.isConnected) return;
        const { localTime, duration: actualDuration } = animation.effect.getComputedTiming();
        if (typeof localTime === "number" && localTime >= actualDuration * fraction) phase();
        else state.frame = window.requestAnimationFrame(track);
      };
      state.frame = window.requestAnimationFrame(track);
    } else {
      state.phaseTimer = delay(phase, duration * fraction);
    }
    state.finishTimer = delay(() => finish(state), duration + 60);
    flight.addEventListener("animationend", () => finish(state), { once: true });
  }

  function stopFlight(state) {
    window.cancelAnimationFrame(state.frame);
    window.clearTimeout(state.phaseTimer);
    window.clearTimeout(state.finishTimer);
    state.flight?.remove();
  }

  function collectPoint(entry) {
    const measure = rail.cloneNode(true);
    measure.classList.add("guide-rail-measure");
    measure.setAttribute("aria-hidden", "true");
    measure.inert = true;
    measure.style.insetBlockStart = rail.offsetTop + "px";
    const slot = appendPendingSlot(measure, entry, locale);
    delete slot.dataset.arriving;
    root.append(measure);
    try {
      return slot.querySelector("[data-step-dot]").getBoundingClientRect();
    } finally {
      measure.remove();
    }
  }

  function startCollect(anchor) {
    if (!anchor || !motion()) return;
    const entry = railEntry(step());
    const point = collectPoint(entry);
    if (!point.width || !point.height) return;
    const slot = appendPendingSlot(rail, entry, locale);
    const flight = animateAnswer(anchor, point, current);
    if (!flight) { slot.remove(); return; }
    const state = collecting = { slot, flight, label: anchor.selected };
    state.label.setAttribute("data-flight-origin", "");
    watchFlight(state, .72, () => { delete slot.dataset.arriving; }, finishCollect);
  }

  function finishCollect(state = collecting, settle = true) {
    if (!state || state !== collecting) return;
    collecting = null;
    stopFlight(state);
    state.label.removeAttribute("data-flight-origin");
    if (settle) {
      delete state.slot.dataset.arriving;
      delete state.slot.dataset.inTransit;
      state.slot.removeAttribute("aria-hidden");
      state.slot.inert = false;
    }
    syncNextButton();
  }

  function pinReturnPoint(id) {
    if (!motion()) return null;
    const dot = rail.querySelector('[data-step-slot="' + id + '"] [data-step-dot]');
    if (!dot) return null;
    const inFlight = railFlight?.isConnected && railFlight.dataset.flightStep === id;
    const point = (inFlight ? railFlight : dot).getBoundingClientRect();
    if (!point.width || !point.height) return null;
    const marker = document.createElement("span");
    marker.dataset.returnPoint = id;
    marker.setAttribute("aria-hidden", "true");
    marker.className = "epic-return-point pointer-events-none fixed z-60 rounded-full bg-accent";
    Object.assign(marker.style, {
      left: point.left + "px", top: point.top + "px", width: point.width + "px", height: point.height + "px",
    });
    root.append(marker);
    // Leave the old slots in place while the panel transitions.
    dot.style.visibility = "hidden";
    rail.inert = true;
    railFlight?.remove();
    return { id, point, marker, dot };
  }

  function trimReturnSlots() {
    const remaining = new Set(railEntries().map(entry => entry.id));
    for (const slot of rail.querySelectorAll("[data-step-slot]")) {
      if (!remaining.has(slot.dataset.stepSlot)) slot.remove();
    }
    rail.inert = false;
  }

  function finishReturn(state = returning) {
    if (!state || state !== returning) return;
    returning = null;
    stopFlight(state);
    window.clearTimeout(state.trimTimer);
    state.marker.remove();
    state.dot.style.visibility = "";
    state.landing?.removeAttribute("data-return-landing");
    trimReturnSlots();
    syncNextButton();
  }

  function playReturn(state) {
    const landing = anchorText();
    const flight = animateAnswer(landing, state.point, state.id, true);
    state.marker.remove();
    if (!flight) { finishReturn(state); return; }
    state.flight = flight;
    state.landing = landing.selected;
    state.landing.setAttribute("data-return-landing", "");
    watchFlight(state, .12, () => {
      // Start closing the old slots only once the returning dot has left the rail.
      const remaining = new Set(railEntries().map(entry => entry.id));
      for (const slot of rail.querySelectorAll("[data-step-slot]")) {
        if (remaining.has(slot.dataset.stepSlot)) continue;
        slot.inert = true;
        slot.dataset.departing = "true";
      }
      state.trimTimer = delay(trimReturnSlots, 200);
    }, finishReturn);
  }

  function move(id, { back = false, anchor = null, showPreview = false, answer = null, sendRequest = false } = {}) {
    if (changing || sending || !flow.active.some(item => item.id === id)) return;
    finishReturn();
    if (back) returning = pinReturnPoint(id);
    finishCollect(collecting, !returning);
    if (!back) startCollect(anchor);
    changing = true;
    panel.inert = true;
    panel.dataset.direction = back ? "back" : "forward";
    panel.dataset.leaving = "true";
    const nextJson = answer ? JSON.stringify(answer, null, 2) + "\n" : "";
    if (answer) {
      const added = editingIdentity && canAddIdentity() && answer.answers.gitIdentity;
      status = added ? (locale === "zh-CN" ? "已附署名选择，可随时取消。" : "Identity included. You can remove it.") : "";
      editingIdentity = false;
      sent = false;
    }
    const finish = () => {
      result = answer;
      json = nextJson;
      current = id;
      preview = showPreview;
      temporaryScene = "";
      draw();
      panel.inert = false;
      panel.dataset.leaving = "false";
      heading()?.focus({ preventScroll: true });
      if (returning) playReturn(returning);
      changing = false;
      syncNextButton();
    };
    if (motion()) delay(finish, 200);
    else finish();
    // The native bridge must be called while the user's request click is active.
    if (sendRequest) void send(answer, nextJson);
  }

  function setField(id, value, target) {
    finishReturn();
    if (config.site?.workflow === "bringProject" && value !== flow.values.get(id)) {
      for (const [index, rule] of config.site.conflicts.entries()) {
        if (id === "scope" || (id === "repo" && rule.kind === "commit")) {
          const key = "decision" + (index + 1);
          edits.delete(key);
          edits.delete(key + "Note");
          confirmed.delete("project-" + key);
        }
      }
      if (id === "scope") edits.delete("handoff");
    }
    const oldStep = step();
    const oldSignature = oldStep.fields.map(f => f.id + ":" + f.options.map(o => o.value)).join("|");
    const oldLocale = locale;
    if (id === "workflow" && value !== flow.values.get(id)) {
      for (const key of edits.keys()) if (key !== "interfaceLanguage") edits.delete(key);
    }
    if (id === "sector" && value !== flow.values.get(id)) {
      edits.delete("preset");
      for (const key of ["gitIdentity", "gitName", "gitEmail"]) edits.delete(key);
    }
    if (id === "preset" && value !== flow.values.get(id)) {
      for (const key of ["gitIdentity", "gitName", "gitEmail"]) edits.delete(key);
    }
    edits.set(id, value);
    temporaryScene = "";
    syncFlow();
    if (flow.available.get(id)?.type === "language") locale = flow.values.get(id) ?? config.defaultLocale ?? "zh-CN";
    const newSignature = step().fields.map(f => f.id + ":" + f.options.map(o => o.value)).join("|");
    if (target?.type === "text" && oldSignature === newSignature && oldLocale === locale) {
      syncNextButton();
      updateScene(root, step(), flow, temporaryScene);
      return;
    }
    const optionValue = target?.matches('input:checked') ? target.value : target?.dataset.action === "open-list" ? value : "";
    const editorId = optionValue ? optionEditorId(id, optionValue) : "";
    draw(false, editorId || target?.id, panel.querySelector("[data-scroll]")?.scrollTop);
    if (target?.dataset.action === "language") {
      Array.from(panel.querySelectorAll('[data-action="language"]')).find(button => button.dataset.value === value)?.focus({ preventScroll: true });
    }
  }

  function nextStep() {
    const item = step();
    if (changing || collecting || returning || sending) return;
    if (!validStep(item, flow.values)) {
      showMissingInputs();
      return;
    }
    const index = flow.active.indexOf(item);
    const next = flow.active[index + 1];
    if (!next) return;
    const anchor = anchorText();
    confirmed.add(item.id);
    move(next.id, { anchor });
  }

  function back(id) {
    if (result) return move(current, { back: true });
    if (current === "git-identity" && editingIdentity && !id && canAddIdentity()) {
      forgetIdentity();
      syncFlow();
      return move("review", { back: true, answer: createAnswer(config, flow, confirmed, locale) });
    }
    if (id && editingIdentity && id !== "git-identity") {
      forgetIdentity();
      syncFlow();
    }
    if (preview && !id) {
      const from = flow.active.find(item => item.secondary);
      if (from) move(from.id, { back: true });
      return;
    }
    const index = flow.active.findIndex(item => item.id === current);
    const previous = id ?? flow.active[index - 1]?.id;
    if (previous) move(previous, { back: true });
  }

  async function send(answer = result, payload = json) {
    const submit = receiver();
    if (!answer || !submit || sending || sent) return;
    sending = true;
    report(uiText(locale).sendPending);
    syncResultFooter();
    try {
      await submit(structuredClone(answer), payload);
      sent = true;
      report(uiText(locale).sent);
    } catch {
      report(uiText(locale).sendError);
    } finally {
      sending = false;
      if (root.isConnected && !changing) {
        syncResultFooter();
        heading()?.focus({ preventScroll: true });
      }
    }
  }

  function prepareAnswer() {
    if (preview || result || changing || collecting || returning || sending || step().readOnly) return;
    const request = Boolean(step().requestLabel);
    if (request && validStep(step(), flow.values)) confirmed.add(current);
    const invalid = flow.active.find(item => item.view !== "review" && (!confirmed.has(item.id) || !validStep(item, flow.values)));
    if (invalid) return move(invalid.id, { back: true });
    move(current, { answer: createAnswer(config, flow, confirmed, locale), sendRequest: request });
  }

  function syncResultFooter() {
    const footer = panel.querySelector("[data-result-footer]");
    lastTool = null;
    if (footer) footer.innerHTML = resultFooterMarkup(locale, status, Boolean(receiver()), sent, sending, canAddIdentity(), isSigning());
  }

  function removeSignature() {
    forgetIdentity();
    syncFlow();
    result = createAnswer(config, flow, confirmed, locale);
    json = JSON.stringify(result, null, 2) + "\n";
    sent = false;
    const box = panel.querySelector("[data-answer]");
    box.value = json;
    box.scrollTop = box.scrollHeight;
    if (motion()) box.animate([{opacity: .7, transform: "scale(.99)"}, {opacity: 1, transform: "none"}], {duration: 320});
    const toggle = panel.querySelector('[data-action="git-author"]');
    const label = locale === "zh-CN" ? "补充本地署名" : "Add Git identity";
    toggle.setAttribute("aria-checked", "false");
    toggle.setAttribute("aria-label", label);
    toggle.querySelector(".fc-caption>span").textContent = label;
    const submit = panel.querySelector('[data-action="send"]');
    if (submit?.disabled) syncResultFooter();
    report(locale === "zh-CN" ? "已从这份答卷移除署名，其他选择保留。" : "Identity removed. Other choices are unchanged.");
  }

  function report(text) {
    if (text === status) return;
    status = text;
    const region = panel.querySelector("[data-result-status]");
    const line = region?.querySelector("[data-status]");
    if (!line) return;
    const wasOpen = region.dataset.open === "true";
    region.dataset.open = String(Boolean(text));
    if (text) {
      line.textContent = text;
      if (wasOpen && motion()) {
        line.animate([{ opacity: 0, translate: "0 .25rem" }, { opacity: 1, translate: "0 0" }],
          { duration: 200, easing: "ease-out" });
      }
      return;
    }
    const closing = wasOpen && motion() ? region.getAnimations() : [];
    if (!closing.length) line.textContent = "";
    else void Promise.allSettled(closing.map(animation => animation.finished)).then(() => {
      if (!status && region.dataset.open === "false") line.textContent = "";
    });
  }

  async function copy() {
    if (!json) return;
    try {
      await navigator.clipboard.writeText(json);
      report(uiText(locale).copied);
    } catch {
      const field = panel.querySelector("[data-answer]");
      field?.focus();
      field?.select();
      report(uiText(locale).copyError);
    }
  }

  function save() {
    if (!json) return;
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = config.id + "-answers.json";
    root.append(link);
    link.click();
    link.remove();
    delay(() => URL.revokeObjectURL(url), 1200);
    report(uiText(locale).saved);
  }

  root.addEventListener("click", event => {
    const control = event.target;
    if (control.matches('input[type="radio"][data-field]:checked') && flow.values.get(control.dataset.field) === control.value) {
      const editorId = optionEditorId(control.dataset.field, control.value);
      const editor = editorId && panel.querySelector("#" + editorId);
      if (editor) focusInput(editor);
    }
    const action = event.target.closest("[data-action]");
    if (choiceTrigger && action !== choiceTrigger && !choiceList.contains(event.target)) closeChoiceList();
    if (!action || action.disabled || changing) return;
    switch (action.dataset.action) {
      case "skip": skipIntro(); break;
      case "file-tab": {
        const bar = action.parentElement;
        bar.style.setProperty("--group",action.dataset.tab);
        for (const button of bar.children) button.setAttribute("aria-pressed",String(button === action));
        for (const tab of panel.querySelectorAll("[data-file-panel]")) {
          tab.hidden = tab.dataset.filePanel !== action.dataset.tab;
          if (!tab.hidden && motion()) tab.animate([{opacity:0,translate:"0 5px"},{opacity:1,translate:"none"}],{duration:250});
        }
        panel.querySelector("[data-scroll]").scrollTop = 0;
        break;
      }
      case "defer": {
        const key = "decision" + step().ordinal;
        setField(key,flow.values.get(key) === "later" ? undefined : "later",action);
        break;
      }
      case "category": {
        const group = Number(action.dataset.cat);
        if (group === workGroup || !flow.available.get("workflow")?.groups?.[group]) break;
        finishCollect();
        workGroup = group;
        edits.delete("workflow");
        syncFlow();
        const bar = action.parentElement;
        bar.style.setProperty("--group", String(group));
        for (const item of bar.children) item.setAttribute("aria-pressed", String(item === action));
        const template = document.createElement("template");
        template.innerHTML = stepMarkup(step(), flow, locale, instance, { group, first: false, valid: false });
        const list = template.content.querySelector(".fieldcase-fields");
        panel.querySelector(".fieldcase-fields").replaceWith(list);
        panel.querySelector("[data-scroll]").scrollTop = 0;
        temporaryScene = "";
        updateScene(root, step(), flow, ["workspace", "modules", "settings"][group]);
        if (motion()) list.animate([{opacity: .1, transform: "translateX(9px)"}, {opacity: 1, transform: "none"}],
          {duration: 270, easing: "cubic-bezier(.22,1,.36,1)"});
        syncNextButton();
        break;
      }
      case "jump": back(action.dataset.stepId); break;
      case "back": back(); break;
      case "git-author":
        if (result && !sending && canAddIdentity()) {
          if (isSigning()) { removeSignature(); break; }
          editingIdentity = true;
          if (!edits.has("gitIdentity")) edits.set("gitIdentity", "detected");
          syncFlow();
          move("git-identity", { back: true });
        }
        break;
      case "next":
      case "prepare":
        // These buttons change local state even in a host frame with HTML form submissions disabled.
        if (options.embedded) {
          event.preventDefault();
          if (action.dataset.action === "prepare") prepareAnswer();
          else nextStep();
        }
        break;
      case "language": setField(action.dataset.field, action.dataset.value, action); break;
      case "toggle": setField(action.dataset.field, !flow.values.get(action.dataset.field), action); break;
      case "choose":
        finishCollect();
        setField(action.dataset.field, action.dataset.value, action);
        nextStep();
        break;
      case "open-list": openChoiceList(action); break;
      case "list-option": {
        const trigger = choiceTrigger;
        if (!trigger) break;
        closeChoiceList();
        setField(trigger.dataset.field, action.dataset.value, trigger);
        break;
      }
      case "preview": move(step().secondary.to, { showPreview: true }); break;
      case "copy": void copy(); break;
      case "save": save(); break;
      case "send": void send(); break;
    }
  }, listen);

  root.addEventListener("submit", event => {
    event.preventDefault();
    if (step().view === "review" || step().requestLabel) prepareAnswer();
    else nextStep();
  }, listen);

  root.addEventListener("input", event => {
    const input = event.target;
    if (input.matches('input[type="text"][data-field]')) setField(input.dataset.field, input.value, input);
  }, listen);

  root.addEventListener("change", event => {
    const input = event.target;
    if (!input.matches("input[data-field]")) return;
    if (input.type === "radio") setField(input.dataset.field, input.value, input);
    if (input.type === "checkbox") {
      const values = new Set(flow.values.get(input.dataset.field) ?? []);
      if (input.checked) values.add(input.value);
      else values.delete(input.value);
      setField(input.dataset.field, [...values], input);
    }
  }, listen);

  root.addEventListener("focusout", event => {
    if (choiceTrigger && event.relatedTarget && event.relatedTarget !== choiceTrigger && !choiceList.contains(event.relatedTarget)) {
      closeChoiceList();
    }
  }, listen);
  root.addEventListener("scroll", event => {
    if (event.target !== choiceList) positionChoiceList();
  }, { ...listen, capture: true });
  choiceList.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeChoiceList(true);
      return;
    }
    if (event.key === "Tab") {
      closeChoiceList(true);
      return;
    }
    const items = Array.from(choiceList.querySelectorAll('[role="option"]'));
    const index = items.indexOf(event.target);
    const moves = { ArrowUp: (index + items.length - 1) % items.length, ArrowDown: (index + 1) % items.length,
      Home: 0, End: items.length - 1 };
    if (!Object.hasOwn(moves, event.key)) return;
    event.preventDefault();
    items[moves[event.key]]?.focus();
  }, listen);
  root.addEventListener("keydown", event => {
    if (event.target.dataset.action === "open-list" && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      openChoiceList(event.target);
    }
  }, listen);

  function toolFocus(tool){
    if(lastTool===tool)return;
    if(lastTool)lastTool.removeAttribute("data-hot");
    lastTool=tool||null;
    if(!tool)return;
    const label=tool.querySelector(".fc-caption>span");
    tool.style.setProperty("--target",Math.ceil(label.offsetWidth+1)+"px");
    tool.setAttribute("data-hot","true");
  }
  let clearTimer=0;
  function cool(){
    window.clearTimeout(clearTimer);
    clearTimer=delay(()=>toolFocus(null),90);
  }
  panel.addEventListener("pointermove",event=>{
    if(event.pointerType==="touch" || !result)return;
    const tool=event.target.closest(".fc-tool");
    if(tool){
      window.clearTimeout(clearTimer);toolFocus(tool);
    }else if(lastTool)cool();
  },listen);
  panel.addEventListener("pointerleave",cool,listen);
  panel.addEventListener("focusin",event=>{
    const target=event.target.closest(".fc-tool");
    if(target && target.matches(":focus-visible")){
      window.clearTimeout(clearTimer);toolFocus(target);
    }
  },listen);
  panel.addEventListener("focusout",event=>{
    if(event.target.closest(".fc-tool"))cool();
  },listen);
  panel.addEventListener("pointerdown",event=>{
    if(event.pointerType==="touch" && event.target.closest(".fc-tool")){
      window.clearTimeout(clearTimer); toolFocus(event.target.closest(".fc-tool"));
    }
  },listen);

  function previewScene(event, active) {
    if (step().comparison) return;
    const group = event.target.closest("[data-scene-option]");
    if (!group || group.contains(event.relatedTarget) || changing || result) return;
    temporaryScene = active ? group.dataset.sceneOption : "";
    updateScene(root, step(), flow, temporaryScene);
  }

  for (const type of ["pointerover", "focusin"]) {
    rail.addEventListener(type, event => fitRailLabel(event.target.closest("[data-step-slot]")), listen);
  }
  window.addEventListener("resize", () => {
    rail.querySelectorAll("[data-step-slot]:hover, [data-step-slot]:focus-within").forEach(fitRailLabel);
    positionChoiceList();
  }, listen);

  panel.addEventListener("pointerover", event => previewScene(event, true), listen);
  panel.addEventListener("pointerout", event => previewScene(event, false), listen);
  panel.addEventListener("focusin", event => previewScene(event, true), listen);
  panel.addEventListener("focusout", event => previewScene(event, false), listen);
  document.addEventListener("keydown", event => {
    if (!intro || event.altKey || event.ctrlKey || event.metaKey || !["Enter", " ", "Escape"].includes(event.key)) return;
    const focused = document.activeElement;
    if (focused !== document.body && !root.contains(focused)) return;
    event.preventDefault();
    skipIntro();
  }, listen);
  document.addEventListener("visibilitychange", () => { if (document.hidden) finishIntro(); }, listen);

  draw(!intro);
  if (intro) {
    introButton.addEventListener("animationend", finishIntro, { once: true, signal: listeners.signal });
    timer = delay(finishIntro, 3050);
  }

  return {
    getAnswer: () => result ? structuredClone(result) : null,
    destroy() {
      finishReturn();
      finishCollect();
      for (const animation of rejectionAnimations) animation.cancel();
      listeners.abort();
      window.clearTimeout(timer);
      root.remove();
    },
  };
}
