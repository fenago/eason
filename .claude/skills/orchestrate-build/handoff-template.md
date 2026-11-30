# Handoff template

Copy this into every delegation prompt. Fill every field; write "n/a" rather than deleting one.

```
HANDOFF → <agent-name>
Task: <one sentence, imperative>
Why: <owner request or finding ID it addresses>
Routes/pages affected: </, /gemach, ...>
Files you own for this task: <paths>
Files you may read but NOT edit: <paths>
Inputs: <design file(s) e.g. design/pages/Donate.dc.html, ADR-00X, content file, prior report finding>
Constraints: Phase 1 static only; no Supabase; no invented facts (TODO(verify)); follow ARCHITECTURE.md
Done when: <task-specific acceptance criteria + relevant DoD section>
Return: files changed · checks run + result · open TODO(verify) · compliance flags · suggested next agent
```

# Result template (what every agent returns)

```
RESULT ← <agent-name>
Status: done | blocked (<why>) | needs-decision (<question for owner/architect>)
Files changed: <paths>
Checks run: <command → pass/fail summary>
Open TODO(verify): <list with file:line>
Compliance / risk flags: <list or none>
Next: <agent + what they should do>
```
