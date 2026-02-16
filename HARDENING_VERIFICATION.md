# Placement Readiness Platform – Hardening Verification

## Schema Consistency

All saved history entries now follow this canonical schema:

```json
{
  "id": "string (timestamp)",
  "createdAt": "ISO string",
  "company": "string | \"\"",
  "role": "string | \"\"",
  "jdText": "string",
  "extractedSkills": {
    "coreCS": "string[]",
    "languages": "string[]",
    "web": "string[]",
    "data": "string[]",
    "cloud": "string[]",
    "testing": "string[]",
    "other": "string[]"
  },
  "roundMapping": [{ "roundTitle": "string", "focusAreas": "string[]", "whyItMatters": "string" }],
  "checklist": [{ "roundTitle": "string", "items": "string[]" }],
  "plan7Days": [{ "day": "number", "focus": "string", "tasks": "string[]" }],
  "questions": "string[]",
  "baseScore": "number",
  "skillConfidenceMap": { "[skill]": "know" | "practice" },
  "finalScore": "number",
  "updatedAt": "string"
}
```

- Implemented in `src/utils/validation.js` via `buildStandardizedEntry()`.
- Old formats are normalized on load and save.
- `companyIntel` is preserved for UI (round flow timeline).

---

## Validation Rules

### 1. JD Input (Analyze page `/analyze`)

| Condition | Behavior |
|-----------|----------|
| Empty/whitespace | Error: "JD text is required" |
| < 50 characters | Error: "JD must be at least 50 characters" |
| 50–199 characters | Valid + warning: "This JD is too short to analyze deeply. Paste full JD for better output." |
| ≥ 200 characters | Valid, no warning |

- Company and Role remain optional.
- Textarea has `required` and `minLength={50}`.

### 2. Score Stability

| Rule | Implementation |
|------|----------------|
| `baseScore` | Set only on analyze in `calculateReadinessScore()` |
| `finalScore` | Derived from `baseScore` + `skillConfidenceMap` only |
| Skill toggle | Updates `skillConfidenceMap`, `finalScore`, and `updatedAt` in history via `updateAnalysisById()` |

### 3. Empty Skills Default

When extraction returns no skills, `other` is set to:

```json
["Communication", "Problem solving", "Basic coding", "Projects"]
```

- Plan, checklist, and questions are adjusted using generic/fallback content.

---

## History Robustness

- Corrupted entries are skipped by `safeParseHistory()`.
- User-facing message when any entry is skipped: **"One saved entry couldn't be loaded. Create a new analysis."**
- Shown as an amber banner at the top of the History page.

---

## Verification Steps for Edge Cases

### JD validation

1. Go to `/analyze`.
2. Submit with empty JD → see "JD text is required".
3. Enter < 50 chars → see "JD must be at least 50 characters".
4. Enter 50–199 chars → see warning banner and allow submit.
5. Enter ≥ 200 chars → no warning, submit works.

### Empty skills

1. Paste a JD with no recognizable skills (e.g. "xyz abc 123").
2. Run analysis.
3. Check that `other` has: Communication, Problem solving, Basic coding, Projects.
4. Check that plan, checklist, and questions use generic content.

### Score stability

1. Create an analysis and note `baseScore`.
2. On Results page, toggle skill confidence several times.
3. Confirm `baseScore` does not change.
4. Confirm displayed score changes only when toggling skills.
5. Reload page and verify scores persist.

### Corrupted history

1. Open DevTools → Application → Local Storage.
2. Edit `placement_prep_history` so one entry is malformed (e.g. remove `jdText` or break JSON).
3. Refresh and go to History.
4. Confirm amber banner: "One saved entry couldn't be loaded. Create a new analysis."
5. Confirm remaining valid entries still appear.

### Schema backward compatibility

1. With existing (old-format) entries in localStorage, load History and Results.
2. Confirm entries render correctly (old keys normalized to new schema).
3. Toggle a skill on an old entry and confirm it persists with the new schema.

---

## Non-negotiable constraints

- Routes unchanged.
- Existing features retained.
- Design preserved.
