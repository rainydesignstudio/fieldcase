import { fieldError, answerText, localized, matches, hasValue } from "./flow.mjs";
import { ambienceMarkup, iconPaths } from "./art.mjs";
import { fieldcaseBrandMarkup, fieldcaseSceneMarkup } from "../../../artwork.mjs";

const ui = {
  "zh-CN": {
    back: "返回", next: "继续", skip: "跳过标志入场", journey: "你的来时路", change: "返回修改：",
    on: "开启", off: "关闭", review: "准备好了。", make: "生成答卷", send: "提交到当前会话",
    done: "答卷已准备好。", requestDone: "核对请求已准备好。", request: "只读核对请求 JSON",
    answer: "配置答卷 JSON", copy: "复制 JSON", save: "保存 JSON",
    copied: "已复制完整答卷。", copyError: "复制未完成，请选择上方答卷后手动复制。", saved: "已请求保存 JSON。",
    sendPending: "正在提交到当前会话…", sent: "已请求提交，请在当前会话核对。", sendError: "提交未完成，可重试或复制 JSON。",
    preview: "回去补齐选项后即可生成答卷。", reset: "重新开始", empty: "尚无已确认的选项。",
    invalid: "请填写有效内容。", invalidConfig: "配置无法载入。", select: "未选择", requiredEmpty: "表单未填写",
  },
  "en-US": {
    back: "Back", next: "Continue", skip: "Skip the logo introduction", journey: "Your journey", change: "Return to ",
    on: "On", off: "Off", review: "Ready to review.", make: "Prepare answers", send: "Submit to this chat",
    done: "Your answers are ready.", requestDone: "Your inspection request is ready.", request: "Read-only inspection request JSON",
    answer: "Guide answers JSON", copy: "Copy JSON", save: "Save JSON",
    copied: "Copied the full answer.", copyError: "Copy failed. Select and copy the answer above.", saved: "JSON download requested.",
    sendPending: "Submitting to this chat…", sent: "Submission requested. Check this chat.", sendError: "Submission did not complete. Retry or copy the JSON.",
    preview: "Complete the selections before submitting.", reset: "Start over", empty: "No selections confirmed.",
    invalid: "Enter a valid value.", invalidConfig: "The configuration could not be opened.", select: "Not selected", requiredEmpty: "Required fields are empty",
  },
};

export function uiText(locale) {
  return ui[locale] ?? ui["en-US"];
}

