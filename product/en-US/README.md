# fieldcase · English resource pack

fieldcase is a starting point for setting up, copying into, and taking over a workspace with an agent. The root files define rules, navigation, configuration, and handoff. D holds documentation and current rules; T holds temporary artifacts. Add K, R, or M as needed. See §2 for each layer's role.

## 1. Where to start

**No Claude** · Check the tool, model and destination before sharing this pack with an agent. Section 2(e) of the [license](LICENSE) prohibits direct or indirect use of covered material with Claude Code or any Claude model. Only `AGENTS.md` is supported for general workspace governance. `CLAUDE.md` is unsupported.

Unpack the pack into a separate materials directory. Use the matching Guide HTML for setup, copy adoption, single-project import, modules, upgrade review, workspace settings and restricted troubleshooting. Use an embedded page when the host can present it and return the full answer natively. Otherwise complete the standalone page and paste or attach the full JSON in the originating session.

Choose the language and task in the HTML. Setup submits the complete answer. Other workflows start with a read-only request. Submit any choices on a matching continuation. If trusted troubleshooting is unavailable, preserve current values under root §3.3. The agent starts planning or inspecting only after the current session receives and verifies the JSON. Verify the materials root and actual target separately. A confirmed session directory or a target yet to be created can be used. Include a small task in the charter plan for setup.

