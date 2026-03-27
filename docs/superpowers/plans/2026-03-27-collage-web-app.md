# Collage Web App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a desktop-first editable collage Web App with template-driven auto layout, project persistence, social-media export, and core manual editing controls.

**Architecture:** Use a Next.js full-stack app with a React editor frontend, a PostgreSQL + Prisma backend, and a shared project-document model. The editor generates a template-based starting layout, stores it as structured JSON, and lets users continue editing through a canvas interaction layer and server-side export pipeline.

**Tech Stack:** Next.js, React, TypeScript, Prisma, PostgreSQL, NextAuth or Auth.js, Konva, Zod, Vitest, React Testing Library, Playwright

---

## File Structure

### Create

- `package.json`
- `next.config.ts`
- `tsconfig.json`
- `prisma/schema.prisma`
- `.env.example`
- `.gitignore`
- `app/layout.tsx`
- `app/page.tsx`
- `app/(auth)/login/page.tsx`
- `app/(dashboard)/projects/page.tsx`
- `app/(dashboard)/projects/new/page.tsx`
- `app/(editor)/projects/[projectId]/page.tsx`
- `app/api/projects/route.ts`
- `app/api/projects/[projectId]/route.ts`
- `app/api/projects/[projectId]/document/route.ts`
- `app/api/projects/[projectId]/assets/route.ts`
- `app/api/projects/[projectId]/export/route.ts`
- `app/api/uploads/route.ts`
- `app/api/auth/[...nextauth]/route.ts`
- `src/lib/db.ts`
- `src/lib/auth.ts`
- `src/lib/env.ts`
- `src/lib/storage.ts`
- `src/lib/document/default-document.ts`
- `src/lib/document/document-schema.ts`
- `src/lib/document/document-mappers.ts`
- `src/lib/templates/template-types.ts`
- `src/lib/templates/template-catalog.ts`
- `src/lib/templates/generate-layout.ts`
- `src/lib/filters/filter-presets.ts`
- `src/lib/frames/frame-presets.ts`
- `src/lib/export/render-document.ts`
- `src/lib/export/export-job.ts`
- `src/components/editor/editor-shell.tsx`
- `src/components/editor/canvas-stage.tsx`
- `src/components/editor/asset-sidebar.tsx`
- `src/components/editor/template-picker.tsx`
- `src/components/editor/inspector-panel.tsx`
- `src/components/editor/toolbar.tsx`
- `src/components/editor/layer-actions.tsx`
- `src/components/editor/text-tool.tsx`
- `src/components/editor/frame-controls.tsx`
- `src/components/editor/filter-controls.tsx`
- `src/components/editor/save-indicator.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/dialog.tsx`
- `src/server/projects.ts`
- `src/server/assets.ts`
- `src/server/exports.ts`
- `src/server/templates.ts`
- `src/types/project-document.ts`
- `tests/unit/templates/generate-layout.test.ts`
- `tests/unit/document/document-schema.test.ts`
- `tests/unit/filters/filter-presets.test.ts`
- `tests/unit/frames/frame-presets.test.ts`
- `tests/components/template-picker.test.tsx`
- `tests/components/filter-controls.test.tsx`
- `tests/components/layer-actions.test.tsx`
- `tests/integration/project-document-flow.test.ts`
- `tests/e2e/editor-happy-path.spec.ts`
- `docs/setup.md`

### Modify

- [`/Users/ran/WorkSpace/Local_Project/其他人/于雪瑶/docs/superpowers/specs/2026-03-27-collage-web-app-design.md`](/Users/ran/WorkSpace/Local_Project/其他人/于雪瑶/docs/superpowers/specs/2026-03-27-collage-web-app-design.md) only if design clarifications are needed during execution

## Task 1: Scaffold the application and toolchain

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `.env.example`, `.gitignore`, `docs/setup.md`

- [ ] **Step 1: Write the setup smoke-test checklist in docs**

Add to `docs/setup.md`:

```md
# Setup

1. Install dependencies
2. Copy `.env.example` to `.env`
3. Start the dev server
4. Open `/`
5. Confirm the landing page loads
```

- [ ] **Step 2: Create the initial app manifest**

