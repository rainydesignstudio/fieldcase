import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs, isDeepStrictEqual } from "node:util";
import { projectPlan, validProjectFolder, createAnswer, evaluateFlow, isRelativePath, validateConfig } from "./vendor/guide/src/flow.mjs";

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

function exactKeys(value, keys) {
  return object(value) && Object.keys(value).length === keys.length
    && keys.every(key => Object.hasOwn(value, key));
}

function preferenceChoices(current, template) {
  requireThat(exactKeys(current, ["helpStyle", "reviewLayout"]), "Unexpected preference fields");
  return template.fields.filter(field => Object.hasOwn(current, field.id)).map(({ id, label: title, options }) => {
    const original = options.find(option => option.value === current[id]);
    requireThat(original || current[id] === null, "Invalid stored value for " + id);
    const shown = original?.label ?? label("缺失或无效", "Missing or invalid");
    const keep = label("保留 · " + shown["zh-CN"], "Keep · " + shown["en-US"]);
    return {
      id, label: title, type: "choice", presentation: "setting", required: true,
      default: "keep", options: [{ value: "keep", label: keep }, ...options],
    };
  });
}

function protectionChoices(current, workspace) {
  const { stage, enforce, restorePrompt, code } = current;
  const blocked = stage === "blocked";
  const keys = ["stage", "enforce", "restorePrompt"];
  if (blocked) keys.push("code");
  requireThat(exactKeys(current, keys) && typeof enforce === "boolean"
    && ["ask", "never-ask"].includes(restorePrompt) && ["blocked", "verified", "reminder"].includes(stage),
    "Invalid protection facts");
  requireThat(!blocked || (enforce && ["INDEX_ENTRY_MISMATCH", "INDEX_BYTES_MISMATCH"].includes(code)),
    "Cannot propose suspension for this source or protection state");
  requireThat(stage !== "verified" || !enforce, "Cannot restore active enforcement");

  const fields = [];
  if (stage !== "reminder") {
    const action = blocked
      ? { value: "suspend", label: label("临时解除", "Suspend temporarily") }
      : { value: "restore", label: label("恢复强制检查", "Restore enforcement") };
    fields.push({
      id: "guardAction", type: "choice", presentation: "setting", required: true,
      label: label("强制检查", "Enforcement"), default: "keep",
      options: [{ value: "keep", label: label("保持不变", "Keep current") }, action],
    });
  }
  fields.push({
    id: "restorePrompt", type: "choice", presentation: "setting", required: true,
    label: label("修复后提醒", "After repair"), default: restorePrompt,
    options: [
      { value: "ask", label: label("提醒恢复", "Suggest restoring") },
      { value: "never-ask", label: label("不再提醒", "Do not remind me") },
    ],
  });
  const state = enforce ? label("强制检查已开启", "Enforcement on") : label("强制检查已解除", "Enforcement off");
  const cause = code === "INDEX_BYTES_MISMATCH"
    ? label("文件大小与索引登记不符。", "The file size differs from the index.")
    : label("索引条目与实际对象不符。", "The index entry differs from the actual item.");
  const note = blocked
    ? label("临时解除影响整个工作区。仍做轻量检查，不会自动恢复。",
      "Suspension affects the whole workspace. Light checks continue. Restoration is not automatic.")
    : label("提醒偏好不改变强制检查状态。", "Reminders do not change enforcement.");
  return {
    fields,
    note: Object.fromEntries(locales.map(locale => [
      locale, workspace + " · " + state[locale] + "\n" + (blocked ? cause[locale] + " " : "") + note[locale],
    ])),
  };
}


