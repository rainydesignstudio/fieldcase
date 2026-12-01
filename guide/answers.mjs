import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs, isDeepStrictEqual } from "node:util";
import { createAnswer, evaluateFlow, isRelativePath, validateConfig } from "./vendor/guide/src/flow.mjs";

const locales = ["zh-CN", "en-US"];
const sourceFile = new URL("./config/fieldcase.json", import.meta.url);
const sha256 = value => createHash("sha256").update(value).digest("hex");
const object = value => !!value && typeof value === "object" && !Array.isArray(value);
const label = (zh, en) => ({ "zh-CN": zh, "en-US": en });

function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

export function parseJson(text) {
  const result = JSON.parse(text);
  const containers = [];
  const tokens = /"(?:\\.|[^"\\])*"|[{}\[\]]/g;
  for (const match of text.matchAll(tokens)) {
    const [token] = match;
    if (token === "{" || token === "[") containers.push(new Set());
    else if (token === "}" || token === "]") containers.pop();
    else if (/^\s*:/.test(text.slice(match.index + token.length))) {
      const key = JSON.parse(token);
      const keys = containers.at(-1);
      requireThat(!keys.has(key), "Duplicate key: " + key);
      keys.add(key);
    }
  }
  return result;
}

function source(value) {
  return object(value) && typeof value.version === "string" && value.version.length > 0
    && typeof value.batch === "string" && value.batch.length > 0
    && typeof value.sha256 === "string" && /^[a-f0-9]{64}$/.test(value.sha256);
}

function bilingual(value) {
  return object(value) && locales.every(locale => typeof value[locale] === "string" && value[locale].trim());
}

function inspectionReview(config, page, title, summary) {
  const review = config.steps.at(-1);
  Object.assign(review, { title, summary, readOnly: true });
  delete review.note;
  config.steps.splice(config.steps.indexOf(page), 1);
}

function siteOptions(config, site) {
  requireThat(object(site) && site.schemaVersion === 1 && ["modules", "upgrade"].includes(site.workflow),
    "Choose a recognised Fieldcase site sheet");
  requireThat(typeof site.workspace === "string" && site.workspace.trim() && locales.includes(site.language)
    && source(site.core) && typeof site.fingerprint === "string" && /^[a-f0-9]{64}$/.test(site.fingerprint),
    "The site needs a workspace, language, fixed core and current file fingerprint");

  const modulePicker = config.steps.find(step => step.id === "module-choices").fields[0];
  const choose = config.steps.find(step => step.id === "choose-work").fields[0];
  choose.options = choose.options.filter(option => option.value === site.workflow);
  const activeIds = new Set(["welcome", "choose-work", site.workflow, "review"]);
  config.steps = config.steps.filter(step => activeIds.has(step.id));
  const page = config.steps.find(step => step.id === site.workflow);
  delete page.requestLabel;
  const workspace = { label: label("工作区", "Workspace"), text: site.workspace + " · " + site.core.version };
  if (site.workflow === "modules") {
    requireThat(Array.isArray(site.modules) && site.modules.length === config.modules.length,
      "Account for each bundled module");
    const states = {
      available: label("可选", "Available"),
      installed: label("已装", "Installed"),
      unavailable: label("不可用", "Unavailable"),
    };
    const available = new Set();
    const facts = config.modules.map(spec => {
      const results = site.modules.filter(item => object(item) && item.id === spec.id);
      requireThat(results.length === 1, "Missing or repeated module " + spec.id);
      const item = results[0];
      requireThat(Object.hasOwn(states, item.state)
        && (item.state === "unavailable" ? bilingual(item.reason) : source(item.source)),
        "Missing module compatibility or fixed source for " + spec.id);
      if (item.state === "available") available.add(spec.id);
      return {
        label: spec.label,
        text: Object.fromEntries(locales.map(locale => [locale,
          states[item.state][locale] + " · "
          + (item.state === "unavailable" ? item.reason[locale] : item.source.version + " / " + item.source.batch)])),
      };
    });
    const options = modulePicker.options.filter(option => available.has(option.value));
    if (!options.length) {
      inspectionReview(config, page, label("当前没有可安装的模块", "No modules are available to install"), [workspace, ...facts]);
      return;
    }
    page.title = label("哪些模块要加入本区？", "Which modules should this workspace adopt?");
    page.note = Object.fromEntries(locales.map(locale => [locale,
      [workspace.text, ...facts.map(item => item.label[locale] + " · " + item.text[locale])].join("\n")]));
    page.fields = [{ ...modulePicker, options }];
    return;
  }

  requireThat(source(site.target) && site.target.version === config.release && Array.isArray(site.changes),
    "An upgrade needs the fixed target and a reviewed list of changes");
  if (!site.changes.length) {
    inspectionReview(config, page, label("没有需要处理的升级差异", "No upgrade differences need a decision"), [
      workspace,
      { label: label("旧官方", "Old source"), text: site.core.version + " / " + site.core.batch },
      { label: label("新版", "New source"), text: site.target.version + " / " + site.target.batch },
    ]);
    return;
  }
  const decisions = {
    keep: [label("保留本区", "Keep local"), label("保留当前文件和规则。", "Keep the current file or rule.")],
    adopt: [label("采用新版", "Adopt update"), label("采用新版中列明的变更。", "Apply the named upstream change.")],
    merge: [label("拟合并", "Propose merge"), label("由 Agent 给出合并稿再确认。", "Ask the agent to draft the merge for review.")],
    defer: [label("暂缓", "Defer"), label("把此项留待以后处理。", "Leave this item for a later decision.")],
  };
  const sourceNote = label(
    site.workspace + "\n旧官方 " + site.core.version + " / " + site.core.batch + "\n新版 " + site.target.version + " / " + site.target.batch,
    site.workspace + "\nOld source " + site.core.version + " / " + site.core.batch + "\nNew source " + site.target.version + " / " + site.target.batch,
  );
  const ids = new Set();
  const pages = site.changes.map((change, index) => {
    requireThat(object(change) && typeof change.id === "string" && change.id.trim() && !ids.has(change.id)
      && bilingual(change.label) && bilingual(change.local) && bilingual(change.upstream)
      && Array.isArray(change.options) && change.options.length > 0
      && new Set(change.options).size === change.options.length
      && change.options.every(value => Object.hasOwn(decisions, value)), "Invalid upgrade comparison entry");
    ids.add(change.id);
    const note = Object.fromEntries(locales.map(locale => {
      const local = (locale === "zh-CN" ? "本区 " : "Local ") + change.local[locale];
      const upstream = (locale === "zh-CN" ? "新版 " : "Upstream ") + change.upstream[locale];
      const summary = index === 0 ? [sourceNote[locale], ""] : [];
      return [locale, [...summary, local, upstream].join("\n")];
    }));
    return {
      ...page, id: "upgrade-change-" + (index + 1), title: change.label, note,
      fields: [{
        id: "change" + (index + 1), type: "choice", required: true, label: change.label,
        options: change.options.map(value => ({ value, label: decisions[value][0], detail: decisions[value][1] })),
      }],
    };
  });
  config.steps.splice(config.steps.indexOf(page), 1, ...pages);
}

