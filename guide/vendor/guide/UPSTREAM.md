# Epic Guide source

Pinned source: `epic-guide-standalone-20261129`

- Original inventory SHA-256: `d7e750eb1907f0bb15661a7a4fd8fb5f476035c17587ac60eb020b12264356fe`
- Original offline HTML SHA-256: `4b051833536e5fc918ec2bd79ce295602e166522264ae0fae76376b3fc8d5599`

This directory retains the inputs required by the offline builder. Fieldcase supplies its own configuration. The local changes accept config JSON on stdin, omit the unrelated reference configuration from the build, set the page title, display field names and context, and reconfirm choices affected by a branch change. Fieldcase supplies its own brand and card illustrations. The review uses the original progress controls for navigation.

For Fieldcase checklists, the local flow supports condition alternatives, explicit empty answers, and dependent inputs that retain drafts while disabled.

Quick Git presets can revisit the identity step from the result without changing presets. Workspace settings and restricted troubleshooting use the existing site continuation mechanism.

Fieldcase uses Sen for Latin text and installed system fonts for Chinese in both builds. The upstream full Noto Sans SC binary is omitted. No remote font requests are needed. Both standalone and embedded builds carry the Fieldcase license and the original design and font notices. The upstream components retain their own terms.
