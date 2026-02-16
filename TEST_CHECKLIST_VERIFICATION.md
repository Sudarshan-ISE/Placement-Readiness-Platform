# Test Checklist & Ship Lock – Verification

## Confirmation

### 1. Checklist stored in localStorage and persists

- **Storage key**: `prp_test_checklist`
- **Format**: `{ [testId]: boolean }` (e.g. `{"jd-required":true,"short-jd-warning":true}`)
- **Persistence**: Survives page refresh, tab close, browser restart

### 2. /prp/08-ship is locked until checklist complete

- With < 10 tests checked: Ship shows **"Ship Locked"** and blocks access
- With all 10 tests checked: Ship shows **"Ready to Ship"**
- Lock state is driven by `isAllTestsPassed()` from localStorage

### 3. Routes

| Path | Page | Notes |
|------|------|-------|
| `/prp/07-test` | Test Checklist | 10 tests, hints, summary, reset |
| `/prp/08-ship` | Ship | Locked or unlocked |

---

## Verification Steps

### Checklist persistence

1. Go to `/prp/07-test`
2. Check 2–3 items
3. Refresh the page → checked items remain
4. Open DevTools → Application → Local Storage → `prp_test_checklist`
5. Confirm entries like `{"jd-required":true,"short-jd-warning":true}`

### Reset

1. Check several items
2. Click **"Reset checklist"**
3. Confirm all checkboxes are unchecked and summary shows 0 / 10
4. Refresh → state still reset

### Ship lock (locked)

1. Ensure fewer than 10 tests are checked
2. Go to `/prp/08-ship`
3. Confirm:
   - "Ship Locked" message
   - Lock icon
   - "Tests Passed: X / 10"
   - "Fix issues before shipping."
   - "Go to Test Checklist" button

### Ship lock (unlocked)

1. Go to `/prp/07-test`
2. Check all 10 items
3. Go to `/prp/08-ship`
4. Confirm:
   - "Ready to Ship"
   - Rocket icon
   - No lock

### How to test hints

1. On `/prp/07-test`, click **"How to test"** for any item
2. Confirm hint text expands
3. Click again → hint collapses