Use a `package.json` with scripts for:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "lint": "next lint",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev"
  }
}
```

- [ ] **Step 3: Configure TypeScript and Next.js**

Create `tsconfig.json` and `next.config.ts` with path aliases and strict mode enabled.

- [ ] **Step 4: Add ignore and env templates**

Create `.gitignore` entries for:

```gitignore
.next
node_modules
.env
playwright-report
test-results
.superpowers
uploads
```

Create `.env.example` with:

```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
STORAGE_DRIVER=local
STORAGE_LOCAL_DIR=./uploads
```

- [ ] **Step 5: Run the install and verify local boot**

Run: `npm install`
Expected: dependencies install successfully

Run: `npm run dev`
Expected: Next.js starts and `/` is reachable

- [ ] **Step 6: Commit**

```bash
git add package.json next.config.ts tsconfig.json .env.example .gitignore docs/setup.md
git commit -m "chore: scaffold collage app toolchain"
```

## Task 2: Define the database and auth foundation

**Files:**
- Create: `prisma/schema.prisma`, `src/lib/db.ts`, `src/lib/auth.ts`, `app/api/auth/[...nextauth]/route.ts`

- [ ] **Step 1: Write the failing schema expectations in a unit-style doc test**

Create `tests/unit/document/document-schema.test.ts` starter assertions for required record ownership and project-document shape:

```ts
import { describe, expect, it } from "vitest";

describe("document ownership model", () => {
  it("requires a project to belong to one user", () => {
    expect(true).toBe(true);
  });
});
```

- [ ] **Step 2: Define Prisma models**

Include models for:

- `User`
- `Project`
- `ProjectDocument`
- `Asset`
- `Export`

Important fields:

- `Project.userId`
- `ProjectDocument.projectId`
- `ProjectDocument.documentJson`
- `Asset.projectId`
- `Export.projectId`

- [ ] **Step 3: Add shared DB and auth helpers**

Create:

- `src/lib/db.ts` exporting a Prisma client singleton
- `src/lib/auth.ts` exporting auth config and a `requireUser` helper

- [ ] **Step 4: Expose auth route**

Create `app/api/auth/[...nextauth]/route.ts` using the shared auth config.

- [ ] **Step 5: Generate Prisma client and migration**

Run: `npx prisma generate`
Expected: Prisma client generated

Run: `npx prisma migrate dev --name init`
Expected: initial tables created successfully

- [ ] **Step 6: Commit**

```bash
git add prisma/schema.prisma src/lib/db.ts src/lib/auth.ts app/api/auth/[...nextauth]/route.ts
git commit -m "feat: add auth and persistence schema"
```

## Task 3: Define the project-document contract

**Files:**
- Create: `src/types/project-document.ts`, `src/lib/document/document-schema.ts`, `src/lib/document/default-document.ts`, `src/lib/document/document-mappers.ts`
- Test: `tests/unit/document/document-schema.test.ts`

- [ ] **Step 1: Write the failing document validation tests**

Add tests like:

```ts
import { describe, expect, it } from "vitest";
import { parseProjectDocument } from "@/src/lib/document/document-schema";

