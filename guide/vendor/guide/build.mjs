import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL(".", import.meta.url));
const readText = path => readFileSync(path, "utf8").replace(/\r\n?/g, "\n");
const read = path => readText(resolve(root, path));
const layout = JSON.parse(read("build/inputs.json"));

function render(file, values) {
  return read(file).replace(/\{\{([A-Za-z]+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw new Error("Unknown template value: " + key);
    return values[key];
  });
}

function packedJson(source) {
  JSON.parse(source);
  // Keep key order, numbers and escapes as written in the input.
  return source.replace(/"(?:\\.|[^"\\])*"|[ \t\r\n]+|[:,]/g, token => {
    if (token.startsWith('"')) return token;
    return token === "," || token === ":" ? token + " " : "";
  });
}

function javascript() {
  const modules = layout.modules.map(path => {
    const bundled = read(path).replace(/^import .*?;\n/gm, "").replace(/^export (?=(?:function|const))/gm, "");
    if (/^(?:import|export) /m.test(bundled)) throw new Error("Unsupported module declaration in " + path);
    return bundled;
  });
  const boot = read("build/bootstrap.js");
  return "(() => {\n" + modules.join("\n") + "\n" + boot + "\n})();";
}

function font(entry) {
  const encoded = readFileSync(resolve(root, entry.file)).toString("base64");
  return '@font-face{font-family:"' + entry.name + '";font-weight:100 900;font-display:swap;src:url(data:font/ttf;base64,' + encoded + ') format("truetype")}';
}

function stylesheet(fragment) {
  const css = layout.styles;
  let palette = read(css.palette);
  const groups = [...palette.matchAll(/\.epic-root \{([^{}]+)\}/g)].map(match => match[1]);
  if (groups.length !== 2) throw new Error("Expected a dark and a light palette");
  palette += "\n.epic-root[data-appearance=dark] {" + groups[0] + "}\n";
  palette += ".epic-root[data-appearance=light] {" + groups[1] + "}\n";
  const fonts = layout.fonts.filter(entry => !fragment || entry.includeInFragment).map(font);
  return [read(css.reference), palette, read(css.guide), ...fonts].join("\n");
}

function build(example, fragment, dev) {
  const configured = '{"example": ' + packedJson(example) + ', "embedded": ' + Boolean(fragment) + '}';
  const data = configured.replaceAll("<", "\\u003c");
  const notices = layout.notices.map(read).join("\n\n");
  if (/<!--|--!?>/.test(notices)) throw new Error("Cannot embed license notices unchanged in an HTML comment");
  const content = render("build/fragment.html", {
    styles: stylesheet(fragment), data, runtime: javascript(), notices
  });
  if (fragment) return content;
  const cdn = dev ? '<script src="' + layout.devScript + '"></script>\n' : "";
  return render("build/page.html", { fragment: content, cdn });
}

function main() {
  const { values } = parseArgs({
    options: {
      config: { type: "string" },
      output: { type: "string" },
      fragment: { type: "boolean" },
      dev: { type: "boolean" },
      help: { type: "boolean" },
    },
  });
  if (values.help) {
    console.log("Usage: node build.mjs [--config FILE] [--output FILE] [--fragment | --dev]");
    return;
  }
  if (values.fragment && values.dev) throw new Error("--fragment and --dev are mutually exclusive");
  const config = values.config ? resolve(values.config) : resolve(root, layout.example);
  const output = values.output ? resolve(values.output) : resolve(root, layout.output);
  const input = values.config === "-" ? readFileSync(0, "utf8") : readText(config);
  const html = build(input, values.fragment, values.dev);
  const size = Buffer.byteLength(html);
  if (values.fragment && size > layout.fragmentLimit) throw new Error("The host fragment exceeds 1 MB");
  writeFileSync(output, html, "utf8");
  console.log(output + ": " + size.toLocaleString("en-US") + " bytes");
}

try {
  main();
} catch (error) {
  console.error("Epic Guide build: " + error.message);
  process.exitCode = 1;
}