Use the [root index](INDEX.md) to locate the [root rules](AGENTS.md), [handoff](HANDOFF.md), and [configuration](config.json). Follow the [docs entry](INDEX.md#docs) to agent-guide in D. See §§1–2 of that guide for launching and receipt, and §1.3 here for resuming already approved work.

This is the Fieldcase 0.1.7.0 English resource pack with 12 core files and 10 supporting files for K, R, M, and modules. Verify the core source version, language, and batch against the fixed manifest. The pack batch is `fieldcase-0.1.7.0-en-US-r02` and its language is `en-US`. Check layer and module materials through the distribution index. See §5 for test scope and license terms.

Actual work requires local read and write access, and Git capability if selected. Launch and submission use the verified host integration. Implement only with explicit authorization.

### 1.1 Minimal start

Choose “Minimal · documents and temp” in the guide and submit. A useful first task is a brief entry note for the next person with one verified reference. Minimal uses the root, D, and T, no Git, and the core and selected-layer rules.

Include the small task in the plan alongside the charter. If authorization covers only writing the charter, stop at Ready to start once it is in place. If the same authorization covers the small task, use the agreed target version and verify the result. See §1.3 to hand over to a new session.

### 1.2 From resources to an approved charter

1. After the current session verifies the complete guide JSON, confirm the language and matching fixed resources. Obtain the user pack from the verified official release and identify the pack and source archive separately.
2. Verify the submitted setup or copy route and governance direction. The choices cover full fieldcase governance or partial or complete local governance with private copies of the adopted originals. Do not infer the choice from previous customizations or from the presence of originals. Retain names, business facts, and settings that can be changed as the plan permits. The usual migration sequence is copy, align governance, and then initialize Git in the target if chosen. Keep the source in place; moving it needs explicit authorization.
3. Have the agent verify the source, target, identity, components, paths, config, and Git. Submit changes to choices through the guide. The adopting workspace implements the chosen governance in the target and checks its actual external dependencies.
4. Review the full plan and draft charter in the chat and confirm the target version. Once document writing is authorized, preserve the adopted originals and write the charter and necessary files together. A newly active charter is Ready to start if concrete work has not begun. Preparation has no separate state or flag.
5. When environment setup, dependencies, business copying, Git setup, or the small task actually starts, use In development and keep the same target version. After an interruption, do only what remains. Finishing a stage does not return the workspace to Ready to start. Releasing a version and publishing it are separate decisions.

The template leaves `locale` and `governance_adoption` unset until the user confirms the language and governance choice. English resources and the supplied D and T files do not answer on the user's behalf. If resources for the selected language or layer are missing, use the guide to check them rather than switching the selection silently.

### 1.3 Take over an existing workspace

Give the new session the actual workspace root. The agent rereads the applicable rules and current handoff as directed by the root rules, checks the target version, state, branch, sources, existing work, and remaining items, and resumes within valid authorization. Do not redo finished work or ask again for confirmed choices. New tasks need an explicit scope and completion conditions. If there is no Git, state the actual limits on history and isolation.

For setup and whole-workspace copy, choose a suggested layout or your own settings. To bring one project into an existing workspace, first submit a read-only request. Choose Git and governance separately and review individual conflicts on the site page. See [Agent guide](docs/AGENT-GUIDE.md) §7.2.

## 2. Components and responsibilities

| Component | Purpose |
|---|---|
| Root files | AGENTS governs permissions, HANDOFF records the current work and lifecycle state, config records choices and core and module sources, and INDEX provides navigation |
| D | Local documentation and current rules, reached from `docs` in the root index. Rules stay in the local `spec` directory; D has no separate repository, layer version, or content pin |
| K (optional) | A working knowledge base. Create one, use a shared one, or import approved material. Core rules do not require an empty K layer |
| R and M (optional) | Reference snapshots and evidence, or production materials. Use their actual protocols and permissions |
| T | Temporary artifacts and inactive materials, filed by ownership. T has no separate repository. Do not copy a shared T or add shared categories without authorization |

D INDEX locates the three core specifications and records their types and B. Use D identifiers without root aliases. Provider and parent rules keep their actual scope.

D:upstream preserves exact adopted originals; a copy does not adopt it. See §4 and root governance for upgrade recovery, and the applicable release rules for ordinary backups.

## 3. Optional modules and discovering more capabilities

| Module | What it provides | Required support |
|---|---|---|
| Knowledge acquisition | Methods for fetching, converting, indexing, and optional verification | D methods and T cache; approved K destination for formal output. No bundled business knowledge base |
| Cross-workspace collaboration | Contracts, contact, dispatch, coordination, optional reply follow-up and, between ChatGPT and Codex, Relay, Forward and Monitor | Contract specification, entry and root rules. Installation grants no sending or scheduling rights |
| Unattended work | Unattended preflight, task heartbeat, continuous iteration, and separately enabled retry extension | Root rules, handoff facts, and a T review entry. Installation does not start work. Adoption requires compatible resources and host capability |
| Project skills | Optional wrappers for actual modules | Same authority and compatibility baseline. No mandatory global install or predetermined quantity |

With local T, find the optional originals through `distribution` and the fieldcase resource index. If shared T has no such category, use the fixed pack entry registered in D instead of adding a shared category. Read that index, then the adoption guide. Available resources are not enabled resources. The pack registers only D and T by default; empty layer protection targets and `modules` do not mean the user has selected the minimal setup. Check the live root INDEX and configuration for actual adoption. Apply the user's choices, compatibility checks, and approval and execution gates. Record the exact source after adoption succeeds; do not maintain a duplicate source list here.

After a valid guide request for modules or upgrade review, check local capabilities and instructions. Report missing compatible release materials and obtain them with permission. Present installable choices or differences in an HTML continuation. Adoption and implementation follow the actual authorization.

Use `Discussion: Sketch` to preview an interface, directory tree, process, relationship or state machine. Sample titles include `Sketch | Interface` and `Sketch | Directory tree`. For interactive previews use `Discussion: Visualize` or `Discussion: visualize`. For complete wording and diffs use `Discussion: Draft`. The root rules govern access and capabilities. Previews grant no implementation or acceptance rights.

Use `Discussion: Record requirements` to check for existing items and make a note in chat. `Discussion: Record requirements + Draft` shows the complete registration diff. Writing and implementation require their own authority. For changed UI paths, check from the user entry through completion or safe exit independently of visual review.

## 4. Customization and updates

Root and local indexes own paths. The configuration records source versions for the core and modules. D:upstream locates the actual adopted originals, including the exact batch when version numbers are shared. HANDOFF records the local work version, lifecycle state, and actual dependencies.

Compare adopted originals, the workspace and new originals under the actual governance direction. Follow active links to check retained rules too. Report missing evidence and its impact. Having no choices to make does not establish a successful upgrade. After approval and execution authority, verify recovery per path under root §6. Keep a list for paths covered by Git and snapshot the rest. Recover affected paths on failure. Update the relevant sources only after verification.

Direction 1 uses fieldcase rules and the documented settings; replacing its entire local governance is not merely configuration. Direction 2 allows partial or complete local governance, with a clearly recorded adoption scope and owner. Updates are optional. Do not switch direction silently or promise that all customizations are compatible. For procedures, see the Agent Guide. The root rules and specifications own the models.

## 5. Test coverage and limits

The handoff and configuration files are templates. Optional materials are included. Extracting or reading the pack does not create a workspace or enable a module. Submitting ordinary answers does not replace explicit authorization to proceed.

Earlier isolated tests used separate, fixed Chinese candidates.

- First use and handoff: A user completed first use in an isolated workspace without Git and reviewed a small documentation task. A new session found the pending task from the workspace files and continued it after explicit authorization. A separate test covered read-only handoff. The original records retain deviations in rereading all applicable rules and recording pending review status. Review of the full changes before authorization was not verified.
- Git and migration: Tests covered creating a new repository, using a development branch with the same version, and a local trial release, including a main-branch fast-forward, backup, archival, and the release state. A separate migration test used an earlier answer set, copied the selected material, aligned the governance, and kept the knowledge base. The source copy was preserved, and the target used no Git.
- Source versions and recovery: Isolated examples located the exact original materials when candidates shared a version number, and verified targeted recovery using Git, necessary snapshots, or both. Earlier examples of adoption models, repository layouts, and optional materials retain their own test scope.

Field trials covered three scenarios.

- Empty workspace: The charter and entry note were written and reviewed. A new session took over from the instance files in read-only mode. A small project had a plan and follow-up tasks recorded.
- Copy migration: The source stayed in place. The separate target adopted the core governance and entry points, and a new session continued from the target files. The target had no Git repository.
- In-place adoption: An existing workspace captured its governance files and verified an isolated restore before applying the approved changes. The checks covered the actual shared source and its protections. A new session completed a scoped document task from the live workspace, and the user accepted this trial.

Earlier packs in both languages were unpacked and their entry points checked. English Minimal trials covered writing the charter and the first reread. A separate English instance also covered local Git and a one-page entry guide. These results use the status values actually written by those fixed candidates. Compatibility of the localized status labels is assessed in a focused regression for that revision.

A separate cross-host trial covered read-only takeover of a Chinese instance.

Version 0.1.1.0 added these checks.

- In an ordinary browser, a user clicked copy and save for the same Chinese Minimal setup answer. Both JSON exports passed the same-batch validator and reached the planning stage.
- A verified Codex session received a complete native initialization answer. In its fixed test case, DSH Headless received standard JSON, ran the validator, and reached the planning stage.
- Isolated instances covered takeover after setup in an empty workspace, installation and source registration for three modules, and an upgrade that retained local customizations and installed modules and recovered failed changes against an inventory. Module trials kept business tasks unstarted.

Module and upgrade delivery follows a valid initial request, read-only inspection, an HTML continuation or review result, user review, and authorized implementation. Verify native receipt and standalone whole-document return within their actual coverage. Record coverage for other host combinations, sketch interaction, live module operations, and official download entries as observed.

Check shared resources and applicable parent rules in the actual adopting workspace. Optional acquisition, workspace coordination, and unattended operation require the relevant capabilities and authorization.

This source-available release covers Fieldcase’s own material under [MITNC-1.0 with the Fieldcase No Claude Supplement](LICENSE). Retain all applicable notices and restrictions when copying, modifying or redistributing it. Version 0.1.4.0 and earlier releases retain MIT. Imported projects and third-party materials retain their respective rights and licenses.