// The host supplies an approved inventory. The page never reads files or runs Git.
function projectSteps(config, site, page) {
  const { project: p, target, shared, files, conflicts } = site;
  const text = s => typeof s === "string" && s.trim().length > 0 && !/[\u0000-\u001f]/.test(s);
  const relative = value => text(value) && isRelativePath(value) && value.split("/").every(part => validProjectFolder(part));
  const unique = items => new Set(items).size === items.length;
  const pair = value => exactKeys(value, locales) && bilingual(value);
  requireThat(exactKeys(site, ["schemaVersion","workflow","workspace","language","core","fingerprint","project","target","shared","files","conflicts"])
    && exactKeys(site.core, ["version","batch","sha256"])
    && exactKeys(p, ["name","version","branch","done","active","paused"])
    && validProjectFolder(p.name) && text(p.version) && (p.branch === null || text(p.branch))
    && [p.done,p.active,p.paused].every(v => Number.isSafeInteger(v) && v >= 0), "Invalid source project inventory");
  requireThat(exactKeys(target, ["base","parentGit","occupied"]) && relative(target.base)
    && typeof target.parentGit === "boolean" && Array.isArray(target.occupied) && target.occupied.every(text)
    && Array.isArray(shared) && unique(shared) && shared.every(k => ["K","R","M"].includes(k))
    && Array.isArray(files) && unique(files.map(f => f?.path)) && files.every(f =>
      exactKeys(f, ["path","note"]) && relative(f.path) && pair(f.note)), "Invalid project destination or file review");
  const option = (value, title, detail, icon = "document") => ({value, label: title, detail, icon});
  const pick = (id, title, name, note, options, initial, scene = "workspace") => ({
    id: "project-" + id, title, scene, note,
    fields: [{id, type:"choice", required:true, label:name, options, ...(initial ? {default:initial} : {})}]
  });
  const same = validProjectFolder(p.name, target.occupied);
  const location = pick("location", label("项目放在哪里？","Where should the project go?"),
    label("迁入位置","Destination"), label(
      p.name+" · "+p.version+" → "+site.workspace+" / "+target.base+"/\n保留原项目，只复制获准的文件。"+(same?"":"原名已占用，请另选目录名。"),
      p.name+" · "+p.version+" → "+site.workspace+" / "+target.base+"/\nKeep the source and copy approved files only. "+(same?"":"This name is taken. Choose another folder.")),
    [...(same ? [option("same",label("沿用项目名","Keep the project name"),label(target.base+"/"+p.name+"/",target.base+"/"+p.name+"/"),"folder")] : []),
     {...option("rename",label("指定目录名","Choose another name"),label("填写一个空闲的目录名","Enter an unused folder name"),"edit"),inputFields:["folder"]}],
    same ? "same" : "rename");
  location.fields.push({id:"folder",type:"text",required:true,maxLength:120,occupied:target.occupied,
    label:label("目标目录名","Destination folder"),placeholder:label("输入目录名","Enter a name"),when:{field:"location",equals:"rename"}});
  const repo = pick("repo",label("Git 仓库怎么处理？","Who tracks the files?"),label("Git 仓库","Git repository"),
    label((p.branch || "无源仓库")+" · 保留源项目，单列未提交与未跟踪内容。",(p.branch || "No source repository")+" · Keep the source. Review local changes and untracked files separately."),
    [...(p.branch ? [option("own",label("保留独立仓库","Keep the repository independent"),label("接续分支、标签与提交历史，上级不跟踪项目文件。","Keep branches, tags and history. Exclude the project from parent tracking."),"changes")] : []),
     ...(target.parentGit ? [option("parent",label("纳入上级仓库","Track in the parent repository"),label("仅跟踪核准文件，旧仓史保留在源仓。","Track approved files only. The original history stays at the source."),"layers")] : []),
     option("files",label("仅迁入工作文件","Copy files only"),label("目标不建仓，上级也不跟踪。","No new repository or parent tracking."),"folder")],
    p.branch ? "own" : "files","changes");
  const scope = pick("scope",label("谁来维护这个项目？","Who maintains the project?"),label("治理关系","Governance"),
    label("治理与仓库分别选择，旧授权不随迁。","Choose governance separately from Git. Permissions do not transfer."),
    [option("child",label("独立子工作区","Independent child workspace"),label("继承适用上级规则，保有自己的治理、版本和交接。","Inherit applicable parent rules. Keep local rules, version and handoff."),"folderAdd"),
     option("parent",label("普通业务项目","Project under the parent"),label("由上级集中维护，单独保留项目规则。","The parent maintains a project section with its own rules."),"folder"),
     option("standalone",label("独立 Fieldcase 实例","Separate Fieldcase instance"),label("另走完整接入，单独核对治理、配置和更新责任。","Requires a separate setup and ownership review."),"layers")],"child");
  const inParent = {field:"scope",equals:"parent"}, local = {field:"scope",notEquals:"parent"};
  const handoff = pick("handoff",label("已有交接怎么接续？","How should the handoff continue?"),label("项目交接","Project handoff"),
    label(p.version+" · 已完成 "+p.done+" · 进行中 "+p.active+" · 暂停 "+p.paused+"。保留版本和状态。",p.version+" · "+p.done+" done · "+p.active+" active · "+p.paused+" paused. Preserve status and version."),
    [{...option("keep",label("沿用原有交接格式","Keep the handoff format"),label("保留原历史与进度，核对路径和来源。","Keep progress and history. Verify paths and sources.")),when:local},
     {...option("align",label("按现行交接规范重排","Adapt to the current format"),label("保留原件，逐项映射编号、状态与裁决。","Keep originals and map IDs, statuses and decisions."),"clipboard"),when:local},
     {...option("summary",label("摘要与原件索引","Summary and source index"),label("上级交接保留摘要和原件定位。","Record a summary and original references in the parent handoff.")),when:inParent},
     {...option("section",label("逐项并入上级交接","Map to a parent section"),label("分节保留事项编号、裁决和实际进度。","Keep IDs, decisions and progress in a project section."),"clipboard"),when:inParent}]);
  const stages = [location,repo,scope,handoff];
  if (shared.length) {
    const names = {K:label("K 知识库","K Knowledge"),R:label("R 参考与证据","R References"),M:label("M 生产材料","M Materials")};
    const notes = {K:label("复用知识条目与检索入口。","Reuse knowledge and search entry points."),R:label("引用调研原件和外部证据。","Reference research and source evidence."),M:label("使用共享模板与生产素材。","Use shared templates and assets.")};
    const resources = pick("shared",label("要复用哪些共享资料？","Which shared resources do you need?"),label("共享资料","Shared resources"),
      label("可多选。仅引用已核实入口，不授予维护权。","Select any verified sources. Access does not grant maintenance rights."),
      shared.map(k => option(k,names[k],notes[k],"layers")),[],"modules");
    Object.assign(resources.fields[0],{type:"multi",required:false,includeEmpty:true,emptyLabel:label("不新增共享引用","No new shared references")});
    stages.push(resources);
  }
  // An independent step per decision. Stable site IDs survive reordering, DOM keys use indices.
  const fileNames = new Set(files.map(f => f.path));
  requireThat(Array.isArray(conflicts) && unique(conflicts.map(c => c?.id)) && conflicts.every(c => c?.id !== "scope"), "Repeated project conflict");
  conflicts.forEach((rule, index) => {
    requireThat(exactKeys(rule, ["id","file","kind","title","original","upper","adapt","strict"])
      && typeof rule.id === "string" && /^[a-z][a-z0-9-]{0,63}$/.test(rule.id)
      && fileNames.has(rule.file) && ["commit","resume","other"].includes(rule.kind)
      && [rule.title,rule.original,rule.upper,rule.adapt,rule.strict].every(pair), "Invalid rule comparison");
    const key = "decision" + (index + 1);
    const condition = rule.kind === "commit" ? {field:"repo",notEquals:"files"} : undefined;
    const name = rule.kind === "commit" ? label("提交权限","Commit permissions")
      : rule.kind === "resume" ? label("任务接续","Task continuity") : label("治理冲突","Rule conflict");
    const adapt = rule.kind === "commit" ? label("保留测试，提交前核对授权","Keep tests and check authorization")
      : rule.kind === "resume" ? label("逐项核实后接续","Check each task before resuming") : label("按拟议条文调整","Use the proposed rule");
    const strict = rule.kind === "commit" ? label("只生成提交建议","Suggest commits only")
      : rule.kind === "resume" ? label("接手时先做只读汇报","Start with a read-only report") : label("从严处理","Use the stricter rule");
    const request = rule.kind === "commit" ? label("申请保留自动提交","Request automatic commits")
      : rule.kind === "resume" ? label("申请其他接续方式","Request another approach") : label("申请例外","Request an exception");
    const issue = pick(key,rule.title,name,undefined,[
      {...option("adapt",adapt,rule.adapt,"check"),recommended:true},
      option("strict",strict,rule.strict,"clipboard"),
      {...option("request",request,label("说明适用范围，交有权方裁定。","Specify the scope for review."),"edit"),inputFields:[key+"Note"]},
      option("later",label("稍后裁定","Decide later"),name)
    ]);
    issue.fields[0].when = condition;
    issue.fields.push({id:key+"Note",type:"text",label:label("申请条件","Requested conditions"),required:true,
      maxLength:500,placeholder:label("说明具体条件与范围","Conditions and scope"),when:{field:key,equals:"request"}});
    Object.assign(issue, {comparison:rule,ordinal:index+1,total:conflicts.length,projectName:p.name});
    stages.push(issue);
  });
  const review = config.steps.at(-1);
  Object.assign(review,{projectSite: site, title:label("核对迁入方案","Review the import plan"),
    note:label("只供审阅。核对来源和恢复清单后，另行授权实施。","For review only. Verify sources and recovery, then authorize separately.")});
  config.steps.splice(config.steps.indexOf(page),1,...stages);
}