export function escapeText(input) {
  return String(input ?? "").replace(/[&<>"']/g, token => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[token]);
}

function icon(name, extra = "") {
  const d = Object.hasOwn(iconPaths, name) ? iconPaths[name] : iconPaths.document;
  return `<svg aria-hidden="true" class="size-4 shrink-0 ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg>`;
}

export function shellMarkup(instance, intro, locale) {
  const t = uiText(locale);
  return `<main data-entry-guide class="epic-root isolate bg-canvas fixed inset-0 z-60 flex h-dvh min-h-0 flex-col overflow-hidden font-sans text-secondary transition-[background-color,color] duration-500 motion-reduce:transition-none">
    ${ambienceMarkup}
    <button type="button" data-action="skip" data-guide-welcome data-leaving="false" aria-label="${t.skip}" ${intro ? "" : "hidden"} class="group/welcome absolute inset-0 z-40 flex items-center justify-center opacity-100 transition-opacity duration-200 data-[leaving=true]:opacity-0 focus-visible:outline-none motion-reduce:transition-none">
      <span data-guide-welcome-mark aria-hidden="true" class="block size-28 animate-guide-welcome rounded-xl text-on-accent group-focus-visible/welcome:outline-2 group-focus-visible/welcome:outline-offset-8 group-focus-visible/welcome:outline-accent md:size-36 motion-reduce:animate-guide-welcome-still">${fieldcaseBrandMarkup(instance + "-intro")}</span>
    </button>
    <div data-guide-content class="contents" ${intro ? "hidden inert" : ""}>
      <nav data-rail class="relative z-30 mx-auto flex h-18 shrink-0 items-center justify-center px-4 md:h-22" aria-label="${t.journey}"></nav>
      <div class="relative z-10 min-h-0 flex-1 overflow-hidden">
        <div data-layout class="group/layout mx-auto grid h-full min-h-0 w-full max-w-288 grid-cols-1 grid-rows-1 items-center gap-8 px-5 pb-10 pt-3 md:px-12 md:pb-14 lg:grid-cols-12 lg:gap-16 lg:py-10">
          <aside data-scene-anchor aria-hidden="true" class="relative hidden aspect-square min-w-0 items-center justify-center lg:col-span-5 lg:flex">
            <div class="epic-paper-stack"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="size-full">${fieldcaseSceneMarkup.replaceAll("EPICSCENE", instance)}</div>
          </aside>
          <section data-pane class="mx-auto flex max-h-full min-h-0 w-full min-w-0 max-w-128 flex-col data-[centered=true]:max-w-144 lg:col-span-7 lg:data-[centered=true]:col-span-12">
            <div data-guide-panel class="flex min-h-0 flex-col transition-[opacity,translate] duration-500 ease-out data-[leaving=true]:duration-200 data-[leaving=true]:translate-y-3 data-[direction=back]:data-[leaving=true]:-translate-y-3 data-[leaving=true]:opacity-0 motion-reduce:transition-none"></div>
          </section>
        </div>
      </div>
    </div>
    <div id="${instance}-choices" class="fieldcase-choice-list" data-choice-list role="listbox" hidden></div>
  </main>`;
}

function stepSlot({ id, label }, locale, arriving = false) {
  const t = uiText(locale);
  return `<span data-step-slot="${id}" ${arriving ? 'data-arriving="true" data-in-transit="true" aria-hidden="true" inert' : ""} class="group/journey relative flex h-9 w-10 shrink-0 items-center justify-center md:w-11">
    <span data-step-dot class="pointer-events-none absolute size-2 rounded-full bg-accent/60 transition-[opacity,scale,background-color] duration-200 ease-in-out group-hover/journey:scale-150 group-hover/journey:bg-accent group-focus-within/journey:scale-150 motion-reduce:transition-none"></span>
    <button type="button" data-action="jump" data-step-id="${id}" class="absolute flex size-9 items-center justify-center rounded-full text-accent focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent" aria-label="${escapeText(t.change + label)}"></button>
    <span aria-hidden="true" class="epic-rail-label">${escapeText(label)}</span>
  </span>`;
}

export function drawRail(rail, entries, locale) {
  rail.setAttribute("aria-label", uiText(locale).journey);
  rail.innerHTML = entries.map(entry => stepSlot(entry, locale)).join("");
}

export function appendPendingSlot(rail, entry, locale) {
  rail.insertAdjacentHTML("beforeend", stepSlot(entry, locale, true));
  return rail.lastElementChild;
}

function nextButton(t, ready) {
  return `<button type="submit" data-action="next" class="guide-next guide-next-round motion-safe:data-[ready=true]:animate-guide-ready" aria-label="${t.next}" data-ready="${ready}" ${ready ? "" : "disabled"}>
    <span class="guide-nav-label" aria-hidden="true"><span>${t.next}</span></span><span class="guide-nav-icon">${icon("expand")}</span>
  </button>`;
}

function backButton(t, disabled = false) {
  return `<button type="button" data-action="back" class="guide-action guide-next-round" data-back="true" aria-label="${t.back}"${disabled ? " disabled" : ""}><span class="guide-nav-icon">${icon("collapse")}</span><span class="guide-nav-label" aria-hidden="true"><span>${t.back}</span></span></button>`;
}

export function welcomeMarkup(config, step, values, locale, instance) {
  const t = uiText(locale);
  const field = step.fields.find(item => item.type === "language");
  const hello = escapeText(localized(config.hello, locale) || (locale === "zh-CN" ? "你好，欢迎来到" : "Hello. Welcome to"));
  const language = field ? values.get(field.id) : null;
  const options = field?.options.map(option => `<button class="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-panel px-3 py-4 text-left text-primary transition-[background,border-color,box-shadow,translate] duration-300 ease-[ease] hover:-translate-y-0.5 hover:border-accent-line aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:shadow-[0_0_0_3px] aria-pressed:shadow-accent/8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:gap-4 md:px-5_4 md:py-4_6 motion-reduce:transition-none"
    type="button" data-action="language" data-field="${field.id}" data-value="${escapeText(option.value)}" aria-pressed="${language === option.value}">
    <span class="font-[Georgia,Songti_SC,serif] text-25_6 text-accent" aria-hidden="true">${escapeText(option.marker ?? option.value.slice(0, 1))}</span><span data-language-title class="whitespace-nowrap text-14_4">${escapeText(localized(option.label, locale))}</span>
  </button>`).join("") ?? "";
  return `<form class="guide-welcome" data-guide-greeting-stage="ready">
    <p data-guide-greeting class="guide-greeting text-base transition-[font-size,line-height,translate] duration-500 data-[expanded=true]:translate-y-24 data-[expanded=true]:text-2xl motion-reduce:transition-none">
      <span class="sr-only">${hello}</span><span aria-hidden="true" class="inline-block"><span data-guide-wave class="inline-block origin-bottom-right motion-safe:data-[waving=true]:animate-guide-wave">🖐🏻</span></span>
      <span aria-hidden="true" data-guide-typed>${hello}</span>
    </p>
    <div data-guide-line="brand" class="guide-wordmark motion-safe:data-[revealing=true]:animate-guide-line-reveal"><span>${fieldcaseBrandMarkup(instance + "-welcome")}</span><h1 tabindex="-1" data-locale="${locale}" class="text-3xl data-[locale=en-US]:text-xl md:text-5xl md:data-[locale=en-US]:text-3xl">${escapeText(localized(config.title, locale))}</h1></div>
    <div data-guide-line="languages" class="motion-safe:data-[revealing=true]:animate-guide-line-reveal motion-safe:data-[revealing=true]:[animation-delay:300ms]"><div class="mx-auto grid max-w-108 grid-cols-[1fr_1fr] gap-3" role="group" aria-label="${escapeText(localized(field?.label, locale))}">${options}</div>${step.note ? `<p class="fieldcase-language-note">${escapeText(localized(step.note, locale))}</p>` : ""}</div>
    <div data-guide-line="actions" class="mt-8 flex justify-center motion-safe:data-[revealing=true]:animate-guide-line-reveal motion-safe:data-[revealing=true]:[animation-delay:600ms]">${nextButton(t, !field || hasValue(language))}</div>
  </form>`;
}

function cardText(title, detail, inline) {
  const secondLine = inline === undefined
    ? (detail ? `<span class="mt-1 block text-xs-readable text-muted">${escapeText(detail)}</span>` : "")
    : `<span class="fieldcase-card-line mt-1 text-xs-readable text-muted">${inline || `<span class="fieldcase-card-hint">${escapeText(detail)}</span>`}</span>`;
  return `<span class="min-w-0 flex-1"><span data-choice-title class="block font-sub-heading text-base font-semibold text-primary data-[collecting=true]:invisible">${escapeText(title)}</span>${secondLine}</span>`;
}

const collapseClasses = "grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-450 ease-[ease] data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 motion-reduce:transition-none";

function notice(text) {
  return `<div class="guide-note ${collapseClasses}" data-open="${Boolean(text)}" aria-live="polite">
    <div class="min-h-0 overflow-hidden [&_p]:mb-1 [&_p]:border-l-2 [&_p]:border-accent-line [&_p]:pl-4 [&_p]:text-12_8 [&_p]:text-muted">${text ? `<div class="mt-5"><p data-note>${escapeText(text)}</p></div>` : ""}</div>
  </div>`;
}

function findNote(cases, values, locale) {
  return localized(cases?.find(item => matches(item.when, values))?.text, locale);
}

function chooser(field, value, locale, instance, title, optionControl, headingId) {
  const multi = field.type === "multi";
  const label = localized(field.label, locale);
  const legend = headingId ? "" : `<legend class="${label === title ? "sr-only" : "fieldcase-field-title"}">${escapeText(label)}</legend>`;
  return `<fieldset${headingId ? ` aria-labelledby="${headingId}"` : ""}>${legend}<div class="grid gap-3">
    ${field.options.map((option, index) => {
      const chosen = multi ? value?.includes(option.value) ?? false : value === option.value;
      const fieldId = instance + "-" + field.id + "-" + index;
      const title = localized(option.label, locale);
      const description = localized(option.detail, locale);
      if (option.appearance === "action") return `<button type="button" data-action="choose" data-field="${field.id}" data-value="${escapeText(option.value)}" class="guide-choice group/choice border-dashed bg-transparent hover:bg-hover" aria-pressed="${chosen}"><span class="guide-choice-icon">${icon(option.icon)}</span>${cardText(title, description)}<span class="ml-auto text-muted">${icon("expand")}</span></button>`;
      const hasEditor = Boolean(option.inputFields?.length);
      const inline = hasEditor ? (chosen ? optionControl(option) : "") : undefined;
      const body = `<span class="guide-choice-icon">${icon(option.icon)}</span>${cardText(title, description, inline)}
        <span aria-hidden="true" data-selected="${chosen}" class="flex size-5 shrink-0 items-center justify-center ${multi ? "rounded-md" : "rounded-full"} border border-line-strong text-transparent transition data-[selected=true]:border-accent data-[selected=true]:bg-accent data-[selected=true]:text-on-accent motion-reduce:transition-none">${icon("check")}</span>`;
      const card = hasEditor
        ? `<div class="guide-choice group/choice fieldcase-inline-choice"><label for="${fieldId}" class="fieldcase-choice-hit"><span class="sr-only">${escapeText(title)}</span></label>${body}</div>`
        : `<label for="${fieldId}" class="guide-choice group/choice">${body}</label>`;
      return `<div class="relative min-w-0" data-scene-option="${escapeText(option.scene)}">
        <input id="${fieldId}" class="peer sr-only" type="${multi ? "checkbox" : "radio"}" name="${instance}-${field.id}" data-field="${field.id}" value="${escapeText(option.value)}" ${chosen ? "checked" : ""} />
        ${card}
      </div>`;
    }).join("")}</div>${notice(localized(field.options.find(option => option.value === value)?.note, locale))}</fieldset>`;
}

function switchCard(field, value, values, locale, instance) {
  const name = localized(field.label, locale);
  const advice = findNote(field.noteCases, values, locale);
  return `<button type="button" role="switch" id="${instance}-${field.id}" data-action="toggle" data-field="${field.id}" aria-label="${escapeText(name)}" aria-checked="${Boolean(value)}" class="guide-choice group/choice">
    <span class="guide-choice-icon">${icon(field.icon)}</span>
    <span class="min-w-0 flex-1">${cardText(name, localized(field.detail, locale))}${advice ? `<span class="mt-2 block text-xs text-accent-text">${escapeText(advice)}</span>` : ""}</span>
    <span class="epic-switch" aria-hidden="true"><i></i></span>
  </button>`;
}

function textInput(field, value, locale, id) {
  const invalid = fieldError(field, value) === "path";
  return `<span class="fieldcase-input-shell"><input class="fieldcase-card-input" id="${id}" data-field="${field.id}" type="text" autocomplete="off" maxlength="${Number.isSafeInteger(field.maxLength) ? field.maxLength : 240}" value="${escapeText(value)}" placeholder="${escapeText(localized(field.placeholder, locale))}" aria-label="${escapeText(localized(field.label, locale))}"${field.required ? " required" : ""}${invalid ? ' aria-invalid="true"' : ""} /></span>`;
}

function listTrigger(field, value, locale, instance, label, style) {
  const option = field.options.find(item => item.value === value);
  const selected = localized(option?.shortLabel ?? option?.label, locale);
  return `<button type="button" class="fieldcase-list-trigger ${style}" id="${instance}-${field.id}" data-action="open-list" data-field="${field.id}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${instance}-choices" aria-label="${escapeText(label + " · " + selected)}"><span>${escapeText(selected)}</span>${icon("expand")}</button>`;
}

export function choiceListMarkup(field, value, locale) {
  return field.options.map(option => {
    const selected = value === option.value;
    return `<button type="button" class="fieldcase-list-option" role="option" tabindex="-1" aria-selected="${selected}" data-action="list-option" data-value="${escapeText(option.value)}"><span>${escapeText(localized(option.label, locale))}</span>${selected ? icon("check") : ""}</button>`;
  }).join("");
}

function inlineEditor(option, flow, locale, instance) {
  const source = flow.available.get(option.sourceField);
  const method = source && !source.disabled
    ? listTrigger(source, flow.values.get(source.id), locale, instance,
      localized(option.label, locale) + " · " + localized(source.label, locale), "fieldcase-card-source")
    : "";
  const inputs = (option.inputFields ?? []).map(id => flow.available.get(id))
    .filter(field => field && !field.disabled)
    .map(field => textInput(field, flow.values.get(field.id), locale, instance + "-" + field.id)).join("");
  return method || inputs ? `<span class="fieldcase-card-controls">${method}${inputs}</span>` : "";
}

function preferenceCard(field, value, flow, locale, instance, reveal) {
  const title = localized(field.label, locale);
  const option = field.options.find(item => item.value === value);
  const editing = option?.inputFields?.length
    ? inlineEditor(option, flow, locale, instance)
    : "";
  return `<div class="guide-choice group/choice fieldcase-setting-card" data-editing="${Boolean(editing)}" data-revealing="${Boolean(editing) && reveal}">
    <span class="guide-choice-icon">${icon(field.icon)}</span>
    <span class="min-w-0 flex-1 fieldcase-setting-content">
      <span class="block font-sub-heading text-base font-semibold text-primary fieldcase-setting-title">${escapeText(title)}</span>
      ${editing ? `<span class="fieldcase-card-line fieldcase-setting-input mt-1 text-xs-readable text-muted">${editing}</span>` : ""}
    </span>
    ${listTrigger(field, value, locale, instance, title, "fieldcase-setting-source")}
  </div>`;
}

function linkedFields(fields) {
  return new Set(fields.flatMap(field => field.options.flatMap(option => [...(option.inputFields ?? []), option.sourceField])));
}

export function stepMarkup(step, flow, locale, instance, { first, valid, revealProtection = false }) {
  const t = uiText(locale);
  const title = localized(step.title, locale);
  const linked = linkedFields(step.fields);
  const visibleFields = step.fields.filter(field => !linked.has(field.id));
  const question = visibleFields.length === 1 ? visibleFields[0] : null;
  const groupTitle = question && ["choice", "multi"].includes(question.type) && question.presentation !== "setting"
    ? localized(question.label, locale) : "";
  const headingId = groupTitle && groupTitle !== title ? instance + "-question-title" : "";
  const fields = visibleFields.map(field => {
    const value = flow.values.get(field.id);
    if (field.type === "toggle") return switchCard(field, value, flow.values, locale, instance);
    if (field.type === "text") throw new Error("Unbound card input: " + field.id);
    if (field.presentation === "setting") return preferenceCard(field, value, flow, locale, instance, revealProtection);
    return chooser(field, value, locale, instance, title,
      option => inlineEditor(option, flow, locale, instance), headingId);
  }).join("");
  const copy = findNote(step.noteCases, flow.values, locale) || localized(step.note, locale);
  const request = localized(step.requestLabel, locale);
  const action = request
    ? `<button type="submit" class="guide-next" data-action="prepare" ${valid ? "" : "disabled"}>${escapeText(request)}${icon("expand")}</button>`
    : nextButton(t, valid);
  const secondary = step.secondary ? `<button type="button" class="guide-action max-w-[calc(100%-10rem)]" data-action="preview">${icon(step.secondary.icon ?? "book")}${escapeText(localized(step.secondary.label, locale))}</button>` : "";
  return `<form class="flex min-h-0 flex-col" novalidate>
    <header class="shrink-0"><h1 tabindex="-1" class="font-heading text-3xl font-semibold tracking-tight text-primary outline-none md:text-4xl">${escapeText(title)}</h1>
      ${headingId ? `<p id="${headingId}" class="fieldcase-field-title" data-question-title>${escapeText(groupTitle)}</p>` : ""}
    </header>
    <div data-scroll class="${headingId ? "mt-2" : "mt-7"} min-h-0 overflow-x-clip overflow-y-auto">${copy ? `<p class="fieldcase-context">${escapeText(copy)}</p>` : ""}<div class="fieldcase-fields grid gap-3">${fields}</div></div>
    <footer class="mt-7 flex shrink-0 items-center justify-between gap-4">${first ? secondary || "<span></span>" : backButton(t)}${action}</footer>
  </form>`;
}

function reviewRows(step, flow, locale, strings) {
  const { available, values } = flow;
  const answer = id => {
    const field = available.get(id);
    return field ? answerText(field, values.get(id), locale, strings) : "";
  };
  if (step.summary) return step.summary.filter(rule => matches(rule.when, values)).map(rule => ({
    label: localized(rule.label ?? available.get(rule.field)?.label, locale),
    value: rule.field ? answer(rule.field) : localized(rule.text, locale),
  })).filter(row => row.value);

  const seenInputs = linkedFields(Array.from(available.values()));
  const rows = [];
  const add = (label, value) => { if (value) rows.push({ label, value }); };
  for (const [id, field] of available) {
    if (seenInputs.has(id) || field.disabled) continue;
    const value = values.get(id);
    if (id === "changedDirectories") {
      for (const option of field.options) {
        const original = localized(option.detail, locale);
        const final = value?.includes(option.value)
          ? (option.inputFields ?? []).map(answer).filter(Boolean).join(" · ") || answer(option.sourceField) || original
          : original;
        add(localized(option.label, locale), final);
      }
      continue;
    }
    if ((id === "preset" || id === "layers") && value === "custom") continue;
    if ((id === "directories" || id === "preferences") && value === "expanded") continue;
    if (id === "moduleSet" && available.has("selectedModules")) continue;
    if (id === "moduleSet") {
      add(locale === "zh-CN" ? "本次选装" : "This installation",
        value === "core" ? (locale === "zh-CN" ? "本次不安装模块" : "No modules this time") : answer(id));
      continue;
    }
    const option = field.options.find(item => item.value === value);
    const entered = (option?.inputFields ?? []).map(answer).filter(Boolean).join(" · ");
    add(localized(field.label, locale), entered || answer(id));
  }
  return rows;
}

export function reviewMarkup(step, flow, locale, preview) {
  const t = uiText(locale);
  const rows = reviewRows(step, flow, locale, t).map(({ label, value }) =>
    `<div class="flex items-start justify-between gap-6 p-4 text-sm"><dt class="shrink-0 text-muted">${escapeText(label)}</dt><dd class="min-w-0 break-words text-right font-medium text-primary">${escapeText(value)}</dd></div>`
  ).join("");
  return `<form class="flex min-h-0 flex-col" novalidate>
    <header class="shrink-0"><h1 tabindex="-1" class="font-heading text-3xl font-semibold tracking-tight text-primary outline-none md:text-4xl">${escapeText(localized(step.title, locale) || t.review)}</h1></header>
    <div data-scroll class="mt-7 min-h-0 overflow-x-clip overflow-y-auto"><div class="overflow-hidden rounded-2xl border border-line bg-panel">
    ${rows ? `<dl class="grid divide-y divide-line">${rows}</dl>` : `<p class="p-4 text-sm text-muted">${t.empty}</p>`}</div>${notice(preview ? t.preview : localized(step.note, locale))}</div>
    <footer class="mt-7 flex shrink-0 items-center justify-between gap-4">${backButton(t)}${step.readOnly ? "" : `<button type="submit" class="guide-next" data-action="prepare" ${preview ? "disabled" : ""}>${t.make}${icon("expand")}</button>`}</footer>
  </form>`;
}

export function resultFooterMarkup(locale, status, canSend, sent, pending) {
  const t = uiText(locale);
  const showSend = canSend && !sent;
  return `${backButton(t, pending)}
    <div class="guide-result-exports">
      ${!canSend || status === t.sendError ? `<button type="button" class="guide-action" data-action="copy">${icon("copy")}${t.copy}</button>` : ""}
      <button type="button" class="${showSend ? "guide-action" : "guide-next"}" data-action="save">${icon("download")}${t.save}</button>
      ${showSend ? `<button type="button" class="guide-next" data-action="send" ${pending ? "disabled" : ""}>${icon("expand")}${t.send}</button>` : ""}
    </div>`;
}

export function resultMarkup(locale, json, status, canSend, sent, pending, instance, request = false, embedded = false, canAddIdentity = false) {
  const t = uiText(locale);
  const footer = `<footer data-result-footer class="guide-result-footer">${resultFooterMarkup(locale, status, canSend, sent, pending)}</footer>`;
  return `<div data-result class="guide-welcome flex min-h-0 flex-col">
    <div class="guide-wordmark shrink-0"><span>${fieldcaseBrandMarkup(instance + "-result")}</span><h1 tabindex="-1" class="text-3xl">${request ? t.requestDone : t.done}</h1></div>
    <div data-scroll class="mx-auto flex min-h-0 w-full max-w-108 flex-col gap-4 overflow-y-auto">
      <textarea aria-label="${request ? t.request : t.answer}" data-answer readonly rows="9" class="field block min-h-24 w-full resize-none rounded-2xl p-4 text-sm">${escapeText(json)}</textarea>
      ${canAddIdentity ? `<button class="guide-action self-center${embedded ? " mt-4" : ""}" type="button" data-action="git-author">${locale === "zh-CN" ? "补充本地署名" : "Add local Git identity"}</button>` : ""}
      <div>
        <div class="${collapseClasses}" data-result-status data-open="${Boolean(status)}">
          <div class="min-h-0 overflow-hidden">
            <div class="pb-4"><p data-status role="status" aria-live="polite" class="min-h-6 text-sm text-muted">${escapeText(status)}</p></div>
          </div>
        </div>
        ${embedded ? "" : footer}
      </div>
    </div>
    ${embedded ? footer : ""}
  </div>`;
}

export function updateScene(root, step, flow, temporary) {
  const anchor = root.querySelector("[data-scene-anchor]");
  const scene = anchor.querySelector(".guide-scene");
  const visible = Boolean(step.scene || step.sceneFields) && !step.view;
  anchor.toggleAttribute("hidden", !visible);
  if (!visible) return false;
  const scenes = (step.sceneFields ?? []).map(id => flow.available.get(id)?.options.find(option => option.value === flow.values.get(id))?.scene).filter(Boolean);
  const candidate = temporary || scenes.at(-1) || step.scene || "workspace";
  const artwork = [...scene.querySelectorAll("[data-artwork]")];
  const active = artwork.some(group => group.dataset.artwork === candidate) ? candidate : "workspace";
  for (const group of artwork) group.dataset.active = String(group.dataset.artwork === active);
  return true;
}
