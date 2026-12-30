---
description: "Deliver a whole backlog with subagents, up to the merge"
argument-hint: "[#issues | slugs | vertical:<name> | file]"
disable-model-invocation: true
---

Call the Skill tool with skill `rws:rws` and the args below, then follow the workflow it points to. Do not search the disk for the skill.

orchestrate $ARGUMENTS
