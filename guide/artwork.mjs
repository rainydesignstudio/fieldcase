// The cut-out uses the approved Fieldcase single-ink outline and its original creases.
export function fieldcaseBrandMarkup(id) {
  return `<svg viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <mask id="${id}-creases" x="0" y="0" width="98" height="100" maskUnits="userSpaceOnUse">
        <path fill="white" d="M0 0h98v100H0z"/>
        <path fill="none" stroke="black" stroke-width="2.5" d="m8.8 27.5 21.4 8.3M8.8 68.5l21.4 8.3"/>
      </mask>
      <mask id="${id}-cutout" x="0" y="0" width="32" height="32" maskUnits="userSpaceOnUse">
        <rect width="32" height="32" fill="white"/>
        <g transform="translate(4.34 4.34) scale(.216) translate(5.5 4.75)" fill="black" mask="url(#${id}-creases)">
          <path d="M10 28 48 6l39 15-38 22-19.5-7.5v11L10 57.8Z"/>
          <path d="m10 69 38-22 24.5 9.5-34 19.7-9-3.5v8.5L10 92.5Z"/>
        </g>
      </mask>
    </defs>
    <path d="M10 0h16a6 6 0 0 1 6 6v16a10 10 0 0 1-10 10H6a6 6 0 0 1-6-6V10A10 10 0 0 1 10 0Z"
      class="fill-accent group-hover:fill-accent-strong group-focus-visible:fill-accent-strong"
      mask="url(#${id}-cutout)"/>
  </svg>`;
}

