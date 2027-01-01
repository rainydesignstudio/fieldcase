<h1 align="center">Fieldcase</h1>

<p align="center"><strong>Workspace rules that agents can follow across sessions.</strong></p>

<p align="center">Source-available workspace governance. Rules, authorization, progress, and pending work live in local files.</p>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#packs">Packs</a>
</p>

<p align="center"><code>0.1.7.0</code> · <a href="LICENSE">MITNC-1.0 + Fieldcase No Claude</a></p>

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

For setup or copy adoption, get the matching language ZIP and manifest, verify archive_sha256 and unpack into a separate materials directory. Other requests start with read-only checks. For troubleshooting, check only essential facts and keep blocked work stopped.

I authorize getting, checking, and unpacking materials in the temporary directory and opening the guide. Wait for my plan approval and explicit authorization before writing to the target.
```

### Manual installation

1. Download the guide HTML from the same [release page](https://github.com/rainydesignstudio/fieldcase/releases). If a resource pack is needed, get the appropriate language ZIP and manifest, verify `archive_sha256`, and unpack into a separate directory.
2. Pick a task in the Guide. For setup or a whole-workspace copy, choose a suggested layout or customize your own, review preferences and submit the full answer. Start with a read-only request for single-project import, modules, upgrades, settings or index protection troubleshooting.
3. Paste the complete JSON in the originating session or save the JSON file and send it there.

After the agent checks the workspace, use the matching Guide continuation for any decisions. Settings cover help style and review layout only. Troubleshooting is restricted to the authorized root maintainer. Review the plan and explicitly authorize changes. Git requires local support. If your quick preset needs a Git identity, add it from the result page and resubmit.

## Packs <a name="packs"></a>

Open the project’s [Releases](https://github.com/rainydesignstudio/fieldcase/releases). Get the ZIP and verification manifest for the same language, then compare the ZIP’s SHA-256 with the manifest’s `archive_sha256`. Each language pack works independently.

<details>
<summary>Check package filenames</summary>

| Language | ZIP | Verification manifest |
|---|---|---|
| Simplified Chinese | `fieldcase-0.1.7.0-zh-CN.zip` | `fieldcase-0.1.7.0-zh-CN-manifest.json` |
| English | `fieldcase-0.1.7.0-en-US.zip` | `fieldcase-0.1.7.0-en-US-manifest.json` |

</details>

## When to use it

| Scenario | How to start |
|---|---|
| **🌱 Start from scratch** | Approve a charter in an empty target and begin with one small task. |
| **📦 Copy into a new workspace** | Keep the source and align directories, rules, and entry points in a separate target. |
| **📂 Bring in one project** | Keep the original. Choose Git tracking and governance separately and resolve rules one at a time. |
| **🤝 Take over an existing workspace** | Give a new session the instance directory. Use the current handoff to recover rules, authorization, and remaining work. |

Use `Discussion: Record requirements` to check for existing requests and keep a note in chat. Combine it with `Draft` to review the proposed entries. Before delivering a UI change, follow the user path to completion or a safe exit. During upgrades, check retained rules and index links against the actual workspace.

Workspaces with an active DESIGN can review visual output per task or by default. When only a reply from another session is pending, the agent explains how to resume and yields control. The optional cross-workspace module supports contracts, authorized coordination and reply follow-up. Follow-up defaults off. Automatic resumption depends on permission and host capabilities. Relay, Forward and Monitor between ChatGPT and Codex require approved native routes. Monitoring defaults to observation.

## Why does Fieldcase support only `AGENTS.md` and exclude `CLAUDE.md`?

> **TL;DR** · Keep one copy of each project rule. Fieldcase uses `AGENTS.md` as its sole general-purpose workspace governance entry point so different tools see the same rules, permissions, and handoff requirements.

**No Claude** · Starting with 0.1.4.1, Fieldcase excludes Claude Code and all Claude models. The [project license](#fieldcase-license) prohibits direct or indirect use of covered material with them, including through third-party apps, APIs, proxies, and multi-agent workflows.

<details>
<summary><strong>Read the full rationale, maintenance example, and compatibility costs</strong></summary>

**A project's rules should survive a change of tools.**

### How many copies of the same rules should a project maintain?

Repository-level instructions for AI agents are useful. Tool-specific instruction files introduce a growing maintenance burden.

A single repository may contain `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, and `.github/copilot-instructions.md`.

