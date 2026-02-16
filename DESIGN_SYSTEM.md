# KodNest Premium Build System – Design Foundation

## Overview

**KodNest Premium Build System** is a comprehensive, enterprise-grade design system created for a serious B2C SaaS product. Every design decision reflects four core principles:

- **Calm** – Not flashy, not loud, not playful, not hackathon-style
- **Intentional** – Every choice is deliberate and purposeful
- **Coherent** – Feels like one mind designed it; no visual drift
- **Confident** – Bold, clear layouts that inspire trust

This is not a student project. This is a professional product company's design language.

---

## Core Design Philosophy

### What This System IS
✓ Minimal, professional, and intentional  
✓ Designed for clarity and user focus  
✓ Built for B2C SaaS products  
✓ Calm and trustworthy  

### What This System IS NOT
✗ No gradients, no glassmorphism  
✗ No neon colors or excessive animations  
✗ No playful or hackathon-style elements  
✗ No random spacings or visual inconsistency  

---

## Color System

Maximum 4 colors across the entire system. This creates visual hierarchy without visual noise.

| Color | Value | Usage |
|-------|-------|-------|
| **Background** | `#F7F6F3` | Page and section backgrounds (off-white) |
| **Primary Text** | `#111111` | All body text and primary content |
| **Accent** | `#8B0000` | Interactive elements, links, highlights (deep red) |
| **Success** | `#4A7C59` | Positive states, successful actions (muted green) |
| **Warning** | `#A68B3D` | Caution states, alerts (muted amber) |
| **Border** | `#E5E4E0` | Component borders and dividers |

**CSS Variable:**
```css
--color-background: #F7F6F3;
--color-text-primary: #111111;
--color-accent: #8B0000;
--color-success: #4A7C59;
--color-warning: #A68B3D;
--color-border: #E5E4E0;
```

---

## Typography

### Headings (Serif Font)
- **Family:** Georgia, Garamond, serif
- **Weight:** 400 (regular)
- **Sizes:** 42px (H1), 32px (H2), 24px (H3)
- **Spacing:** Generous, with letter-spacing -0.02em for confidence
- **Usage:** Page titles, section headers, visual hierarchy

**CSS Variables:**
```css
--font-serif: 'Georgia', 'Garamond', serif;
--type-h1: 2.625rem; /* 42px */
--type-h2: 2rem; /* 32px */
--type-h3: 1.5rem; /* 24px */
```

### Body Text (Sans-serif)
- **Family:** System fonts (-apple-system, BlinkMacSystemFont, Segoe UI, etc.)
- **Base Size:** 16–18px
- **Line Height:** 1.6–1.8 (relaxed for readability)
- **Max Width:** 720px (optimal reading width)
- **Weight:** 400 regular, 500–600 for emphasis

**CSS Variables:**
```css
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
--type-body: 1rem; /* 16px */
--line-height-normal: 1.6;
--line-height-relaxed: 1.8;
```

### Type Hierarchy

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 | 42px | 400 | Page titles, major headings |
| H2 | 32px | 400 | Section headers |
| H3 | 24px | 400 | Subsection headers |
| H4 | 20px | 600 | Card titles, emphasis |
| Body | 16px | 400 | Primary content, paragraphs |
| Small | 15px | 400 | Secondary info, captions |
| XSmall | 14px | 400 | Metadata, fine print |

---

## Spacing System

A consistent, intentional scale ensures predictable, harmonious layouts. Never use random values.

| Scale | Value | Usage |
|-------|-------|-------|
| **xs** | 8px | Small gaps, tight spacing |
| **sm** | 16px | Default padding, button spacing |
| **md** | 24px | Component padding, section spacing |
| **lg** | 40px | Section gaps, major layout spacing |
| **xl** | 64px | Page padding, major margins |

**CSS Variables:**
```css
--space-xs: 0.5rem; /* 8px */
--space-sm: 1rem; /* 16px */
--space-md: 1.5rem; /* 24px */
--space-lg: 2.5rem; /* 40px */
--space-xl: 4rem; /* 64px */
```

### Spacing Rules
- Button padding: `var(--space-xs) var(--space-sm)` (8px 16px)
- Input padding: `var(--space-sm)` (16px)
- Card padding: `var(--space-md)` (24px)
- Section padding: `var(--space-lg)` (40px)
- Page padding: `var(--space-lg)` to `var(--space-xl)` (40–64px)