const frontCardContent = `
<g data-artwork="settings" data-active="false" class="transform-[translateY(8px)] opacity-0 transition-[opacity,transform] duration-600 ease-[ease] data-[active=true]:transform-[translateY(0)] data-[active=true]:opacity-100 motion-reduce:transition-none">
  <g stroke="var(--color-accent-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M180 191h142M180 239h142M180 287h142"/>
    <circle cx="211" cy="191" r="10" fill="var(--color-panel)"/>
    <circle cx="285" cy="239" r="10" fill="var(--color-panel)"/>
    <circle cx="240" cy="287" r="10" fill="var(--color-panel)"/>
  </g>
</g>
<g data-artwork="repair" data-active="false" class="transform-[translateY(8px)] opacity-0 transition-[opacity,transform] duration-600 ease-[ease] data-[active=true]:transform-[translateY(0)] data-[active=true]:opacity-100 motion-reduce:transition-none">
  <g stroke="var(--color-accent-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M251 160l64 23v49q0 51-64 83-64-32-64-83v-49z"/>
    <circle cx="245" cy="227" r="25"/><path d="M264 246l19 19"/>
  </g>
</g>
<g data-artwork="workspace" data-active="false" class="transform-[translateY(8px)] opacity-0 transition-[opacity,transform] duration-600 ease-[ease] data-[active=true]:transform-[translateY(0)] data-[active=true]:opacity-100 motion-reduce:transition-none">
  <path d="M165 167a8 8 0 0 1 8-8h43l8 8h104a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H173a8 8 0 0 1-8-8Z"
    fill="var(--color-accent-soft)" stroke="var(--color-accent-line)" stroke-width="1.3"/>
  <path d="M179 183h9l4 4h12v12h-25Z" stroke="var(--color-accent-text)" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M190 215v83m0-51h17m-17 51h17" stroke="var(--color-accent-line)" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="207" y="230" width="129" height="34" rx="7" fill="var(--color-panel)" stroke="var(--color-line-strong)"/>
  <rect x="207" y="281" width="129" height="34" rx="7" fill="var(--color-panel)" stroke="var(--color-line-strong)"/>
  <path d="M220 240h9l4 4v11h-13Zm9 0v5h4m-13 47h13v11h-13Zm0 3h13"
    stroke="var(--color-muted)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="var(--color-primary)" font-family="var(--font-sans)" font-size="15" font-weight="600">
    <text data-art-locale="zh-CN" x="214" y="196">工作区</text>
    <text data-art-locale="en-US" x="214" y="196">Workspace</text>
    <text data-art-locale="zh-CN" x="245" y="252">文档</text>
    <text data-art-locale="en-US" x="245" y="252">Docs</text>
    <text data-art-locale="zh-CN" x="245" y="303">临时文件</text>
    <text data-art-locale="en-US" x="245" y="303">Temp</text>
  </g>
</g>
<g data-artwork="modules" data-active="false" class="transform-[translateY(8px)] opacity-0 transition-[opacity,transform] duration-600 ease-[ease] data-[active=true]:transform-[translateY(0)] data-[active=true]:opacity-100 motion-reduce:transition-none">
  <rect x="162" y="230" width="178" height="82" rx="12" fill="var(--color-panel)" stroke="var(--color-line-strong)" stroke-width="1.3"/>
  <path d="M173 297h156" stroke="var(--color-line-strong)" stroke-linecap="round"/>
  <rect x="175" y="245" width="42" height="39" rx="6" fill="var(--color-hover)" stroke="var(--color-line-strong)"/>
  <rect x="230" y="245" width="42" height="39" rx="6" fill="var(--color-accent-soft)" stroke="var(--color-accent-line)" stroke-dasharray="3 3"/>
  <rect x="285" y="245" width="42" height="39" rx="6" fill="var(--color-hover)" stroke="var(--color-line-strong)"/>
  <path d="M187 262h18m-18 7h13m97-7h18m-18 7h13" stroke="var(--color-faint)" stroke-width="1.55" stroke-linecap="round"/>
  <path d="M239 216v26m24-26v26" stroke="var(--color-accent-text)" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="3 4" opacity=".7"/>
  <rect x="224" y="157" width="54" height="65" rx="9" fill="var(--color-accent-soft)" stroke="var(--color-accent-line)" stroke-width="1.4"/>
  <path d="M233 165h36m-33 48h30" stroke="var(--color-muted)" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>
  <rect x="238" y="177" width="26" height="26" rx="6" fill="var(--color-panel)" stroke="var(--color-accent-line)"/>
  <path d="M251 183v14m-7-7h14" stroke="var(--color-accent-text)" stroke-width="1.85" stroke-linecap="round"/>
</g>
<g data-artwork="upgrade" data-active="false" class="transform-[translateY(8px)] opacity-0 transition-[opacity,transform] duration-600 ease-[ease] data-[active=true]:transform-[translateY(0)] data-[active=true]:opacity-100 motion-reduce:transition-none">
  <rect x="161" y="185" width="53" height="106" rx="8" fill="var(--color-panel)" stroke="var(--color-line-strong)" stroke-width="1.25"/>
  <rect x="224" y="167" width="54" height="124" rx="8" fill="var(--color-accent-soft)" stroke="var(--color-accent-line)" stroke-width="1.4"/>
  <rect x="288" y="185" width="53" height="106" rx="8" fill="var(--color-panel)" stroke="var(--color-line-strong)" stroke-width="1.25"/>
  <path d="M169 215h37m26-12h38m26 12h37" stroke="var(--color-line-strong)" stroke-linecap="round"/>
  <path d="M170 232h33m-33 13h24m-24 14h33m30-34h35m-35 36h25m39-29h33m-33 13h34m-34 27h24"
    stroke="var(--color-muted)" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
  <rect x="231" y="234" width="39" height="13" rx="3" fill="var(--color-panel)" stroke="var(--color-accent-line)"/>
  <rect x="295" y="251" width="39" height="13" rx="3" fill="var(--color-accent-soft)" stroke="var(--color-accent-line)"/>
  <path d="M237 240.5h26m38 17h26" stroke="var(--color-accent-text)" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M188 298v8c0 4 3 6 7 6h112c4 0 7-2 7-6v-8m-63 0v14"
    stroke="var(--color-accent-line)" stroke-width="1.45" stroke-linecap="round"/>
  <circle cx="251" cy="312" r="3" fill="var(--color-accent)"/>
  <g fill="var(--color-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" text-anchor="middle">
    <text data-art-locale="zh-CN" x="187.5" y="206">旧版</text>
    <text data-art-locale="zh-CN" x="251" y="192">本区</text>
    <text data-art-locale="zh-CN" x="314.5" y="206">新版</text>
    <text data-art-locale="en-US" x="187.5" y="206">Old</text>
    <text data-art-locale="en-US" x="251" y="192">Local</text>
    <text data-art-locale="en-US" x="314.5" y="206">New</text>
  </g>
</g>
`;