function siteOptions(config, site) {
  requireThat(object(site) && site.schemaVersion === 1 && ["modules", "upgrade", "settings", "repair", "bringProject"].includes(site.workflow),
    "Choose a recognised Fieldcase site sheet");
  requireThat(typeof site.workspace === "string" && site.workspace.trim() && locales.includes(site.language)
    && source(site.core) && typeof site.fingerprint === "string" && /^[a-f0-9]{64}$/.test(site.fingerprint),
    "The site needs a workspace, language, fixed core and current file fingerprint");

  const modulePicker = config.steps.find(step => step.id === "module-choices").fields[0];
  const preferences = config.steps.find(step => step.id === "preferences-details");
  const choose = config.steps.find(step => step.id === "choose-work").fields[0];
  delete choose.groups;
  choose.options = choose.options.filter(option => option.value === site.workflow);
  const activeIds = new Set(["welcome", "choose-work", site.workflow, "review"]);
  config.steps = config.steps.filter(step => activeIds.has(step.id));
  const page = config.steps.find(step => step.id === site.workflow);
  delete page.requestLabel;
  if (site.workflow === "bringProject") return projectSteps(config, site, page);
  const workspace = { label: label("工作区", "Workspace"), text: site.workspace + " · " + site.core.version };
  if (site.workflow === "settings" || site.workflow === "repair") {
    requireThat(site.core.version === config.release && object(site.current), "Check the matching site");
    requireThat(exactKeys(site, ["schemaVersion", "workflow", "workspace", "language", "core", "fingerprint", "current"])
      && exactKeys(site.core, ["version", "batch", "sha256"]), "Unexpected site data");
    if (site.workflow === "settings") {
      page.fields = preferenceChoices(site.current, preferences);
      page.note = label(workspace.text + "\n只修改选中的偏好，其他设置保持不变。",
        workspace.text + "\nOnly the preferences you change will be updated.");
    } else {
      Object.assign(page, protectionChoices(site.current, workspace.text));
    }
    return;
  }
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
  // Request and review pages include the same notice, including site-specific reviews.
  for (const step of config.steps) {
    if (!step.requestLabel && step.view !== "review") continue;
    if (step.readOnly) continue;
    const previous = step.note;
    step.note = Object.fromEntries(locales.map(locale => [
      locale, [previous?.[locale], config.licenseNotice[locale]].filter(Boolean).join("\n")
    ]));
  }
  config.site = site;
  config.id = "fieldcase-" + sha256(JSON.stringify(config));
  return validateConfig(config);
}

