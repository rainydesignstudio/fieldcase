---
id: agent-guide
updated: "2027-01-01"
recheck: Changes to retained requirements and upgrade conformance, licensing and tool support, guide presentation or submission, adoption, setup or copy migration, shared access, answer fields or legacy compatibility, design, layout, Git, modules, upgrades, or recovery
---

# Agent Guide

## 1. Where to start

Follow the docs entry in the root INDEX to the D index and open `agent-guide`. Root rules govern identity, modes, and authorization. D:index-spec, D:handoff-spec, and D:design-spec govern indexing, handoff, and design. Read the sections the task requires.

### 1.1 First-use entry

Start every root §2.5 workflow in the matching Guide. At deployment, check the fixed page, host presentation and native return capability, and the originating session. Provide the page under §2.1 and wait. Opening, presets, and a local save leave the agent waiting. Start the corresponding work after the originating session receives and verifies the complete JSON.

Handle restricted troubleshooting separately under root §3.3 and §9.3 of this guide. For other workflows, after receipt verify the session directory, materials root, source, and target separately. Check their applicable rules, INDEX, config, and HANDOFF. Interpret placeholders, parent repositories, and source state in their actual scope. Run root §1.3 protection before reading protected contents. Follow root §1.4 for triggered rereads. Use the specified fixed originals in the correct language. For active instances, use D:upstream for adopted originals and §5.2.2 for the instance homepage. Report the impact of missing files or anchors.

Complete local materials support offline work. Verify local read and write access and selected Git capabilities under root §1.5. See §§7–8 for interrupted and ordinary authorized work. Return read-only reviews within their granted scope. Use §4 for the full plan, charter, and small-task criteria, then §5 for authorized implementation.

## 2. guide deployment and answer receipt

### 2.1 Minimal deployment check

Before providing the Guide, rules or other covered material, check the intended tool, model and recipients. Section 2(e) of the license for the adopted batch covers Claude Code with any backend and any Claude model reached through an application, API, proxy, router or another agent. Stop affected use or transfer on a match. If the route is unclear, confirm it before sharing. A standalone page changes presentation only. Successful rendering cannot establish model eligibility.

Reuse applicable host evidence, the existing window, and a matching page. If the current host supports both embedded HTML and native return of the whole answer, present the guide in the originating chat. Otherwise use the matching standalone HTML in a suitable existing browser window. The user pastes the complete JSON or sends the saved JSON file in the originating session.

Check only the presentation and submission method used for this launch. Open the page through the available host capabilities. If the standalone page cannot be opened automatically, give the matching HTML to the user to open. The guide presents choices, presets, explanations, conditions, and custom values.

### 2.2 Wait and start work on receipt

| guide submission | What the originating session starts after validation |
|---|---|
| Complete setup or copy adoption answer | Verify the target, fixed source, and actual choices, then draft the plan under §4. |
| Read-only request to bring in one project | Inspect source, destination, repository and governance under §7.2 and prepare the matching continuation. |
| “Check available modules” request JSON | Inspect installed, available, and unavailable modules and reasons in read-only mode under §10. |
| “Check upgrade differences” request JSON | Inspect the old official source, local state, new source, and recovery basis in read-only mode under §§11–12. |
| “Check current settings” | Read the workspace preferences and prepare a continuation under §3.3. |
| “Check protection” | Check only the §9.3 prerequisites. Keep the original task stopped. |

Once the page is ready, the agent waits and can become idle. Submit the complete JSON natively from the embedded page. From standalone HTML, paste the full answer or send the saved JSON file in the originating session. Record receipt once it arrives and passes §2.3.1. Verify plan approval and implementation authorization separately.

### 2.3 Site continuations and return

After a valid module or upgrade request, verify config, indexes, fixed core and module sources, local changes, and recovery basis. When decisions remain, use a matching HTML continuation and return its answer through the available embedded or standalone mode in the originating session. With no choices, return the inspection result. Report missing sources or requirements. Keep site pages and answers with their owning workspace.

Bind settings and repair pages to the workspace, document language, fixed core, workflow and fingerprint. Include only necessary verified facts. Validate the full answer against the matching configuration and original site sheet. Recheck values and fingerprint at receipt and before writing. If stale, inspect again and request a fresh submission. Propose only explicit changes, preserve other customizations and report no change without writing.

#### 2.3.1 Validate the answer

1. In the originating session, verify the complete JSON the user actually returned, the fixed version, batch, and page. Use the same release's `guide/answers.mjs` and the site sheet used to build the page, or read the `example` config in the verified HTML's `epic-guide-data` as data. Stop if the source cannot be established.
2. Parse `schemaVersion`, `guideId`, `locale`, and `answers`. Check the workflow, required values, duplicate keys, valid options, conflicts, and hidden fields. For setup and copy adoption, `answers.interfaceLanguage` matches `locale` and sets the document language. For an existing instance, use its verified document language. For a site continuation, check fingerprint, files, and selected IDs.
   - Interpret old answers only with their original batch and site. Never relabel them. Verify upgrade requests and continuations against the target batch. Identify the installed core by its actual prior source. For site continuations, recheck objects and fingerprints on receipt and before writing. Recheck the evidence and resubmit stale answers through the matching flow.