export const fieldcaseSceneMarkup = `<div aria-hidden="true" data-gathering="false" data-auto-save="false" data-auto-snapshot="false" class="guide-scene group/scene relative aspect-square w-full max-w-120">
<svg class="size-full overflow-visible" viewBox="0 0 480 480" fill="none">
<defs>
<linearGradient id="EPICSCENE-paper" x1="140" y1="50" x2="350" y2="400" gradientUnits="userSpaceOnUse">
<stop stop-color="var(--color-panel)">
</stop>
<stop offset="1" stop-color="var(--color-hover)">
</stop>
</linearGradient>
<linearGradient id="EPICSCENE-metal" x1="0" x2="1">
<stop stop-color="var(--color-muted)">
</stop>
<stop offset=".32" stop-color="var(--color-hover)">
</stop>
<stop offset=".65" stop-color="var(--color-faint)">
</stop>
<stop offset="1" stop-color="var(--color-secondary)">
</stop>
</linearGradient>
<linearGradient id="EPICSCENE-folder" x1="240" y1="334" x2="240" y2="448" gradientUnits="userSpaceOnUse">
<stop stop-color="var(--color-panel)">
</stop>
<stop offset="1" stop-color="color-mix(in oklab, var(--color-hover) 85%, var(--color-accent-soft))">
</stop>
</linearGradient>
</defs>
<g class="transition-opacity duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-data-[gathering=true]/scene:opacity-35 motion-reduce:transition-none">
<circle cx="247" cy="241" r="166" class="fill-accent-soft/25">
</circle>
<path d="M78 191c16-73 74-122 145-128M338 391c45-27 72-69 78-119" class="stroke-accent-line/50" stroke-width="1" stroke-linecap="round">
</path>
</g>
<g class="guide-folder-rise">
<path d="M104 295v-16a12 12 0 0 1 12-12h77a13 13 0 0 1 10 5l14 16h154a12 12 0 0 1 12 12v133a12 12 0 0 1-12 12H116a12 12 0 0 1-12-12Z" fill="var(--color-hover)" stroke="var(--color-line-strong)">
</path>
<path d="M117 280h72m29 20h151" stroke="var(--color-panel)" stroke-opacity=".5" stroke-linecap="round">
</path>
</g>
<g>
<g>
<g class="origin-[251px_226px] -rotate-7 translate-y-0 drop-shadow-(--editor-panel-shadow) transition-[rotate,translate] duration-[500ms,650ms] ease-[cubic-bezier(.22,1,.36,1)] delay-[350ms,0ms] group-data-[gathering=true]/scene:rotate-0 group-data-[gathering=true]/scene:translate-y-6 group-data-[gathering=true]/scene:delay-[0ms,350ms] motion-reduce:transition-none">
<g transform="translate(285 352)">
<g data-guide-snapshot="far" class="origin-top-left rotate-0 opacity-0 transition-[opacity,rotate,translate] delay-75 duration-700 ease-out group-data-[auto-snapshot=true]/scene:delay-0 group-data-[auto-snapshot=true]/scene:-translate-x-4 group-data-[auto-snapshot=true]/scene:-translate-y-1 group-data-[auto-snapshot=true]/scene:-rotate-14 group-data-[auto-snapshot=true]/scene:opacity-100 motion-reduce:transition-none">
<rect x="-146" y="-279" width="224" height="306" rx="10" fill="var(--color-hover)" stroke="var(--color-line-strong)" stroke-width=".8">
</rect>
</g>
<g data-guide-snapshot="near" class="origin-top-left rotate-0 opacity-0 transition-[opacity,rotate,translate] duration-700 ease-out group-data-[auto-snapshot=true]/scene:delay-75 group-data-[auto-snapshot=true]/scene:-translate-x-1.5 group-data-[auto-snapshot=true]/scene:-translate-y-0.5 group-data-[auto-snapshot=true]/scene:-rotate-7 group-data-[auto-snapshot=true]/scene:opacity-100 motion-reduce:transition-none">
<rect x="-146" y="-279" width="224" height="306" rx="10" fill="var(--color-list)" stroke="var(--color-line-strong)" stroke-width=".8">
</rect>
</g>
</g>
<rect x="139" y="73" width="224" height="306" rx="10" fill="url(#EPICSCENE-paper)" stroke="var(--color-line-strong)" stroke-width=".8">
</rect>
<path d="M151 83h198" stroke="var(--color-panel)" stroke-opacity=".8">
</path>
<text x="163" y="110" font-family="ui-monospace, monospace" font-size="13" font-weight="700" class="fill-primary" data-scene-mark>F</text>
<path d="M192 106h76" class="stroke-line-strong stroke-1">
</path>
<circle cx="334" cy="105" r="4" class="fill-accent">
</circle>
<g transform="translate(334 105)">
<g class="scale-75 opacity-0 transition-[opacity,scale] duration-300 group-data-[auto-save=true]/scene:scale-100 group-data-[auto-save=true]/scene:opacity-100 motion-reduce:transition-none">
<circle data-guide-autosave="true" cx="0" cy="0" r="11" stroke-width="1.8" stroke-dasharray="45 24" stroke-linecap="round" class="stroke-accent animate-guide-autosave [animation-play-state:paused] group-data-[auto-save=true]/scene:[animation-play-state:running] motion-reduce:animate-none">
</circle>
</g>
</g>
<path d="M163 125h175" class="stroke-line-strong stroke-1">
</path>
${frontCardContent}
<path d="M163 350h175" class="stroke-line-strong stroke-1">
</path>
<path d="M163 359h25m132 0h18" stroke="var(--color-faint)" stroke-width="2" stroke-linecap="round">
</path>
</g>
</g>
<g>
<g class="transform-[translate(72px,256px)_rotate(-15deg)] drop-shadow-(--editor-panel-shadow) transition-transform duration-750 ease-[cubic-bezier(.22,1,.36,1)] group-data-[gathering=true]/scene:transform-[translate(99px,261px)_rotate(-3deg)_scale(.8)] motion-reduce:transition-none">
<rect width="82" height="91" rx="12" fill="var(--color-accent-soft)" stroke="var(--color-accent-line)">
</rect>
<path d="M15 17h23" stroke="var(--color-accent-line)" stroke-width="2" stroke-linecap="round">
</path>
<path d="M18 40h46m-46 12h37m-37 12h42" stroke="var(--color-accent-text)" stroke-width="3" stroke-linecap="round">
</path>
<circle cx="65" cy="18" r="3" fill="var(--color-accent-text)">
</circle>
</g>
<g class="transform-[translate(379px,160px)_rotate(24deg)] drop-shadow-(--editor-panel-shadow) transition-transform duration-750 ease-[cubic-bezier(.22,1,.36,1)] group-data-[gathering=true]/scene:transform-[translate(373px,189px)_rotate(8deg)_scale(.92)] motion-reduce:transition-none">
<rect width="13" height="159" rx="6.5" fill="url(#EPICSCENE-metal)">
</rect>
<path d="M0 138h13v21l-6.5 24L0 159Z" fill="var(--color-line-strong)">
</path>
<path d="m3 172 3.5 11L10 172Z" fill="var(--color-primary)">
</path>
<path d="M3 15v51" stroke="var(--color-panel)" stroke-width="1.5" stroke-linecap="round">
</path>
</g>
</g>
</g>
<g class="guide-folder-rise drop-shadow-(--editor-toggle-shadow)">
<path d="M106 334h76c7 0 10 3 14 7l7 7h177c8 0 12 6 11 13l-9 74c-.6 8-6 13-14 13H115c-8 0-13-5-14-13L92 349c-.7-8 5-15 14-15Z" fill="url(#EPICSCENE-folder)" stroke="var(--color-line-strong)" stroke-width=".8">
</path>
<path d="M108 341h72c6 0 8 3 12 7l7 7h178" stroke="var(--color-line-strong)" stroke-opacity=".6" stroke-linecap="round">
</path>
<path d="M113 438h254" stroke="var(--color-line-strong)" stroke-opacity=".5" stroke-linecap="round">
</path>
<rect x="127" y="376" width="46" height="26" rx="5" fill="var(--color-accent-soft)" stroke="var(--color-accent-line)" stroke-width=".8">
</rect>
<text x="150" y="394" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" font-weight="600" fill="var(--color-accent-text)" data-scene-mark>F</text>
<path data-name-lines d="M194 389h146m-146 9h98" stroke="var(--color-muted)" stroke-width="2" stroke-opacity=".35" stroke-linecap="round">
</path>
</g>
<foreignObject x="194" y="371" width="160" height="36" data-scene-name hidden>
<div class="flex h-full items-center">
<span class="block w-full truncate font-sub-heading text-sm text-secondary">
</span>
</div>
</foreignObject>
</svg>
</div>`;