function mapInit(config, flow, answers) {
  const questions = { ...config.presets[answers.preset], "3.1": answers.accessMode === "copy" ? 2 : 1 };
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
  const edits = new Map(Object.entries(answers));
  if (answers.workflow === "init") {
    requireThat(["new", "copy"].includes(answers.accessMode), "Choose a setup method");
    edits.set("sector", "general");
    edits.set("workflow", answers.accessMode === "copy" ? "copy" : "init");
  }
  const flow = evaluateFlow(config, edits);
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
  if (site?.workflow === "settings" || site?.workflow === "repair") {
    const changes = [];
    const add = (key, before, after) => {
      if (after !== "keep" && after !== before) changes.push({ key, before, after });
    };
    const now = site.current;
    if (site.workflow === "settings") {
      add("help.style", now.helpStyle, answers.helpStyle);
      add("review.layout", now.reviewLayout, answers.reviewLayout);
    } else {
      if (answers.guardAction === "suspend") add("index_guard.enforce", true, false);
      if (answers.guardAction === "restore") add("index_guard.enforce", false, true);
      add("index_guard.restore_prompt", now.restorePrompt, answers.restorePrompt);
    }
    result.changes = changes;
    if (!changes.length) result.phase = "unchanged";
  }
  if (site?.workflow === "bringProject") {
    const plan = projectPlan(site, answers);
    result.project = plan;
    result.phase = plan.pending.length ? "discussion" : "plan-review";
  }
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