describe("parseProjectDocument", () => {
  it("accepts a valid canvas document", () => {
    const result = parseProjectDocument({
      canvas: { width: 1080, height: 1350, background: { type: "color", value: "#fff" }, exportFormat: "png" },
      templateMeta: { templateId: "polaroid-wall-01", slotAssignments: [] },
      elements: []
    });
    expect(result.canvas.width).toBe(1080);
  });
});
```

- [ ] **Step 2: Define TypeScript types**

Add discriminated unions for:

- `ImageElement`
- `TextElement`
- `DecorationElement`
- `CutoutImageElement`

- [ ] **Step 3: Implement Zod schema validation**

Export:

- `projectDocumentSchema`
- `parseProjectDocument`

- [ ] **Step 4: Add default document factory**

Create `createDefaultDocument(canvasPreset, templateId)` that returns a valid empty document.

- [ ] **Step 5: Run tests**

Run: `npm run test -- tests/unit/document/document-schema.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/types/project-document.ts src/lib/document/document-schema.ts src/lib/document/default-document.ts src/lib/document/document-mappers.ts tests/unit/document/document-schema.test.ts
git commit -m "feat: define project document model"
```

## Task 4: Build the template catalog and layout generator

**Files:**
- Create: `src/lib/templates/template-types.ts`, `src/lib/templates/template-catalog.ts`, `src/lib/templates/generate-layout.ts`
- Test: `tests/unit/templates/generate-layout.test.ts`

- [ ] **Step 1: Write failing template-generation tests**

Add tests for:

- valid slot assignment order
- graceful handling when fewer images than slots are provided
- generated image elements inheriting default frame and rotation

Example:

```ts
it("maps uploaded assets into template slots", () => {
  const result = generateLayout({
    templateId: "polaroid-wall-01",
    canvas: { width: 1080, height: 1350 },
    assets: [{ id: "a1", width: 1200, height: 1600 }]
  });
  expect(result.elements[0]?.type).toBe("image");
});
```

- [ ] **Step 2: Define template types**

Model:

- template id
- supported canvas presets
- slot definitions
- default frame presets
- rotation hints

- [ ] **Step 3: Add initial template catalog**

Seed at least:

- `polaroid-wall-01`
- `vintage-magazine-01`
- `scrapbook-scatter-01`
- `film-grid-01`

- [ ] **Step 4: Implement layout generation**

`generateLayout()` should return:

- `templateMeta`
- generated `elements`

- [ ] **Step 5: Run tests**

Run: `npm run test -- tests/unit/templates/generate-layout.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/lib/templates/template-types.ts src/lib/templates/template-catalog.ts src/lib/templates/generate-layout.ts tests/unit/templates/generate-layout.test.ts
git commit -m "feat: add template layout engine"
```

## Task 5: Define filter and frame preset systems

**Files:**
- Create: `src/lib/filters/filter-presets.ts`, `src/lib/frames/frame-presets.ts`
- Test: `tests/unit/filters/filter-presets.test.ts`, `tests/unit/frames/frame-presets.test.ts`

- [ ] **Step 1: Write failing preset tests**

Cover:

- named filter preset lookup
- required adjustment keys
- supported frame preset lookup

- [ ] **Step 2: Implement filter presets**

Include:

- `warm-film`
- `cool-blue`
- `black-and-white`
- `vintage-sepia`
- `soft-fade`

Each preset should expose:

- brightness
- contrast
- saturation
- temperature
- fade
- grain

- [ ] **Step 3: Implement frame presets**

Include:

- `polaroid-white`
- `black-frame`
- `thin-white`
- `wide-white`
- `polaroid-thick-bottom`
- `torn-paper`
- `none`

- [ ] **Step 4: Run tests**

Run: `npm run test -- tests/unit/filters/filter-presets.test.ts tests/unit/frames/frame-presets.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/filters/filter-presets.ts src/lib/frames/frame-presets.ts tests/unit/filters/filter-presets.test.ts tests/unit/frames/frame-presets.test.ts
git commit -m "feat: add collage styling presets"
```

## Task 6: Build the project and asset APIs

**Files:**
- Create: `src/server/projects.ts`, `src/server/assets.ts`, `app/api/projects/route.ts`, `app/api/projects/[projectId]/route.ts`, `app/api/projects/[projectId]/document/route.ts`, `app/api/projects/[projectId]/assets/route.ts`, `app/api/uploads/route.ts`, `src/lib/storage.ts`
- Test: `tests/integration/project-document-flow.test.ts`

- [ ] **Step 1: Write failing integration tests for project persistence**

Cover:

- create project
- upload asset metadata
- save project document
- fetch project with latest document

- [ ] **Step 2: Implement storage adapter**

Support:

- save uploaded file
- return URL and metadata
- local-disk driver for development

- [ ] **Step 3: Implement server project services**

Add functions for:

- `createProject`
- `getProject`
- `listProjectsForUser`
- `saveProjectDocument`

- [ ] **Step 4: Implement route handlers**

Add HTTP handlers for:

- `POST /api/projects`
- `GET /api/projects/[projectId]`
- `PUT /api/projects/[projectId]/document`
- `POST /api/projects/[projectId]/assets`
- `POST /api/uploads`

- [ ] **Step 5: Run integration tests**

Run: `npm run test -- tests/integration/project-document-flow.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/server/projects.ts src/server/assets.ts src/lib/storage.ts app/api/projects/route.ts app/api/projects/[projectId]/route.ts app/api/projects/[projectId]/document/route.ts app/api/projects/[projectId]/assets/route.ts app/api/uploads/route.ts tests/integration/project-document-flow.test.ts
git commit -m "feat: add project and asset APIs"
```

## Task 7: Build the dashboard and project creation flow

**Files:**
- Create: `app/layout.tsx`, `app/page.tsx`, `app/(auth)/login/page.tsx`, `app/(dashboard)/projects/page.tsx`, `app/(dashboard)/projects/new/page.tsx`, `src/components/ui/button.tsx`, `src/components/ui/input.tsx`, `src/components/ui/dialog.tsx`

- [ ] **Step 1: Write the page-level acceptance checklist**

Document expected flows:

- landing page links to login or projects
- projects page lists existing projects
- new project page lets user choose title, canvas preset, and template

- [ ] **Step 2: Build shell pages**

Create the root layout and a simple landing page.

- [ ] **Step 3: Build dashboard pages**

Implement:

- projects list
- create project form

- [ ] **Step 4: Connect create-project flow to API**

After submit:

- create the project
- initialize the default document
- redirect to `/projects/[projectId]`

- [ ] **Step 5: Verify manually**

Run: `npm run dev`
Expected: a signed-in user can create a project and land in the editor route

- [ ] **Step 6: Commit**

```bash
git add app/layout.tsx app/page.tsx app/'(auth)'/login/page.tsx app/'(dashboard)'/projects/page.tsx app/'(dashboard)'/projects/new/page.tsx src/components/ui/button.tsx src/components/ui/input.tsx src/components/ui/dialog.tsx
git commit -m "feat: add project dashboard flow"
```

## Task 8: Build the editor shell and canvas stage

**Files:**
- Create: `app/(editor)/projects/[projectId]/page.tsx`, `src/components/editor/editor-shell.tsx`, `src/components/editor/canvas-stage.tsx`, `src/components/editor/asset-sidebar.tsx`, `src/components/editor/inspector-panel.tsx`, `src/components/editor/toolbar.tsx`, `src/components/editor/save-indicator.tsx`

- [ ] **Step 1: Write the failing editor-shell render test**

Assert that the editor renders:

- left asset area
- central canvas
- right inspector
- top toolbar

- [ ] **Step 2: Build editor-shell layout**

`editor-shell.tsx` should accept:

- initial project
- initial document
- assets

- [ ] **Step 3: Build canvas-stage**

Use Konva to render:

- background
- typed elements in z-order
- selection outline

- [ ] **Step 4: Wire editor page data loading**

Load project, latest document, and asset list on `/projects/[projectId]`.

- [ ] **Step 5: Verify manually**

Run: `npm run dev`
Expected: existing project opens into the three-column editor shell

- [ ] **Step 6: Commit**

```bash
git add app/'(editor)'/projects/[projectId]/page.tsx src/components/editor/editor-shell.tsx src/components/editor/canvas-stage.tsx src/components/editor/asset-sidebar.tsx src/components/editor/inspector-panel.tsx src/components/editor/toolbar.tsx src/components/editor/save-indicator.tsx
git commit -m "feat: add editor workspace shell"
```

## Task 9: Add template selection and auto-layout application

**Files:**
- Create: `src/components/editor/template-picker.tsx`
- Modify: `src/components/editor/editor-shell.tsx`
- Test: `tests/components/template-picker.test.tsx`

- [ ] **Step 1: Write failing template-picker tests**

Cover:

- shows available templates
- selecting a template triggers a layout regeneration callback

- [ ] **Step 2: Implement template picker**

Display:

- template name
- short description
- supported canvas presets

- [ ] **Step 3: Apply generated layout into editor state**

When a user selects a template:

- call `generateLayout`
- preserve canvas metadata
- replace or initialize image elements

- [ ] **Step 4: Verify manually**

Expected: choosing a template creates a visible starting collage

- [ ] **Step 5: Run tests**

Run: `npm run test -- tests/components/template-picker.test.tsx`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/editor/template-picker.tsx src/components/editor/editor-shell.tsx tests/components/template-picker.test.tsx
git commit -m "feat: add template-driven collage generation"
```