---

## Elevation & Borders

Calm design means no heavy shadows or glassmorphism. Borders define hierarchy clearly.

### Border Radius
- **Small:** 4px – Buttons, small controls
- **Medium:** 6px – Inputs, badges
- **Large:** 8px – Cards, panels

### Borders
- **Subtle:** 1px solid `#E5E4E0` – Cards, secondary elements
- **Normal:** 1px solid `#D0CFCA` – Primary containers
- **Focus:** 2px solid `#8B0000` – Interactive elements in focus
- **Error:** 2px solid `#D47979` – Error states

### Shadows
Minimal and never heavy:
- **Subtle Shadow:** `0 1px 2px rgba(0, 0, 0, 0.04)` – Very light depth
- **Focus Shadow:** `0 0 0 3px rgba(139, 0, 0, 0.1)` – Accent ring around focused elements
- **No Drop Shadows** – Cards use borders instead

---

## Components

###  Primary Button
- **Background:** Deep red (`#8B0000`)
- **Text:** White (`#FFFFFF`)
- **Border:** 2px solid deep red
- **Padding:** 8px 16px
- **Hover:** Background darkens to `#6B0000`
- **Transition:** 200ms ease-in-out

```html
<button class="btn-primary">Primary Action</button>
```

### Secondary Button
- **Background:** Transparent
- **Text:** Deep red (`#8B0000`)
- **Border:** 2px solid deep red
- **Padding:** 8px 16px
- **Hover:** Light background + darker border and text
- **Transition:** 200ms ease-in-out

```html
<button class="btn-secondary">Secondary Action</button>
```

### Tertiary Button
- **Background:** Transparent
- **Text:** Primary text (`#111111`)
- **Border:** None (transparent)
- **Hover:** Light background
- **Use:** Minimal actions, breadcrumbs, navigation

```html
<button class="btn-tertiary">Tertiary Action</button>
```

### Text Input
- **Border:** 1px solid `#E5E4E0`
- **Padding:** 16px
- **Border Radius:** 6px
- **Focus:** 2px accent border + subtle shadow
- **Disabled:** Light gray background

```html
<input type="text" placeholder="Enter text...">
```

### Cards
- **Background:** White (`#FFFFFF`)
- **Border:** 1px solid `#E5E4E0` (subtle)
- **Padding:** 24px
- **Radius:** 8px
- **No drop shadows** – Borders define hierarchy

```html
<div class="card">
  <h3>Card Title</h3>
  <p>Card content goes here...</p>
</div>
```

### Badges & Status
- **Primary Badges:** Accent color background with slight transparency
- **Success Badges:** Green with green icon
- **Warning Badges:** Amber with amber icon
- **Status Badges:** Show project/task state (Not Started, In Progress, Shipped)

```html
<span class="badge badge-primary">Primary</span>
<span class="status-badge in-progress">In Progress</span>
```

### Alerts
Four alert types, each explaining clearly without blame:

```html
<!-- Success -->
<div class="alert alert-success">
  <span class="alert-icon">✓</span>
  <div class="alert-content">
    <div class="alert-title">Success!</div>
    <p>Your action completed successfully.</p>
  </div>
</div>

<!-- Error (never blames user) -->
<div class="alert alert-error">
  <span class="alert-icon">✕</span>
  <div class="alert-content">
    <div class="alert-title">Something Went Wrong</div>
    <p>The server failed to respond. Check your connection and try again.</p>
  </div>
</div>
```

---

## Interaction Rules

### Transitions
- **Fast:** 150ms – Quick feedback (button hover, small state changes)
- **Normal:** 200ms – Default interaction feedback (form focus, modal open)
- **Slow:** 300ms – Longer animations (page transitions, major layout changes)
- **Easing:** Always ease-in-out
- **No bounce, no parallax, no excessive animation**

**CSS Variable:**
```css
--transition-fast: 150ms ease-in-out;
--transition-normal: 200ms ease-in-out;
--transition-slow: 300ms ease-in-out;
```

### Focus States
- Clear visual focus indicators for accessibility
- Accent color ring around focused element
- 2px solid border + subtle shadow