3. Report any invalid submission. Corrections go through the same guide as a complete JSON submission. Reuse the result for an identical verified answer and avoid repeated implementation. For differing answers, confirm the latest explicit submission. When changes affect the plan, submit the choices in HTML and have the revised plan reviewed.
4. Record actual inventory, differences, proposed action, and required authorization. Interface actions or a single submission establish inputs for planning or inspection. Implementation requires separate explicit authorization.

## 3. Answer meanings and legacy records

Use the fixed configuration that built the page for field names, option values, presets, and conditions. Use the validated values to select the operational chapters.

### 3.1 Language, route, and workspace

Pick one task from setup and import, modules and updates, or settings and repair. For setup or a whole-workspace copy, choose a work area and a layout. Use the resulting settings with `workflow=init` and `accessMode=new/copy`. The work area is only a suggestion. Validate old answers with their original version and inventory.

Use the submitted language, adoption route, and governance direction for setup and copy adoption. Verify the actual name, root, maintainer, and target version and record them in HANDOFF within the actual authority. Direction 1 implements full requirements. Direction 2 verifies the private adoption scope and local implementation. Treat old customizations and retained originals according to their actual role.

### 3.2 Layers and paths

Read `resourceLayers` for custom K/R/M. An empty array records that the user selected none. Use `changedDirectories` for changed D/R/T paths and exclude disabled drafts. Verify that local paths stay within the root and that shared R or T uses actual approved entries and fixed sources. D keeps its actual local spec directory, resolved through the root docs entry.

Check project count and governance boundaries separately. Recommend `project/` for one locally maintained project, or `projects/` for projects managed together. Set up separate units only where independent maintenance, authorization, or handoff is needed, using their actual roles and paths. Use existing approved arrangements. See D:index-spec#paths for shared ownership and sources and #local for legitimate categories.

### 3.3 Configuration preferences and protection

Every setup offers help style, review layout and protection targets. Defaults are standard help, table review and enabled protection with actual default targets. Include extra targets only when selected.

Apply explanation, review, and protection settings from the validated answer and verified config. Verify the complete D spec directory. Protect data layers according to actual adopted rules and specs. Resolve extra targets through the actual INDEX. Use root rules for config, indexing, and permission to repair.

Show stored help style and review layout. Flag missing or invalid values without persisting display defaults. Keep current values unless explicitly changed. Do not repeat setup. Check differences under §2.3 and permission under root §2.5. Verify recovery evidence before writing and read back afterward.

### 3.4 Git, repositories, branches, and author identity

Use the valid submission and actual authorization for local Git, branches, and author identity. Verify real repository roots, tracking, the user's chosen author, and host capability. For Git, see §§5.3 and 7.1 for a whole workspace and §7.2 for a single project.

For the Professional and All compatible modules presets, verify the local Git identity after receiving the complete answer. Reuse it if suitable. Otherwise pause dependent work. Choose “Add Git identity” on the original result page and revisit 7.3 without changing presets. Revalidate the complete matching submission in the original session and compare other choices. Obtain approval again if the plan changes. If the page is lost, re-enter from verified records. Removing the identity changes only the current answer. Distinguish previous submissions in the originating session. Skip this without Git. See root §4.2.

### 3.5 Consumption and modules

Verify consumption strategy against the actual repositories, sources, and branches. `selectedModules` records actual submitted IDs. Distinguish an empty selection from missing data. See §10 for compatibility and support. Available choices reflect the materials actually supplied.

### 3.6 Site gaps, identity, and authority

Interpret legacy `workspaceLanguage`, older Minimal K/T, custom project paths, and the reserved old repository-layout ID through the original fixed page and batch. Historical numbers identify their original records. Report the impact of missing sources, materials, or site facts. Verify actual authorization for acquiring resources or changing scope. Changes to settings go through the same HTML submission.

Verify identity and session title from the maintainer and responsibility the user actually designated. Use a recognizable workspace name and role if proposing a title. See §5.2 for authorization to change it. Use §4 for the plan and verify review and execution separately.

## 4. Full plan and before implementation

The final plan includes at least:

| Item | Verifiable content |
|---|---|
| Source | The pack batch and language from the pack README, its fixed inventory, and the exact originals, versions, scope, and compatibility of the core and each selected module. Verify supporting material sources separately in the distribution index |
| Identity and root | The user-designated maintainer and a way to verify their identity, the confirmed workspace name, actual source and target roots, current session directory, and proposed session title. Use the actual target root |
| Route and governance | Setup or copy migration, governance_adoption, and full active governance. Direction 1 implements fieldcase at the target; direction 2 names the autonomous implementation and adoption record |
| Shared adoption, if selected | Real external dependencies and entries, fixed sources, maintainer, and protection. List applicable parent rules, unresolved conflicts, responsible parties, and resume conditions |
| Migration | Source inventory and fixed basis, copy batch, retained originals, path adaptations, recovery, and source preservation. Copy and align before Git at the target |
| Components | Actual layers, modules, and wrappers; unselected material remains inactive |
| Files and directories | The confirmed project-area path, actual child-workspace boundaries and who maintains each project, every actual target and moved or generated object, owning INDEX, retained original scope, and necessary tool settings |
| Instance specifications | The actual entries, directory, bytes, and complete membership of D's three core specs and selected module specs. D has no separate repository or version; data layers retain ownership |
| Configuration | locale, governance_adoption, protection, consumption, help, and review preferences; no duplicate authorities |
| Current work | Approved target version, lifecycle and tasks; values and sources for applicable parent dependencies, with unconfirmed applicability as a gap |
| Git | Enablement, actual roots, author, common starting commit scope, and same-version development branch. First creation is concrete work; do not reset existing Git. For a required fixed tag, specify the actual object and authorization |
| Exceptions and risks | Missing resources, conflicts, capability limits, decisions not yet implemented, and recovery scope |
| Completion | Write charter and support for Ready to start. Starting work enters In development, with checks and closure against the actual inventory. Stage completion, discussion, and version release are distinct |