## Task 10: Add upload-driven asset placement

**Files:**
- Modify: `src/components/editor/asset-sidebar.tsx`, `src/components/editor/editor-shell.tsx`, `app/api/uploads/route.ts`

- [ ] **Step 1: Write the manual acceptance criteria**

User should be able to:

- upload images from the editor
- see them appear in the asset sidebar
- drag or place them into the canvas

- [ ] **Step 2: Add upload UI in asset sidebar**

Support:

- file input
- progress state
- error state

- [ ] **Step 3: Handle newly uploaded assets**

On success:

- persist asset metadata
- insert into local asset list

- [ ] **Step 4: Add placement action**

Allow either:

- drag from sidebar to stage, or
- click “add to canvas” as a first implementation

- [ ] **Step 5: Verify manually**

Expected: uploaded assets can become new image elements in the document

- [ ] **Step 6: Commit**

```bash
git add src/components/editor/asset-sidebar.tsx src/components/editor/editor-shell.tsx app/api/uploads/route.ts
git commit -m "feat: add editor asset uploads"
```

## Task 11: Add selection, drag, resize, rotate, and layer ordering

**Files:**
- Create: `src/components/editor/layer-actions.tsx`
- Modify: `src/components/editor/canvas-stage.tsx`, `src/components/editor/editor-shell.tsx`
- Test: `tests/components/layer-actions.test.tsx`