Several of these files may describe the same project structure, development conventions, build commands, testing requirements, and authorization boundaries.

Every change to those conventions can require coordinated updates across multiple files and validation against multiple loading mechanisms. That cost grows with the project, the team, and the number of tools involved.

### When instructions diverge

Consider a project that previously allowed agents to commit changes automatically after passing local tests.

The maintainer later revokes that permission and updates `AGENTS.md` to require explicit user authorization for every commit. An outdated `CLAUDE.md` still contains the previous instruction.

Two developers can check out the same Git commit and work in the same directory, yet give their agents different instructions simply because they use different tools.

The same problem can affect dependencies, production configuration, data migration, paused tasks, repository operations, and publishing.

A single governance decision can require repeated verification across every tool, directory, and contributor's environment. **For a long-lived project, this can become a maintenance nightmare.**

### Why Fieldcase refuses to maintain a `CLAUDE.md` compatibility layer

File imports, symbolic links, generated copies, and synchronization scripts introduce their own maintenance requirements.

Loading precedence, directory inheritance, version differences, platform-specific behavior, and additional verification all become part of the project's ongoing responsibilities.

Fieldcase declines to assume those tool-specific maintenance costs or pass them on to its users.

### The Fieldcase approach

`AGENTS.md` is a project instruction convention shared by multiple development tools. Its plain Markdown format supports direct reading, review, comparison, and version control.

Fieldcase assigns each responsibility a clear place.

| File | Responsibility |
|---|---|
| `AGENTS.md` | Rules, responsibilities, authorization, and work modes |
| `HANDOFF.md` | Progress, pending work, decisions, and continuity |
| `INDEX.md` | File, specification, and resource discovery |
| `DESIGN.md` | Adopted project design requirements |
| `config.json` | Instance configuration and adopted sources |

Changing agents should not require rewriting a project's governance. Changing harnesses should not require reconstructing its history.

Fieldcase does not generate, import, convert, synchronize, or recognize `CLAUDE.md` as a governance authority. No compatibility layer is provided.

**Project rules belong to the project.**

</details>

## Source and test coverage

Product sources are available in [Chinese](product/zh-CN/) and [English](product/en-US/). For guide builds and answer validation, see [the guide documentation](guide/README.md).

In 0.1.3.0, a user submitted five complete answers through the embedded Guide in Codex. The original session received and validated all five with the matching validator. They covered Minimal setup, settings and troubleshooting follow-ups in isolated workspaces, and the Professional preset before and after a Git identity choice. Submitting an answer does not change the configuration.

Isolated tests for 0.1.2.0 covered setup and module adoption in both languages, three live rounds of cross-session communication, DESIGN rereading and visual review, and an upgrade from 0.1.1.1 with targeted recovery.

Earlier candidates tested browser JSON output, native receipt in a chat, DSH JSON validation, setup and takeover, module adoption, and upgrade recovery. See the actual release notes for the supported same-session return modes. The pack README §5 covers empty setup, copy migration, and in-place trials.

The agent uses the pack README to find the active specifications and `AGENT-GUIDE.md`.

See the [changelog](public/changelog/en-US.md) for new features, fixes, and release notes by version.

## License <a name="fieldcase-license"></a>

Starting with 0.1.4.1, Fieldcase’s own materials are source-available under [**MITNC-1.0 with the Fieldcase No Claude Supplement**](LICENSE). Use, modification, redistribution, and derivative works are subject to the full license, including Section 2(e) on Claude Code and the Claude model family.

Version 0.1.4.0 and earlier releases retain their original MIT license. Third-party components, fonts, and user-imported material retain their respective licenses and ownership.

Copyright © 2026 Rainy