export function prepareGuide(site = null) {
  const config = parseJson(readFileSync(sourceFile, "utf8"));
  if (site !== null) siteOptions(config, site);
  config.site = site;
  config.id = "fieldcase-" + sha256(JSON.stringify(config));
  return validateConfig(config);
}

function mapInit(config, flow, answers) {
  const questions = { ...config.presets[answers.preset] };
  const details = {};
  for (const [id, field] of flow.available) {
    const value = answers[id];
    if (value === undefined) continue;
    if (field.question) {
      questions[field.question] = field.options.find(option => option.value === value).number;
    } else if (field.answerDetail || id === "maintainer" || id === "versionMode") {
      details[id] = value;
    }
  }
  if (questions["4"] === 3) {
    details.layers = Object.fromEntries(["K", "R", "M"].map(layer => [layer, answers.resourceLayers.includes(layer)]));
  }
  if (questions["9"] === 3) {
    for (const spec of config.modules) questions[spec.question] = answers.selectedModules.includes(spec.id) ? 2 : 1;
  }
  for (const row of flow.available.get("changedDirectories")?.options ?? []) {
    questions[row.question] ??= answers.changedDirectories.includes(row.value) ? 2 : 1;
  }
  for (const id of Object.keys(details).filter(key => key.endsWith("Path"))) {
    const path = details[id];
    requireThat(isRelativePath(path), "Use a relative workspace path for " + id);
  }
  return { questions, details };
}

export function receive(text, site = null) {
  const config = prepareGuide(site);
  const input = parseJson(text);
  requireThat(object(input) && Object.keys(input).length === 4 && input.schemaVersion === 1
    && locales.includes(input.locale) && object(input.answers), "Invalid answer envelope");
  requireThat(input.guideId === config.id, "Answer belongs to a different guide batch or site");
  requireThat(!config.steps.at(-1).readOnly, "This inspection has no choices to submit");
  const answers = input.answers;
  requireThat(answers.interfaceLanguage === input.locale, "The interface language and answer disagree");
  const flow = evaluateFlow(config, new Map(Object.entries(answers)));
  const confirmed = new Set(flow.active.map(step => step.id));
  const canonical = createAnswer(config, flow, confirmed, input.locale);
  requireThat(isDeepStrictEqual(canonical.answers, answers),
    "Answer contains missing, unknown, hidden, or invalid fields");
  for (const [id, value] of Object.entries(answers)) {
    requireThat(typeof value !== "string" || !/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value), "Invalid text in " + id);
  }
  const workflow = answers.workflow;
  const result = {
    release: config.release, guideId: config.id, answerSha256: sha256(JSON.stringify(canonical)),
    workflow, phase: workflow === "init" || site ? "plan" : "obtain-site",
    interfaceLanguage: input.locale,
    workspaceLanguage: workflow === "init" ? answers.interfaceLanguage : site?.language ?? null,
  };
  if (workflow === "init") Object.assign(result, mapInit(config, flow, answers));
  if (site?.workflow === "modules") {
    result.modules = site.modules.filter(module => answers.selectedModules?.includes(module.id));
  }
  if (site?.workflow === "upgrade") {
    result.changes = site.changes.map((change, index) => ({ id: change.id, choice: answers["change"+(index+1)] }));
  }
  if (site) result.site = { workspace: site.workspace, fingerprint: site.fingerprint, core: site.core, target: site.target };
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const { values, positionals } = parseArgs({ options: { site: { type: "string" } }, allowPositionals: true });
    requireThat(positionals.length === 1, "Usage: node guide/answers.mjs [--site SITE.json] ANSWER.json");
    const input = readFileSync(positionals[0] === "-" ? 0 : positionals[0], "utf8");
    const site = values.site ? parseJson(readFileSync(values.site, "utf8")) : null;
    console.log(JSON.stringify(receive(input, site), null, 2));
  } catch (error) {
    console.error("Fieldcase answer · " + error.message);
    process.exitCode = 1;
  }
}
