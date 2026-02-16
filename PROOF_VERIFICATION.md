# Proof + Submission System — Verification

## Confirmation

### 1. Proof page works with URL validation

- **Lovable Project Link**: Valid http(s) URL required
- **GitHub Repository Link**: Must contain `github.com` in hostname
- **Deployed URL**: Valid http(s) URL required
- Invalid or empty URLs show error messages; valid URLs save to `localStorage`

### 2. Shipped status only when all conditions met

Status becomes **"Shipped"** only when:
- All 8 steps marked completed
- All 10 checklist items passed (Test Checklist)
- All 3 proof links provided and valid

Otherwise status remains **"In Progress"**.

### 3. Copy export produces correct formatted text

Format:
```
------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: {link}
GitHub Repository: {link}
Live Deployment: {link}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------
```

---

## Verification Steps

### Proof page URL validation

1. Go to `/prp/proof`
2. Enter `not-a-url` in Lovable → blur or Save → expect validation error
3. Enter `https://example.com` in Lovable → expect no error, saves on Save
4. Enter `https://bitbucket.org/...` in GitHub → expect error (must be github.com)
5. Enter `https://github.com/user/repo` in GitHub → expect no error
6. Enter empty string in Deployed → expect validation error
7. DevTools → Application → Local Storage → `prp_final_submission` → confirm links stored

### Shipped status conditions

1. With 0–9 tests passed: Ship page locked (unchanged)
2. With 10 tests passed but 0–7 steps or missing links: Status = "In Progress"
3. Check all 8 steps, provide 3 valid links, ensure 10 tests passed → Status = "Shipped"
4. Uncheck one step → Status reverts to "In Progress"

### Copy Final Submission

1. Fill all 3 links on Proof page
2. Click "Copy Final Submission"
3. Paste into a text editor
4. Confirm format matches template with your links
5. Confirm "Core Capabilities" section is present

### Completion message

1. When status is "Shipped", open Proof or Ship page
2. Confirm message:
   - "You built a real product."
   - "Not a tutorial. Not a clone."
   - "A structured tool that solves a real problem."
   - "This is your proof of work."