```css
input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(139, 0, 0, 0.1);
}
```

### Hover States
- Subtle, intentional changes
- Consistent across all interactive elements
- Same effect for buttons and links

---

## Global Layout Structure

Every page follows this strict hierarchy:

```
┌─────────────────────────────────────────┐
│           TOP BAR (sticky)              │
│ [Project] | [Progress] | [Status Badge]│
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│        CONTEXT HEADER                   │
│ [Large Serif Title] | [1-line subtitle] │
└─────────────────────────────────────────┘

┌──────────────────┬──────────────────────┐
│                  │                      │
│   PRIMARY        │    SECONDARY PANEL   │
│  WORKSPACE       │  (30% width)         │
│   (70% width)    │                      │
│                  │ • Step Explanation   │
│ • Main content   │ • Prompt Box         │
│ • Cards          │ • Action Buttons     │
│ • Interactions   │                      │
│                  │                      │
└──────────────────┴──────────────────────┘

┌─────────────────────────────────────────┐
│      PROOF FOOTER (sticky bottom)       │
│  Checklist: □ Built □ Working □ Test... │
│  [Proof Inputs for each item]           │
└─────────────────────────────────────────┘
```

### Top Bar
- **Position:** Sticky to top
- **Height:** Compact (40–50px)
- **Content:**
  - **Left:** Project name (serif, calm)
  - **Center:** Progress indicator (Step X / Y)
  - **Right:** Status badge (Not Started / In Progress / Shipped)
- **Background:** White with subtle bottom border
- **Z-Index:** 500 (below modals, above content)

### Context Header
- **Purpose:** Clear statement of purpose and current task
- **Headline:** Large serif (H1), confident and generous spacing
- **Subtext:** One line, clear purpose description
- **Language:** Professional, no hype, no marketing speak
- **Background:** Slightly off-white (`#F7F6F3`)

### Primary Workspace (70%)
- **Purpose:** Main product interaction area
- **Content:** Cards, forms, interactive components
- **Layout:** Flexible, card-based
- **Padding:** Consistent spacing using scale
- **Scrollable:** Can grow beyond viewport height

### Secondary Panel (30%)
- **Purpose:** Contextual guidance and actions
- **Sticky:** Stays visible as primary scrolls
- **Content:**
  - **Step Explanation** card – Short bullet points
  - **Prompt Box** card – Copyable content box with action button
  - **Action Buttons** – Copy, Build, It Worked, Error, Screenshot
- **Visual Hierarchy:** Calm, supporting role (not primary focus)

### Proof Footer
- **Position:** Sticky to bottom
- **Purpose:** Track implementation progress with proof
- **Checklist Items:** 4 checkboxes (UI Built, Logic Working, Test Passed, Deployed)
- **Proof Input:** Each checkbox shows textarea/file input when checked
- **Background:** White with top border
- **Z-Index:** Higher than content but accessible
- **Layout:** Grid of checklist items, responsive to mobile

---

## Empty & Error States

### Empty States
- **Icon:** Simple, not decorative
- **Title:** Clear and hopeful (serif heading)
- **Description:** Briefly explain what should be here and why it's empty
- **Action:** Always provide a clear next step (button)
- **Never feel dead** – Always suggest what to do next

Example:
```
📂
No projects yet
Create your first project to get started. Your projects will appear here.
[Create Project]
```

### Error States
- **Never blame the user** – Explain what went wrong
- **Icon:** Clear error indicator
- **Title:** Describe the problem (not "Error" or "Failed")
- **Description:** What went wrong and why
- **Details:** Technical details (like error code) in a code block
- **Help Section:** "What you can do:" with actionable steps
- **Action:** Recovery button (Try Again, Retry, Refresh, etc.)

Example:
```
✕
Failed to load content
Something went wrong while loading your data.

[Error Code: 503 Service Unavailable]
[The server is currently unavailable.]

What you can do:
• Check your internet connection
• Wait a few moments and try again
• Contact support if the problem persists

[Try Again]
```

---

## Using the Design System

### 1. CSS Files
The system includes 3 core CSS files:

- **design-tokens.css** – Design tokens, colors, typography, spacing, borders
- **components.css** – Component styles (buttons, inputs, cards, alerts, etc.)
- **layout.css** – Page layout structure (top bar, context header, workspace, footer)

