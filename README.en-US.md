<h1 align="center">Fieldcase</h1>

<p align="center"><strong>Workspace rules that agents can follow across sessions.</strong></p>

<p align="center">Open-source workspace governance. Rules, authorization, progress, and pending work live in local files.</p>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#packs">Packs</a>
</p>

<p align="center"><code>0.1.2.0</code> · <a href="LICENSE">MIT</a></p>

<picture>
  <source media="(max-width: 720px)" srcset="public/fieldcase-banner-compact.png">
  <img src="public/fieldcase-banner.png" alt="Fieldcase · 行匣. Side light falls on a silver sleeve and five frosted index plates.">
</picture>

## Quick start <a name="quick-start"></a>

Start in the matching interactive `guide` HTML. The agent checks whether the host can embed it and return the complete answer natively to the current session. Use the embedded form when both are available. Otherwise use the standalone page and paste or attach the complete JSON in the originating session.

### Agent-assisted installation

Give this block to an agent that can access the internet and read and write local files.

```text
Prepare the Fieldcase guide for this session. Verify the fixed version and obtain the matching HTML from the release page. Check whether this host can present the guide in the current chat and return the complete JSON natively.

https://github.com/rainydesignstudio/fieldcase/releases

Reuse a suitable matching page and existing window. Present the embedded guide here if native return is available. Otherwise give me the standalone HTML so I can complete it and paste or attach the full JSON in this session. Begin only after receiving and verifying that JSON.

For setup or copy adoption, use the verified answer to get the matching language ZIP and manifest. Verify archive_sha256 and unpack into a separate materials directory. For modules or upgrades, first inspect the actual workspace and materials in read-only mode as requested.

I authorize getting, checking, and unpacking materials in the temporary directory and opening the guide. Wait for my plan approval and explicit authorization before writing to the target.
```

### Manual installation

1. Download the guide HTML from the same [release page](https://github.com/rainydesignstudio/fieldcase/releases). If a resource pack is needed, get the appropriate language ZIP and manifest, verify `archive_sha256`, and unpack into a separate directory.
2. Open the matching guide and make the choices in the HTML. Complete the full answer for setup or copy adoption. Start the read-only request shown for modules or upgrades.
3. Paste the complete JSON in the originating session or save the JSON file and send it there.

After receiving valid JSON, the agent checks the workspace. Setup or copy adoption gets a charter plan. Module or upgrade choices appear in the HTML continuation when decisions are needed. Review the plan and explicitly authorize implementation. Local Git needs to be available if selected.

## Packs <a name="packs"></a>

Open the project’s [Releases](https://github.com/rainydesignstudio/fieldcase/releases). Get the ZIP and verification manifest for the same language, then compare the ZIP’s SHA-256 with the manifest’s `archive_sha256`. Each language pack works independently.

<details>
<summary>Check package filenames</summary>

| Language | ZIP | Verification manifest |
|---|---|---|
| Simplified Chinese | `fieldcase-0.1.2.0-zh-CN.zip` | `fieldcase-0.1.2.0-zh-CN-manifest.json` |
| English | `fieldcase-0.1.2.0-en-US.zip` | `fieldcase-0.1.2.0-en-US-manifest.json` |

</details>

## When to use it

| Scenario | How to start |
|---|---|
| **🌱 Start from scratch** | Approve a charter in an empty target and begin with one small task. |
| **📦 Copy into a new workspace** | Keep the source and align directories, rules, and entry points in a separate target. |
| **🤝 Take over an existing workspace** | Give a new session the instance directory. Use the current handoff to recover rules, authorization, and remaining work. |

Workspaces with an active DESIGN can review actual visual output against its rules for one task or by default. The optional cross-workspace module lets you draft a contract and have one lead session coordinate the communication you authorize.

## Source and test coverage

Product sources are available in [Chinese](product/zh-CN/) and [English](product/en-US/). For guide builds and answer validation, see [the guide documentation](guide/README.md).

Isolated tests for 0.1.2.0 covered setup and module adoption in both languages, three live rounds of cross-session communication, DESIGN rereading and visual review, and an upgrade from 0.1.1.1 with targeted recovery.

Earlier candidates tested browser JSON output, native receipt in a chat, DSH JSON validation, setup and takeover, module adoption, and upgrade recovery. See the actual release notes for the supported same-session return modes. The pack README §5 covers empty setup, copy migration, and in-place trials.

The agent uses the pack README to find the active specifications and `AGENT-GUIDE.md`.

See the [changelog](public/changelog/en-US.md) for new features, fixes, and release notes by version.

[MIT License](LICENSE) · Copyright 2026 Rainy