- [ ] **Step 1: Write failing interaction tests where feasible**

At minimum, test the layer action callbacks:

- bring to front
- send to back
- move forward
- move backward

- [ ] **Step 2: Implement stage interactions**

Support:

- select element
- drag element
- resize image bounds
- rotate via handle

- [ ] **Step 3: Add quick-rotate actions**

Buttons:

- `-15`
- `-5`
- `+5`
- `+15`

Angle snapping targets:

- `0`
- `±5`
- `±10`
- `±15`

- [ ] **Step 4: Implement layer ordering actions**

Update `zIndex` and normalize element order after each action.

- [ ] **Step 5: Run tests and verify manually**

Run: `npm run test -- tests/components/layer-actions.test.tsx`
Expected: PASS

Manual check: selected element can move, rotate, resize, and reorder

- [ ] **Step 6: Commit**

```bash
git add src/components/editor/layer-actions.tsx src/components/editor/canvas-stage.tsx src/components/editor/editor-shell.tsx tests/components/layer-actions.test.tsx
git commit -m "feat: add core canvas interactions"
```

## Task 12: Add filter presets and basic slider controls

**Files:**
- Create: `src/components/editor/filter-controls.tsx`
- Modify: `src/components/editor/inspector-panel.tsx`, `src/components/editor/canvas-stage.tsx`
- Test: `tests/components/filter-controls.test.tsx`

- [ ] **Step 1: Write failing filter-controls tests**

Cover:

- selecting a preset updates style state
- slider changes update the active image element

- [ ] **Step 2: Implement filter controls**

UI sections:

- preset cards
- brightness
- contrast
- saturation
- temperature
- fade
- grain

- [ ] **Step 3: Reflect filter values in canvas preview**

Apply preview transforms consistently for the active image element.

- [ ] **Step 4: Run tests and verify manually**

Run: `npm run test -- tests/components/filter-controls.test.tsx`
Expected: PASS

Manual check: presets are one-click and sliders fine-tune the result

- [ ] **Step 5: Commit**

```bash
git add src/components/editor/filter-controls.tsx src/components/editor/inspector-panel.tsx src/components/editor/canvas-stage.tsx tests/components/filter-controls.test.tsx
git commit -m "feat: add image filter editing"
```

## Task 13: Add frame controls, text elements, and starter decorations

**Files:**
- Create: `src/components/editor/frame-controls.tsx`, `src/components/editor/text-tool.tsx`
- Modify: `src/components/editor/inspector-panel.tsx`, `src/components/editor/editor-shell.tsx`, `src/components/editor/canvas-stage.tsx`

- [ ] **Step 1: Write the manual acceptance checklist**

Cover:

- switch between frame styles
- add text to the canvas
- add a decoration element

- [ ] **Step 2: Implement frame controls**

Expose:

- preset frame selection
- optional shadow intensity control

- [ ] **Step 3: Implement text tool**

Allow:

- add text box
- edit content
- font size
- color
- alignment
- stroke

- [ ] **Step 4: Add starter decorations**

Seed a small in-app catalog and allow adding a decoration element to the canvas.

- [ ] **Step 5: Verify manually**

Expected: images can switch frames, text can be added and edited, and simple decorations can be placed

- [ ] **Step 6: Commit**