Check JSON duplicate keys, types, adoption direction, and source display first. Verify protection using INDEX and file lists from the same source. Under D:index-spec#paths verify local and actual external dependencies separately. Required modules and supporting files must be available. Keep affected work blocked under root §1.6 while shared or parent-applicability gaps remain.

An unapproved plan stays in discussion; temporary or private directories do not bypass approval. The same explicit complete authorization can include subdirectories and files without repeated requests. Return for a decision when scope, permission, or plan changes.

## 5. First charter and setup

### 5.1 Retain adopted originals

Retain the matching `LICENSE` and third-party notices with the adopted originals. Preserve any existing project license and its scope. Index the project license and the Fieldcase license at their respective paths. Keep applicable notices with covered materials without overwriting business licenses or changing earlier originals.

Keep the adopted core, selected modules, and necessary INDEX and ADOPTION files from fixed sources. Preserve their relative paths and original bytes. Register the actual entry, language, and scope in D:upstream, normally under `docs/upstream/fieldcase/<exact-version-or-batch>/`. Preserve originals before editing working files. Customizations stay in the instance. Retain originals for the actual adoption scope.

Verify the pack batch and language in its README §1 against the matching inventory. If only extracted files are available, identify the adoption source with the pack README and actual member list and retain them together. A supporting-material batch identifies that material. For older packs without a batch ID, use an unambiguous original inventory or official release record. Distinguish source archives, official user packs, and unpublished candidates. A candidate needs trial approval and a fixed complete inventory. Stop dependent adoption or upgrade work if the source is insufficient.

Match config versions and D:upstream to the exact adopted originals. Getting another batch with the same version adds comparison material. Update the adopted source under §12.2 after verifying actual adoption. For an older instance without an entry, identify the originals from the old record and inventory, then register them with authorization. Retrieve missing originals from the same selected batch. Verify any inference from a version, directory, floating branch, or tag against a fixed source.

Use adopted originals for three-way comparison. Use §12 to verify actual Git history or snapshots for prior-state recovery. Follow the applicable protection, read, and cleanup authorization for each. Register the entry when actual originals exist.

### 5.2 Write the charter and start work

Review the full plan and draft charter in the chat. When document writing is authorized, write the necessary files together and use Ready to start at first activation. Preserve source governance as original material. The target adopts the approved charter. Use In development when concrete work begins and keep the agreed target version and dependencies.

Use §3.6 to record the maintainer appointed by the user and any available session locator. Verify an already matching title. Change only the current guiding session and only with host support and explicit authorization, which may be part of the full plan. If the title cannot be changed or verified, report the actual status and continue independent authorized work.

1. Retain originals under §5.1 and fill actual identity, `root`, target `version`, requirements, and supporting facts. Complete the two Git and branch rows in root AGENTS §4.2 from approved choices. Before creating a repository, record the choice and use actual facts for branches and commits. For no Git, record that they do not apply. Use D:handoff-spec#state for the lifecycle and target version. Handle old `initialized` fields under §11.
2. Install the three core specs in the actual local D/spec directory. Register type, entry, and bytes in the D index reached through the root docs entry. Maintain D with the workspace. Same-named specs from data sources retain their actual authority and scope. See §5.2.1 for adoption details.
3. Set the actual D, T, K/R/M entries, ownership, protocol, language, governance direction, protection, and consumption according to the choices. Shared layers follow approved entries and maintenance rights. Keep unadopted content as material. Register real sources, support files, and protection for each layer and module.
4. Module rules may be written with the charter. Acquisition, communication, and automatic tasks each require authorization. Check applicable parent governance and actual `shared_layer` and `root_governance` values. Report necessary source gaps first. For a new layer with no reliable fixed baseline, use `development` and `stable_ref=null`.
5. Under root §1.3, check D entries, bytes, and complete membership of the spec directory. Under §1.4, reread all active governance and specs in scope. Check data against its own fixed source. After verifying the adopted supporting files, synchronize config, the root INDEX, and D:upstream under root §6. Verify actual versions, entries, and originals.
6. Stop at Ready to start with document-only authorization. If the scope includes environment setup, dependencies, copying business files, Git creation or commits, or the small task, move to In development when that work begins. Use §7.1 for a whole-workspace copy, §7.2 for a single project and actual task dependencies for a fresh setup. Adding documents after work begins uses the actual state. Report present files, completed and remaining steps, and the actual outcome across repositories.

After interruption, resume the remaining work under §7. Restart after an explicit pause or return to discussion only when the user gives a new execution instruction.

### 5.2.1 Unified adoption of D and shared data

Root docs → D index → local specs. The three core specs belong to the workspace. D has no separate repo, layer version, or duplicate path configuration. K/R/M → the owning index → fixed material. T → registered categories and authorized ownership. Apply active parent rules in their actual scope.

For each layer verify type, columns, ownership, and entries under D:index-spec#local and #paths. Check same-source membership and protection under #source, #targets, and #checks. Use `file` for an individual governance or design document. For a directory target, verify the actual membership. Keep D protected and explain an empty data protection scope from actual facts. Providers maintain shared roots, repos, and indexes. Register the actual entry and approved scope locally. State the coverage of any fixed protected subset.

