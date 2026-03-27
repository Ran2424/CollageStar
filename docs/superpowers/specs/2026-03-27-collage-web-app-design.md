# Collage Web App Design

## Overview

This project is a desktop-first editable collage Web App for social-media image creation. The primary user flow is:

1. Upload images
2. Choose a canvas size and template
3. Let the system generate an initial collage layout
4. Fine-tune the result with filters, frames, rotation, layers, decorations, and text
5. Save the project and export a final image

The first version prioritizes the editor experience over workspace management depth. The product should feel like a collage design tool, not a generic asset manager.

## Product Direction

### Confirmed MVP priorities

- Full frontend and backend product, but editor-first
- Template-driven auto layout instead of fully freeform AI generation
- Social-media export as the main output target
- Desktop browser as the primary editing environment
- Auto background removal is explicitly deferred from the core MVP path

### Core promise

The app should give users a good-looking starting point quickly through templates, then let them make expressive edits without overwhelming them with overly complex controls.

## User Experience

### Main workflow

1. Create a project
2. Upload multiple photos into the project asset pool
3. Choose a social-media canvas ratio such as `1:1`, `4:5`, or `9:16`
4. Pick a collage template style such as polaroid wall, vintage magazine, scrapbook scatter, or film grid
5. Let the system auto-fill template slots with uploaded photos
6. Enter the editor and fine-tune image placement and styling
7. Save automatically while editing
8. Export a final PNG or JPEG

### Editing goals

The editor should optimize for:

- Fast first result
- Lightweight manual refinement
- Strong collage aesthetics
- Easy revisiting of saved work

## Scope

### In scope for MVP

- User accounts
- Project creation and project list
- Asset upload and asset management per project
- Canvas size selection for social formats
- Template-based automatic collage generation
- Dragging images into the canvas
- Image filters with presets and basic sliders
- Multiple frame styles, especially polaroid-like frames
- Rotation controls and angle snapping
- Basic layer ordering controls
- Text elements
- Small set of decorative elements
- Autosave and reopening existing projects
- Server-side export

### Deferred to phase two

- Automatic background removal as a first-class feature
- Advanced text layout tools
- Full layer panel with lock/hide/group behavior
- Rich sticker marketplace or large decoration library
- Fully intelligent layout generation from image analysis alone
- Real-time collaboration

## System Architecture

The system should use three layers:

### 1. Frontend editor

Responsible for:

- Project creation and navigation
- Asset upload UI
- Template browsing and selection
- Canvas rendering and interaction
- Inspector panels for editing controls
- Real-time visual feedback

### 2. Backend application services

Responsible for:

- Authentication and user ownership
- Project CRUD
- Asset metadata and storage references
- Project document persistence
- Export job orchestration and export history

### 3. Media processing services

Responsible for:

- Uploaded image normalization and thumbnail generation
- Export rendering
- Future integration point for background removal

## Editor Architecture

### Workspace layout

Use a three-column desktop editor layout:

- Left sidebar: project assets, template switching, basic decorations
- Center: main canvas
- Right sidebar: properties panel for selected element

Top toolbar should contain:

- Save status
- Undo and redo
- Preview
- Export
- Canvas zoom
- Quick layer actions

### Interaction model

The system should generate an initial layout from a chosen template, but that generated layout becomes a normal editable canvas state. After generation, users should be free to move, resize, rotate, restyle, replace, or remove elements without fighting the template system.

## Data Model

The product should treat a project as a saved editable document rather than a rendered image.

### Primary data layers

#### Project metadata

Stores:

- Project id
- Owner id
- Project title
- Cover image
- Selected canvas preset
- Selected template id
- Timestamps

#### Asset records

Stores:

- Original file URL
- Thumbnail URL
- Image dimensions
- File type and size
- Project association
- Derived asset relationships for future features

#### Project document JSON

This is the source of truth for the editor state.

Suggested shape:

```json
{
  "canvas": {
    "width": 1080,
    "height": 1350,
    "background": {
      "type": "color",
      "value": "#f3eee6"
    },
    "exportFormat": "png"
  },
  "templateMeta": {
    "templateId": "polaroid-wall-01",
    "slotAssignments": [
      {
        "slotId": "slot-1",
        "assetId": "asset-1"
      }
    ]
  },
  "elements": [
    {
      "id": "el-1",
      "type": "image",
      "x": 120,
      "y": 80,
      "width": 280,
      "height": 360,
      "rotation": -8,
      "zIndex": 3,
      "opacity": 1,
      "locked": false,
      "hidden": false,
      "source": {
        "assetId": "asset-1"
      },
      "crop": {
        "x": 0,
        "y": 0,
        "width": 1,
        "height": 1
      },
      "frame": {
        "type": "polaroid-white",
        "padding": 18,
        "bottomPadding": 52,
        "shadow": 0.28
      },
      "style": {
        "preset": "warm-film",
        "brightness": 0.04,
        "contrast": -0.06,
        "saturation": -0.08,
        "temperature": 0.12,
        "fade": 0.18,
        "grain": 0.15
      }
    }
  ]
}
```

### Element types

The canvas should support a unified array of typed elements:

