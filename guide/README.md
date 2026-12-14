# Fieldcase browser guide

Build the standalone page with Node.js and its standard library.

```sh
node guide/build.mjs --output fieldcase-0.1.3.0-guide.html
node guide/answers.mjs returned-answers.json
```

The welcome language is also used for documentation in a new or copied workspace. A site-specific guide keeps the existing workspace's language from its site sheet. Each page presents one decision and its dependent inputs. A confirmed empty checklist is an empty array. Directory drafts stay in the page when a row is unchecked. Only the active choices and paths enter the returned answer. The top progress buttons return to completed steps.

The UI bundles all resources and verifies choices through the configuration passed to Epic Guide. The default page can return a request for an existing workspace review. For modules, upgrades, settings and restricted troubleshooting, the receiving agent checks the site before preparing actionable choices.

## Present the guide and receive one answer

Use the same fixed guide configuration and JSON contract for both presentation modes. At deployment, check whether the current host supports embedded HTML and native return to the originating session. Use the embedded page when both are available. Otherwise use standalone HTML in an existing browser window where practical. Reuse suitable matching pages and verified capability records.

The agent waits once the page is ready. In an embedded page, the host callback sends the complete JSON to the current session. In a standalone page, the user copies the complete JSON or saves it and returns the file to the originating session. The validator gates planning or a read-only inspection. Implementation authorization is separate.

The embedded build uses the native callback exposed by the host. Standalone pages use copy and save, including in an in-app browser tab. Verify each return path in the host you use.

For 0.1.3.0, the originating Codex session received five complete user submissions in Simplified Chinese. All passed the matching validator. Minimal setup used the embedded build directly. The settings and troubleshooting previews started on their follow-up pages, and the Professional preview started on the result page. Choosing the local identity option added only `gitIdentity: "detected"` to the eight original choices. This choice still requires the agent to verify a usable identity. Separate browser tests covered standalone downloads, and isolated Git repositories covered supplied identities.

```sh
node guide/build.mjs --fragment --output fieldcase-0.1.3.0-guide-inline.html
node guide/build.mjs --site reviewed-site.json --output workspace-guide.html
node guide/build.mjs --site reviewed-site.json --fragment --output workspace-guide-inline.html
node guide/answers.mjs --site reviewed-site.json returned-answers.json
```

Use the same site sheet to build the continuation and verify its returned answer. Return it to the originating session through the selected presentation mode. Recheck the recorded workspace fingerprint and selected items after receipt. The validator reports choices and a repeatable digest.

With a quick Git preset, use “Add local Git identity” on the original result page if the agent reports a missing identity. Return a newly confirmed full answer to that session. A closed page may lose its selections.

## Embedded layout

Keep a stable outer height in the same desktop viewport across short forms, long forms, review, results, and Back. Scroll long content inside the guide and keep the bottom controls accessible. Verify this in the actual embedded host before and after changing the layout.

## Site sheet

- `schemaVersion` is `1`. Set `workflow` to `modules`, `upgrade`, `settings` or `repair`, `workspace` to its display name, and `language` to its actual locale. Supply `fingerprint` as the SHA-256 of the approved site inventory. For repair, use only authorized identity, config and essential error facts. Never read blocked content to compute it.
- `core` describes the adopted source with `version`, `batch` and the source inventory `sha256`.
- `settings` and `repair` require the matching core and only the shared keys above plus `current`. For `settings` pass `helpStyle` (standard/plain) and `reviewLayout` (table/list). Use null for a missing or invalid preference. `keep` preserves the stored field.
- For `repair`, pass `stage`, boolean `enforce` and `restorePrompt` (ask/never-ask). Only `blocked` adds `code` (INDEX_ENTRY_MISMATCH or INDEX_BYTES_MISMATCH) and offers keep/suspend with enforcement on. Only `verified` offers keep/restore after repair with enforcement off. `reminder` omits `guardAction`. Site facts never grant permission. See root §3.3.
- Use the same site sheet and recheck its fingerprint at receipt and before writing. `changes` lists proposed differences only. `unchanged` means no write. A submission never authorizes execution.
- For `modules`, list the three bundled module IDs with `state` of `available`, `installed` or `unavailable`. Available and installed entries carry `source` in the same shape as `core`. An unavailable entry carries a bilingual `reason`.
- For `upgrade`, supply `target` in the source shape and `changes` with unique `id`, bilingual `label`, `local` and `upstream`, and applicable `options` from `keep`, `adopt`, `merge` and `defer`. Derive this from the three-way comparison and the workspace's actual rules, then verify recovery before applying the approved choices. Use an empty `changes` array when nothing needs a decision.
- A sheet with no available modules or no upgrade decisions opens a read-only result. For a missing fixed source, describe the missing materials in a review table in the chat.

Only put information necessary to make the decision in the page. A site-specific HTML belongs with the site's own temporary materials. General distribution uses the build without a site sheet. The root license covers Fieldcase, and the original notices accompany the vendored inputs.