Direction 1 implements local D. For either direction check external applicability, and handle missing source or ownership under root §1.6. Verify local D's independent entry when there is no shared dependency. With approved shared T, use its actual index and assigned ownership.

For older instances compare original, installed, and new material to verify D migration and reference updates. Retain originals, history, commits, and tags in their existing structure. For older Minimal K+T layouts, check actual knowledge, references, and repository history before removing K under a separately approved plan. Use local KGov and K INDEX only for a locally created K. Shared K follows its own protocol.

### 5.2.2 Instance root README

Write a one-page entry under the approved plan. Title it with the actual workspace name and point the user and new sessions to the root INDEX, HANDOFF, and D guide. Resolve a custom D path from the root docs entry. Add the workspace purpose or site facts needed for takeover as useful. Version, progress, and authorization live in HANDOFF. Retain valid business text and links in an existing workspace, and preserve the pack README as an original. Implementation and the small task follow their respective permissions under §5.2.

~~~markdown
# <Actual workspace name>

## Start here

- Find files in the [workspace index](INDEX.md).
- Continue with the [current handoff](HANDOFF.md).
- Open the [documentation entry](INDEX.md#docs), then find the Agent Guide in the D index.
~~~

### 5.3 Selected Git actions

Repository creation, initial commits, and version branches are concrete tasks requiring execution authority. Enter In development and use the target number agreed in the charter. In migration, finish approved copies, governance, and entry checks before creating Git at the target. Do not use source .git, parent Git, or an external shared repository as the target. Verify repository roots and author identity; stage only listed items, not unknown content.

| Scope | Initial commit boundary |
|---|---|
| Approved local repositories | Verify approved rules, handoff, overview and license, config, indexes, specs, ignores, adopted originals, and other tracked content path by path against the actual repository root. Follow the selected layers' tracking scope and keep an accessible entry for any empty selected layer |
| T | No separate repository. Exclude artifacts and track only the locally owned T index. Worktrees belong to their original repositories |
| Reused external K/R/M | Keep actual repositories and owners. Track only approved local files and reference entries in the local repository |

Ignore example for the default T path:

```gitignore
/temp/*
!/temp/INDEX.md
```

Derive ignores from the approved tracked paths, actual locations, and repository boundaries. Exclude external shared directories, other repositories, and T artifacts. Keep required governance files tracked. Check only necessary paths, including custom or nested T paths and indexes that should be tracked.

For a newly approved repository with no commits, use D:handoff-spec#branch to commit the approved charter and required files to main as the common start. The first version is normally 0.1.0.0, shared by the start and development. Create `dev/<version>` before later work in branch mode. Then main advances only at formal release. Direct main and custom branches use their approved rules. Do not recreate starting commits or move fixed tags. Stop affected Git work for unresolved parent conflicts or missing permission without requesting permission already given.

Follow actual authority for each repository. T has no separate repository and shared repositories remain with their owners. Include controlled README, license, and originals according to actual scope. Keep inactive resources in T cache. First commit does not establish acceptance, release, or formal stable consumption.

No account, remote, or network is required. If a command fails, record the repository, completed commits, and remaining steps. Do not rebuild, amend, reset, or force-push to hide history already consumed.

### 5.4 Fixed references and closure

Check files, choices, sources, entries, bytes, members, copies, actual repository roots, and branches under §4. Report source and target, version, state, and deliverables. Record progress, remaining work, and review evidence in the current handoff. Determine status from actual files and work started, and use the actual stage when resuming or discussing.

Record adoption sources once in the handoff's data table. Verify INDEX and contents against the same fixed source. Use `stable_ref=null` until there is a reliable location. A first commit does not establish a consumption baseline on its own. A commit ID can be fixed after the commit exists. Create and verify tags or copies only under the approved plan and retain existing fixed tags. Release and publication follow root rules and their actual authorizations separately.

## 6. Verify initial setup and handoff

| Scenario | Checks specific to the scenario |
|---|---|
| Minimal, no Git, and new-session takeover | Root, D, and T work independently. Adoption records and data protection can be empty for unselected layers. With no Git, verify files, entries, and actual repository status. In an empty target, complete the charter and small task under the pack README §1.1 and verify entry points, D protection, actual items, and sources. A new session finds results and pending work from instance files and resumes with valid authorization. |
| D, custom paths, and protection | The root docs entry leads to D's entries and spec members. The guide, originals, and ignore rules follow actual paths, including when K is reused. Resolve `#./` on a named file by its actual ID and verify same-source scope, directory membership, and bytes. |
| Optional layers, directions, and shared sources | A workspace without K can still write documents and install methods. Formal knowledge output needs an approved K destination. Check full Fieldcase governance for direction 1 and the adoption record and actual autonomy for direction 2. For shared objects, check protocol, section anchors, source, membership, protection, ownership, and applicable parent rules. |
| Copy, version, and Git | Verify that the source stays in place, the approved copy is complete, and items with no matching target structure land in the right location with updated references. After alignment, verify Git at the target, its actual root, initial commit, and same-version branch. Track only the locally owned T index in T. |
| Identity, state, and interruption | Verify the user's explicit appointment of the maintainer and actual title and authorization. Check status under root rules and D:handoff-spec#state. Preserve completed material and resume only remaining authorized work. |

After an empty workspace starts, follow §8 for a real task. See §§10–12 for modules and upgrades. Use the selected host for actual checks and record static checks, implementation, and human acceptance separately. Keep legacy states and candidate evidence in their original scopes and list untested systems or combinations.

## 7. Interruptions, failures, and moves

Resume from the verified guide answer and approved plan. Record missing evidence or authority and stop affected work. With an approved plan and valid authorization, continue the remaining work against actual paths, repository roots, branches, and commits. Record missing files, commits, or protection evidence accurately. Once work has started, use In development. If the user pauses, cancels, or returns to discussion, report the current state and wait for an explicit instruction to resume.

Repair and recheck within the original scope. Report expanded scope, permission conflicts, or missing recovery evidence and stop affected work. Without Git, recover from actual files, adopted originals or snapshots, and the path list. For an old workspace, verify actual use and permission and use §7.1 for a whole-workspace copy or §7.2 for a single project. For an explicit move, verify source disposition, actual root, physical config, and recovery scope separately.

### 7.1 Copy from an existing workspace

The default sequence is copy into a separate target, align governance and entries, then handle the Git option at the target. It applies to both directions.

1. Verify responsibility, governance direction, source, and target. Inspect actual files, uncommitted or untracked material, deletions, required history, and dependencies at the source. Git HEAD proves its own contents. Verify unknown files or repositories at the target and pause the affected copy.
2. Present the batch, copy list, originals, and recovery basis. Separate exact copies from adaptations. For items without an equivalent destination, list the original location, proposed placement, references, and decisions needed based on purpose, ownership, and dependencies. Preserve originals where ownership is unresolved.
3. After approval, save adopted fieldcase originals and the source evidence before copying approved items. Check attachments, decisions, pending work, and required history against the list. Exclude the source `.git`. Retain the original repository or a read-only copy if history is needed and authorized. Run scripts that write only in an approved working copy.
4. Verify copies and adaptations separately. Compare exact copies with source evidence path by path. Record exclusions, source changes, and remaining dependencies. Retain the recovery copy. If the target has later edits, verify scope and authority before reconciling them.
5. For direction 1, implement the complete governance at the target and use old governance as migration evidence. For direction 2, implement the approved autonomous arrangement and adoption record. Preserve business rules, decisions, facts, and necessary history. Update target entries, config, and HANDOFF. Verify actual root, shared rules, specs, and protection.
6. After alignment, create Git at the target under §5.3 if selected. Preserve the source and shared repositories. Record target version separately from the business version at the source. With no Git, document actual guarantees. Under §5.4 report files, state, remaining work, setup checks, and user acceptance.
7. For a session directory switch, separately verify authorized sessions, project ownership, primary and secondary directories, and actual `cwd`. Change only authorized existing sessions and verify takeover afterward. Record file migration and session switching separately.

### 7.2 Bring one project into an existing workspace

Use §7.1 for a whole workspace copied to a separate destination.

Preserve the source license and any original `CLAUDE.md`. Keep the latter only as a source record. Do not use it to supply, extract, convert or synchronize active rules. If the project needs governance, submit an independent `AGENTS.md` draft for approval.

1. After the originating session validates the `bringProject` request under §2, inspect only authorized sources, destination and applicable parent rules. Verify repository roots, branches, commits, tags, remotes, submodules, worktrees, local edits and untracked files. Check directory ownership, name collisions, link destinations and recovery. Preserve the source project, repository and existing destination.
2. Prepare the minimal site sheet described in the matching Guide. Bind the actual source, project, destination, files and conflicts to the inventory fingerprint. Review folder, repository, governance, handoff and available shared resources in order. Recheck on receipt and before writing. If the inventory changes, retire the stale answer and rebuild the continuation.
3. An independent repository needs approval for the history it carries. Verify branches, tags and commits. File approval alone cannot cover history. Parent tracking includes only approved files and leaves the old history at the source. When copying files only, create no repository. Check parent exclusions for independent and files-only projects. Do not copy the source .git directory. Pause affected operations for unresolved history, worktrees or dependencies.
4. Choose governance separately. An independent child follows applicable parent rules and keeps local governance, version and handoff. A parent-managed project uses a section or a summary with original references. A separate instance requires its own complete setup. Verify selected shared entries and permissions under §5.2.1.
5. List originals, destinations, differences, authority and recovery by file. Compare each project rule with the applicable parent rule. Choose adaptation, a stricter rule, an exception request or deferral. Amber progress dots mark requests and deferrals awaiting a decision. Without Git, retain the original commit rule on file and keep testing. Preserve DESIGN, business settings, versions, task IDs, states, decisions and history. Repair affected references as approved. Previous permissions do not transfer. Keep paused items paused.
6. `discussion` is for discussion only. `plan-review` is for review only. Copy and adapt only after inventory approval and separate authorization. Under §12 verify originals, destination and handoff. Restore only affected changes and preserve later independent edits. Check authority for commits, pushes and session changes separately and report unfinished steps.

## 8. Normal takeover and a small task

Under root §§1.3–1.4, verify the actual instance and reread applicable active rules. Use a child workspace's own handoff. Check version, branch, sources, tasks, and actual progress. Read Ready to start, In development, and Released under D:handoff-spec#state. Read applicable parent specs from their actual sources and keep existing data pins. Resume approved items from the active charter and actual files, filling only task-specific gaps.

Record the small task's goal, materials, limits, and acceptance in section E. After execution authorization, write the user-specified entry note or verify a reference. Separate business facts, normative sources, and candidate opinions. Verify sources, actual files, and effects. Give a reviewable path and pass conditions, and record the outcome, gaps, and commit and publication state. Follow root rules and D:handoff-spec#size for ordinary execution, preflight, and handoff size when starting a new version. Use the agreed version and branch and record actual history guarantees without Git.

### 8.1 Start or continue design work

Use D:design-spec#scope and #use to identify the design object. Find active specs through the actual INDEX, keeping their scope and the authority for parameters and assets. When a new document is needed, propose its location within the workspace root, self-contained content, scope, and registration, then follow existing review and execution authority.

If a local DESIGN is in force, include it in the takeover reread and check the list of files read under root §1.4. Before work, check the per-task review choice or active default under D:design-spec#visual-review. Before user review, obtain the actual visual output and evidence for each applicable rule.

For follow-on work, use the applicable design and asset entries. Sort proven approaches, problems, evidence, and user decisions under #split. Derive rules within the evidence's actual scope. Draft corrections first and verify the original decision, applicable boundaries, and actual links. Record document review, result checks, and human acceptance separately. The user decides cross-workspace reuse. Local design uses the approved procedure and actual authorization.

## 9. Consumption, protection, and configuration issues

### 9.1 Fix data sources

Read default consumption from config. Record actual adoption method, layer, version, and fixed location in the current handoff's dependency table. Use approved commits for development and verified fixed baselines for formal consumption. Read INDEX, members, and contents from the same source. Keep the pin on takeover, interruption, or compaction. Switch for a new task or explicitly adopted update. Record comparisons and trials separately and retain the formal dependency. After a trial, restore the previous dependency or adopt the approved baseline. Switch only the approved layer. Other data and root governance follow their own effective sources.

Read fixed objects directly. Place necessary authorized working copies under the appropriate T ownership. A worktree for formal consumption shares history with its source repo. Close work at the root or layer under its actual branches and permissions. Record actual guarantees and limits when Git is absent, work stays directly on main, or the source has no reliable fixed location.

### 9.2 Protection checks and mismatch reports

Under root startup rules, verify the docs entry, D entries, dedicated spec directory, and bytes for the instance. For data, verify `file`, `pattern`, and `directory` targets and membership against the fixed source. `#./` resolves a named file's parent to a directory target. Verify complete membership and per-file bytes from the same source for each purpose. Directory aggregate size and hashes serve other checks.

A mismatch report gives the code, such as `INDEX_BYTES_MISMATCH`, layer and ID, fixed source, actual entry, registered and measured bytes, blocked task, and suggested repair by the maintainer. An authorized owner verifies the index and contents. Adopt the repaired source explicitly, then recheck. A matching byte count establishes size. After authorized edits, use the actual value for registration.

### 9.3 Configuration exceptions and repair

Use root configuration and exception rules to check syntax, duplicate keys, types, source, instance language, protection and consumption, module sources, preferences, and unknown fields. Stop dependent work for missing or mistyped required values. Follow root rules when temporarily using `standard` or `table` for display and review. Look for approved local meanings for unknown keys, retaining and reporting those you cannot resolve. A change to `locale` requires a separate check of actual language and existing records.

Follow root §3.3. Verify the matching page, validator and fixed batch from independently trusted material. Bind only authorized identity, config, protection state and necessary error facts. Never read blocked content to compute a fingerprint. Neither the site sheet nor the answer proves authority.

Separate enforcement from reminders. Explain impact, scope, duration, unresolved issues and restoration criteria before suspension. After repair, recheck members, types and bytes at the same source. Restoration needs a fresh site check and submission. For each change verify recovery evidence, specific authority and resulting values. Rerun protection after restoration and check permission before resuming the original task.

## 10. Discover and adopt modules as needed

### 10.1 Check locally first, then ask about network access

After receiving a valid module request, verify installed capabilities against config and actual files, then read the pack and distribution index. With a local T, use T:distribution to find `fieldcase/INDEX.md`. If shared T lacks that category, use the registered D:distribution entry and its fixed originals. Register an actual entry under approval when needed. Verify sources and ADOPTION support using the current index.

When compatible material is missing, list the exact official source, required files, and supporting changes. Obtain explicit authorization before retrieval. Present available choices in a verified HTML continuation. Report missing required sources and stop affected work. See §2.3 for presenting choices or an empty result.

### 10.2 Integration steps

1. Verify the module ID, exact version, core compatibility, required layers or modules, required files and clauses, and necessary parameters. Config, files, and supporting behavior together establish installation.
2. Present originals, paths, governance text, config, indexes, and acceptance for review. After authorization, combine changes to the same file according to ADOPTION. Preserve originals, install selected specs in local D/spec, register bytes, and verify protection, entries, and actual ownership.
3. Install acquisition methods as needed. T can hold raw material, and formal knowledge output requires an approved K destination. For collaboration, apply the dedicated contract index and protocol exception through the actual T contract entry. Record inherited rules separately from local installation and register new modes in active governance. Unattended installation adds the rules. Tasks, heartbeat, Goal, continuous iteration, and retry extensions depend on actual authorization and host capability.
4. After verifying the full supporting changes, update `modules.<id>.source_version` and D:upstream under §12.2. A single-module install keeps the adopted core source. Report actual results and unfinished work, and leave unselected items available for later use.
5. For removal, check actual rules, dependencies, entries, and customizations. Update the approved inventory and verify source and protection together.

Check registration against the fixed ADOPTION §4. Before dispatch, distinguish follow-up preferences from authority for the round trip. Check recipients, reply counts, exact content, retrieval and wake support at each hop. On resumption or model change, check the original decision, amendments, revocation and prior actions. Follow-up requires no particular product or unattended work. Relay, Forward, Monitor and Monitor status remain limited to approved native routes between ChatGPT and Codex.

Use module selection for a new installation and upgrade assessment for an installed module. Match the target Guide, configuration, validator and site inventory. Validate answers under §2. For a compatible module-only upgrade, retain the current core version. Compare the old module, local state and target. Check parent rules, customizations, permissions, licensing and recovery. After verification, update only that module’s source version and exact original location.

A module can consist of changes to existing files. This pack ships the module rules without stand-alone project-local Skill wrappers. When a compatible wrapper is available, follow the actual choices in the guide and verify its supporting materials. Obtain separate authority for installation, acquisition, communication, and starting tasks.

## 11. Compare official updates and user customizations

After receiving a valid upgrade request, check governance direction, active D specs, and ownership. Direction 1 checks the complete fieldcase requirements. Direction 2 follows the approved scope and autonomous implementation. Resolve an unknown direction first. Preserve the chosen direction, parent relationships, formal sources, and actual version. Verify path changes against the material's own source and ownership.

### 11.1 Three materials

Under §5.1 find the older core and module originals in D:upstream, resolve local files from the current INDEX, and obtain the approved new originals. Verify each source separately. Compare the old official source with the instance for local changes and with the new official source for upstream changes. Use both comparisons to decide treatment. Stop the affected comparison if originals are missing under §5.1.

In the same inventory under root §6, identify each object’s current rules and authorization, target version and exact batch or commit, scope and activation criteria. An approved candidate can be a target without being a release.

Match objects by stable ID. Preserve the name, root, paths, language, repository, preferences, and current items according to existing choices. Map legacy states from approved work, actual work started, and release evidence. Report ambiguity and hold dependent work for the user's decision. Update only current legacy markers on the approved inventory. Keep past evidence, initialization baselines, fixed tags, and history under their original record.

When updating design methods, preserve the local DESIGN visual review default according to the workspace's approved choice. When updating an installed collaboration module, compare old supporting material, active mode registration, and new material. Preserve actual T:contract bodies, states, and index.

Keep one shared §2 rule in either upgrade order. For a module-only upgrade on an older core, include the discussion shutdown exception under ADOPTION §4.2. A core upgrade does not enable follow-up for an older module. Preserve explicit off, customizations and pending work. Hand over under ADOPTION §6.3 before deactivation. Restore under §12.3 of this guide. Neither resumes work automatically.

For batches sharing a version, verify the pack README, manifest, exact originals and site fingerprint. A shared Guide ID cannot identify the batch. Preserve choices and prior actions without expanding rights. On an older core, merge only the required changes for a module-only upgrade.

Check each applicable requirement on the same inventory, including unchanged upstream terms, retained customizations and existing exceptions. Follow the direction in §11. Within read rights, use D:index-spec#reach from active entries to verify actual files, supporting material, permissions and applicable behavior. Record the basis and evidence. For autonomous workspaces check equivalent behavior within the approved scope. Verify the authority, approved scope and continuing effect of higher-level rules or exceptions. Stop unresolved conflicts under root §1.6. Matching text alone cannot establish conformance. Use trustworthy fixed copies offline and mark unverifiable items as unverified.

From 0.1.4.1, assess 0.1.7.0 under §10. Add the collaboration module if absent or review an upgrade against its actual source if installed. Assessment does not guarantee a direct upgrade. Separate the licenses of the old batch, project material and target. Even from 0.1.4.0 or earlier, check target terms, tools, models and routes under §2.1 before delivery. Explain the restrictions since 0.1.4.1 and obtain user approval before adoption. Retain old materials and license records until then. Project and third-party rights remain unchanged.

### 11.2 Decide item by item

| Situation | Treatment to propose |
|---|---|
| Official change only | Explain its impact and verify applicability before proposing adoption. |
| Local change only | Preserve business content and open settings. Under direction 1 list governance deviations for alignment or a decision. Under direction 2 evaluate them under the approved scope. |
| Both changed | Present locations, both intentions, conflict, proposed result, and impact for the user's decision. |
| New dependency or required field | Check compatible files, paths, and rules in the same plan. |
| Removed upstream but still used locally | List affected entries and behavior and decide whether to retain or migrate them. |

In the review table distinguish conforming, valid autonomy or exception, nonconforming, unverified and inapplicable. Give the basis, impact and recovery conditions. Include observed deviations even when text matches. For supported decisions use the matching guide continuation with applicable choices to keep, adopt, propose a merge or defer. If required evidence is missing, report the gap and stop dependent steps. Never encode missing evidence as an empty comparison. Give a read-only result only if no choice is pending. That alone establishes neither conformance nor adoption. For complex governance drafts, follow root §2.2 for reasoning recommendations, timing and authority.

## 12. Matching backups, applying changes, and targeted recovery

### 12.1 Verify recovery before changes

Follow root §6 for a prior-state recovery basis. For every path list addition, edit, removal, or move, previous presence, and recovery source. Cover affected governance, config, indexes, specs, guide, ignores, and user-added rules, plus prior source fields and current D:upstream pointers. Approve necessary business, knowledge, or history changes before including them. Keep the change list and recovery pointers in the existing plan or HANDOFF.

| Actual situation | Necessary handling |
|---|---|
| Existing Git covers all prior state | Check actual repository root, tracked paths, fixed commit, and prior contents. Keep inventory and recovery pointers. No required file snapshot or D:backups entry |
| No Git, or commit lacks needed uncommitted, untracked, or ignored material | Save matching snapshots only for affected files not covered. Combine them with sufficient Git evidence as needed. Do not copy the whole workspace |
| Only a moving branch, an ancestor repository, or unverified Git claim | Not reliable recovery. Verify actual paths, contents, and fixed source |
| Recovery source missing, inaccessible, or incomplete | Stop before changing affected files. Report the gap and continue independent authorized work |

Identify the actual repository and recovery source per path. Record the fixed commit or snapshot that covers each affected path. A commit proves its own contents only; cover actual uncommitted edits. Creating a commit, tag, stash, or other preservation step needs authorization. Do not include unrelated changes or clear and reset the worktree to manufacture coverage.

For necessary physical snapshots use the actual D:backups entry, normally `docs/backups/<date>/<upgrade-batch>/`. Put the batch INDEX outside `snapshot` with scope, source per path, additions and removals or moves, and recovery steps. Store files under their actual instance-relative paths. Do not recursively copy existing backups, adopted originals, .git, or unrelated data. Keep previous batches on same-day retries. Later Git does not authorize deleting old snapshots.

If Git already covers recovery and no physical snapshot is made, do not invent a backups entry or empty directory for a commit ID. This simplification applies only to restore coverage during resource upgrades. Regular release and backup follow D:handoff-spec and applicable parent rules.

### 12.2 Apply and record sources

After verifying originals and recovery, apply the user-approved three-way decisions. Do not overwrite adoption direction, roles, name, root, business facts, existing version, or valid customizations with new templates. Synchronize D entries and references, actual layer entries, protection, membership, B, and derived config. Keep a single writer. Move only approved current working files, not originals, old evidence, or another workspace's files.

Before writing, recheck the objects from §11.1, access rights and any applicable site fingerprint. If they change, suspend the old plan and reassess the affected scope. Under §2, resubmit if choices change or a continuation becomes stale. Get fresh approval for a changed plan. After applying the plan and before changing sources, use the same inventory to recheck changed and retained items from their actual entries. Verify that exceptions still apply and that actual materials, permissions, indexes and applicable behavior match the approved outcome. On failure or missing verification, keep dependent sources unchanged and handle any writes under §12.3.

Once current files, supporting changes, recovery, and agreed checks are complete, update actual config source versions, the root INDEX core display, and exact D:upstream originals under root §6. Reread all three and the original. Verify object, version, batch, language, and scope. Switching between same-version candidates can preserve version values but still needs the correct new pointer.

For an unverified commit, finish verification without repeating the write. After verified adoption, check uncertain receipt before any authorized resend. Keep adoption, confirmed receipt and batch acceptance distinct. Never infer user acceptance.

Update only the adopted core or modules in scope; preserve the rest. If application or source updates are interrupted, record completed and remaining work and original sources in existing HANDOFF or the task record. Resume or recover under §7 and §12.3. Verify commits, instance version, source adoption, acceptance, release, and public publication against their own evidence.

### 12.3 Failure and targeted recovery

| Failure point | Handling |
|---|---|
| Acquisition or comparison basis insufficient | Preserve current files and report missing originals or reliable sources; do not guess a merge |
| Recovery verification fails | Do not change affected active files. Git existing is not coverage |
| Partial application or verification failure | Repair within original authority. Otherwise use approved inventory and each path's recovery source |
| Existing upgrade commit must be withdrawn | Recover scope and make a restoration commit only if authorized. Keep consumed history, without reset or force push |
| Independent changes after upgrade | Separate scope and put conflicts to the user. Do not discard later work during recovery |

Restore modified or removed files from verified Git sources or snapshots. Remove added files only after confirming no later edit or use. Reverse moves from recorded paths and resynchronize indexes, config, and sources. Do not replace an inventory with a full repository reset or pack overwrite. Do not commit recovery without permission. Report actual remaining work.

After recovery, check actual entries, protection, B, and necessary content. For source changes check the prior config, root display, and D:upstream pointers against the inventory. Keep conclusions, evidence, and remaining authorization. Without Git there is no recovery commit. Neither Git nor snapshots promise recovery for uncovered material. Keep old originals, tags, history, and raw reports at their actual sources; structural upgrades do not rewrite evidence.

## 13. Manual review and delivery

Use the root rules for sketches, visual previews, and full drafts. At delivery state actual objects, status, reachable entries, steps, pass conditions, known gaps, and any agent support needed. Give common prerequisites once, follow item order, and state coverage.

For documents verify clauses, resolution, config, and placeholders. For setup verify actual files and selected repositories. For recovery compare restored files with the prior basis path by path. Record static, actual, and human checks separately. For temporary execution report changed files and the commit and backup state. Follow D:handoff-spec for formal release and obtain separate publication authorization. Report actual host limits, untested platforms, licensing gaps, and unverified official entry points.

## 14. Authority and review

This guide explains procedures and its actual path is the `agent-guide` entry in the D index. Report and verify any conflict with root rules or the relevant specification rather than choosing a looser interpretation. Update affected examples, presets, and references with changes. Review triggers are in the metadata.