- `image`
- `text`
- `decoration`
- `cutoutImage` for future background-removed assets

All elements should share basic positioning, visibility, and ordering fields so that the editor can treat them consistently.

## Template System

### Template behavior

Templates are not static image overlays. A template is a structured layout definition that describes:

- Canvas compatibility
- Slot positions and sizes
- Default rotation ranges
- Preferred frame styles
- Optional default filter suggestions
- Decorative anchors or background accents

### Why this matters

The template should create the starting composition, but the resulting elements must still be editable as independent objects. This keeps the app flexible and makes future template expansion easier.

### MVP template directions

Recommended initial set:

- Classic polaroid wall
- Vintage magazine collage
- Scrapbook scatter
- Film strip grid

## Styling Features

### Filters

Filters are mandatory in the MVP and should use a two-layer model:

#### Preset filters

One-click presets such as:

- Warm film
- Cool blue
- Black and white
- Vintage sepia
- Soft fade

#### Basic adjustments

Keep the manual controls intentionally small:

- Brightness
- Contrast
- Saturation
- Temperature
- Fade
- Film grain

This aligns with the real product need: users mostly want presets and only light adjustments.

### Frames

Frames are a major part of the collage identity and should be structured rather than flattened into PNG overlays.

Recommended initial frame styles:

- Classic white polaroid
- Black frame
- Thin white border
- Wide white border
- Thick-bottom polaroid
- Torn paper
- Borderless original

Frame rendering should separate:

- Image content layer
- Frame layer
- Shadow layer
- Optional tape or sticker overlay layer

### Rotation

Rotation is a core part of the collage feel.

Support:

- Direct manipulation with a rotation handle
- Quick rotation buttons: `-15`, `-5`, `+5`, `+15`
- Angle snapping to common values such as `0`, `±5`, `±10`, `±15`

### Layers

MVP layer controls must include:

- Bring to front
- Send to back
- Move forward
- Move backward

A full layer panel is optional for MVP and can be deferred if needed.

## Text and Decorations

### Text

Text support should be practical rather than advanced in v1:

- Add text box
- Edit content
- Font family
- Size
- Color
- Stroke or outline
- Alignment

Advanced typography can wait.

### Decorations

Decorations should exist in a limited starter set to reinforce the scrapbook aesthetic without requiring a large content system in v1.

Examples:

- Tape corners
- Small paper accents
- Simple sticker shapes
- Doodles or markers

## Backend Model

Recommended core tables:

- `users`
- `projects`
- `project_documents`
- `assets`
- `exports`

### Table responsibilities

- `projects`: top-level project metadata
- `project_documents`: saved editor document snapshots
- `assets`: uploaded and derived media
- `exports`: rendered output history and status

The document model should allow re-entry into editing at any time.

## Technical Direction

### Frontend

- `Next.js`
- `React`
- `TypeScript`
- Canvas interaction library such as `Konva`

The editor should rely on a mature interaction layer rather than custom low-level canvas mechanics.

### Backend

- `Next.js` server capabilities for initial application backend
- `PostgreSQL`
- `Prisma`

### Storage

Use object-storage-style interfaces for uploaded assets, even if local development starts with local file storage. This will make it easier to move to S3-compatible storage later.

### Export

Render exports on the server so output is stable and reproducible. The export system should consume the saved project document and recreate the final composition deterministically.

## Error Handling

The MVP should explicitly handle:

- Upload failure due to file type, size, or network interruption
- Template assignment failure due to bad slot configuration or insufficient images
- Autosave failure without blocking editing
- Export failure with retry support
- Missing assets referenced by a saved project document

The UI should communicate save and export status clearly without breaking the creative flow.

## Testing Strategy

### Unit tests

- Template layout generation
- Filter parameter mapping
- Frame rendering configuration
- Project document serialization and validation

### Component tests

- Upload area
- Template picker
- Property panel
- Layer action controls

### Integration tests

- Create project -> upload -> choose template -> edit -> save -> reopen -> export

### End-to-end coverage

At least one strong desktop-browser happy path should be covered.

## Delivery Plan

Recommended build sequence:

### Phase 1

- Project scaffold
- Authentication
- Database schema
- Project and asset CRUD

### Phase 2

- Canvas document model
- Template layout engine
- Drag, resize, rotate, and reorder interactions

### Phase 3

- Filter presets and basic image adjustments
- Frame system
- Text elements
- Starter decorations

### Phase 4

- Autosave
- Project restoration
- Export rendering

### Phase 5

- Polish
- Performance improvements
- Expanded templates
- Background-removal integration points

## Non-Goals

To keep the MVP focused, the first version should not attempt:

- Photoshop-level color grading
- Rich collaboration systems
- Complex AI generation workflows
- From-scratch background removal models
- Deep mobile editing parity

## Summary

This MVP should behave like an editor-first collage creation product with strong template-driven onboarding and flexible manual refinement. The most important product qualities are:

- Aesthetic first result
- Fast manual editing
- Reliable save and restore
- Exportable social-ready output

If those are strong, the product will already feel meaningfully differentiated before phase-two AI features arrive.