Import all three in your HTML:
```html
<link rel="stylesheet" href="design-tokens.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="layout.css">
```

### 2. HTML Structure

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="design-tokens.css">
  <link rel="stylesheet" href="components.css">
  <link rel="stylesheet" href="layout.css">
</head>
<body>
  <div class="app-container">
    <!-- Top Bar -->
    <div class="top-bar">
      <div class="top-bar-left">
        <p class="project-name">My Project</p>
      </div>
      <div class="top-bar-center">
        <p class="progress-text">Step <span class="current">1</span> / 5</p>
      </div>
      <div class="top-bar-right">
        <span class="status-badge not-started">Not Started</span>
      </div>
    </div>

    <!-- Context Header -->
    <div class="context-header">
      <h1>Page Title</h1>
      <p>One-line subtitle describing the current task.</p>
    </div>

    <!-- Workspace -->
    <div class="workspace-container">
      <div class="primary-workspace">
        <div class="workspace-card">
          <!-- Main content here -->
        </div>
      </div>

      <div class="secondary-panel">
        <div class="step-explanation">
          <h4>Step Details</h4>
          <ol>
            <li>Task one</li>
            <li>Task two</li>
          </ol>
        </div>

        <div class="prompt-box">
          <h5>Implementation</h5>
          <div class="prompt-box-content">Prompt text here</div>
          <button class="btn-primary">Copy</button>
        </div>

        <div class="secondary-actions">
          <button class="btn-primary">Build</button>
          <button class="btn-secondary">It Worked</button>
        </div>
      </div>
    </div>

    <!-- Proof Footer -->
    <div class="proof-footer">
      <div class="proof-footer-header">
        <h5>Implementation Checklist</h5>
      </div>
      <div class="proof-checklist">
        <div class="proof-item">
          <div class="proof-item-header">
            <input type="checkbox">
            <label>UI Built</label>
          </div>
          <div class="proof-item-proof">
            <textarea placeholder="Proof..."></textarea>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
```

### 3. CSS Variables for Custom Usage

All design tokens are available as CSS variables. Use them consistently:

```css
/* Colors */
color: var(--color-text-primary);
background-color: var(--color-accent);
border: var(--border-normal);

/* Typography */
font-family: var(--font-serif); /* or var(--font-sans) */
font-size: var(--type-h3);
line-height: var(--line-height-relaxed);

/* Spacing */
padding: var(--space-md);
margin-bottom: var(--space-lg);
gap: var(--space-sm);

/* Interaction */
transition: all var(--transition-normal);

/* Components */
border-radius: var(--radius-md);
box-shadow: var(--shadow-subtle);
```

---

## Visual Consistency Checklist

Use this checklist to ensure every page and component maintains the system's integrity:

- [ ] Only 4 colors used (background, text, accent, success, warning)
- [ ] Headings use serif font (Georgia/Garamond), 400 weight
- [ ] Body text is 16–18px sans-serif with 1.6–1.8 line height
- [ ] All spacing uses the 8/16/24/40/64 scale
- [ ] All borders use one of the defined border styles (subtle/normal/focus/error)
- [ ] No gradients, no glassmorphism, no neon colors
- [ ] All transitions are 150–200ms ease-in-out
- [ ] Buttons have consistent hover and focus states
- [ ] Cards use borders instead of shadows
- [ ] Empty states have next action button
- [ ] Error states explain problem + solution (no blame)
- [ ] Page layout follows: Top Bar → Header → Workspace → Footer
- [ ] All interactive elements have clear focus indicators
- [ ] No random sizes, colors, or spacing values

---

## Documentation Links

- **Style Guide:** Open [style-guide.html](style-guide.html) in a browser to see all components and layouts in action
- **Design Tokens:** See [design-tokens.css](design-tokens.css) for all design variables
- **Components:** See [components.css](components.css) for all component styles
- **Layout:** See [layout.css](layout.css) for page structure styles

---

## Contact & Questions

This is a living design system. It will evolve as the product grows. All changes should maintain the core principles: **Calm, Intentional, Coherent, Confident**.

No product features have been added yet. This is purely the design foundation. The next phase will integrate this system with product functionality.

**Design System Version:** 1.0  
**Last Updated:** February 2026  
**Status:** Foundation Complete ✓  