```bash
git add src/components/editor/frame-controls.tsx src/components/editor/text-tool.tsx src/components/editor/inspector-panel.tsx src/components/editor/editor-shell.tsx src/components/editor/canvas-stage.tsx
git commit -m "feat: add collage frames text and decorations"
```

## Task 14: Add autosave and project restoration

**Files:**
- Modify: `src/components/editor/editor-shell.tsx`, `src/components/editor/save-indicator.tsx`, `app/api/projects/[projectId]/document/route.ts`

- [ ] **Step 1: Write the integration expectation**

Expected behavior:

- editing marks the document dirty
- debounce autosave writes the latest document
- reloading the page restores the latest saved state

- [ ] **Step 2: Implement dirty-state and debounce save**

Track:

- idle
- saving
- saved
- error

- [ ] **Step 3: Restore latest document on page load**

Use the latest `ProjectDocument` snapshot as initial editor state.

- [ ] **Step 4: Verify manually**

Expected: edits survive refresh and returning to the project later

- [ ] **Step 5: Commit**

```bash
git add src/components/editor/editor-shell.tsx src/components/editor/save-indicator.tsx app/api/projects/[projectId]/document/route.ts
git commit -m "feat: add autosave and restoration"
```

## Task 15: Add server-side export

**Files:**
- Create: `src/lib/export/render-document.ts`, `src/lib/export/export-job.ts`, `src/server/exports.ts`, `app/api/projects/[projectId]/export/route.ts`

- [ ] **Step 1: Write the export flow acceptance criteria**

Cover:

- trigger export from current project
- server reads latest document
- export record is created
- final image URL is returned

- [ ] **Step 2: Implement export renderer**

`renderDocument()` should:

- read the normalized document
- render background
- render elements in z-order
- apply image styles and frame geometry
- produce an image buffer

- [ ] **Step 3: Implement export service and route**

Add:

- export record creation
- output upload or local save
- response with export metadata

- [ ] **Step 4: Verify manually**

Expected: user can click export and receive a social-ready image file

- [ ] **Step 5: Commit**

```bash
git add src/lib/export/render-document.ts src/lib/export/export-job.ts src/server/exports.ts app/api/projects/[projectId]/export/route.ts
git commit -m "feat: add server-side collage export"
```

## Task 16: Add end-to-end coverage for the happy path

**Files:**
- Create: `tests/e2e/editor-happy-path.spec.ts`

- [ ] **Step 1: Write the Playwright scenario**

Scenario:

1. log in
2. create project
3. upload image
4. choose template
5. move and rotate an element
6. apply a filter preset
7. save
8. export

- [ ] **Step 2: Run end-to-end test**

Run: `npm run test:e2e`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add tests/e2e/editor-happy-path.spec.ts
git commit -m "test: cover editor happy path"
```

## Task 17: Final polish and phase-two preparation

**Files:**
- Modify: editor and backend files touched above as needed

- [ ] **Step 1: Add explicit error states**

Make sure the UI has clear handling for:

- upload error
- autosave error
- export error
- missing asset recovery

- [ ] **Step 2: Add background-removal extension hooks**

Reserve:

- `cutoutImage` element support in render paths
- asset relationship field for derived media
- UI placeholder entry point marked “coming soon” if desired

- [ ] **Step 3: Run the full verification suite**

Run:

```bash
npm run test
npm run test:e2e
npm run build
```

Expected: all checks pass

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: polish collage editor mvp"
```

## Verification Notes

- Use `/Users/ran/WorkSpace/SoftWare/miniconda3/envs/research/bin/python3.10` if any project scripts require Python during implementation.
- Prefer the narrowest possible test run while implementing each task, then run the full suite at the end.
- Do not start phase-two background removal implementation during MVP execution. Only add extension points.

## Review Notes

- This plan was written from the approved design spec at [`/Users/ran/WorkSpace/Local_Project/其他人/于雪瑶/docs/superpowers/specs/2026-03-27-collage-web-app-design.md`](/Users/ran/WorkSpace/Local_Project/其他人/于雪瑶/docs/superpowers/specs/2026-03-27-collage-web-app-design.md).
- The usual subagent review loop from the skill was not run here because this session is operating without explicit user authorization for delegated agent work.
- Git commit steps are included in the plan, but the current workspace is not yet a git repository, so repository initialization or an existing repo will be needed before execution.
