# The Litti Chokha Show Prospectus

Premium digital business prospectus for **The Litti Chokha Show**, a Bihar-rooted cultural media property designed for sponsor conversations, institutional introductions, and brand partnership storytelling.

This repository contains a Vite + React implementation of a high-end prospectus experience originally developed from a Figma Make bundle. The creative direction blends editorial business-document discipline with visual cues from Bihar's intellectual, architectural, and culinary heritage.

## Preview

The project presents a polished prospectus interface for:

- positioning The Litti Chokha Show as a serious cultural media platform
- communicating sponsor value and audience context
- showcasing a Bihar-first visual identity across a premium digital deck
- translating a print-quality prospectus aesthetic into an interactive web build

## Design Direction

The visual system is built around the idea:

> The intellectual depth of Bihar with the taste of Bihar.

Key identity cues include:

- deep ember backgrounds with warm saffron accents
- Mahua cream editorial content surfaces
- monument-inspired linework and silhouette motifs
- restrained serif typography paired with precise modern labels
- cultural references to Nalanda, Bodh Gaya, Golghar, Vikramshila, and litti chokha

The result is intentionally closer to a cultural institution's sponsor deck than a startup pitch or event brochure.

## Tech Stack

- **React** for the application UI
- **Vite** for local development and production builds
- **TypeScript** for typed component development
- **Tailwind CSS** for styling support
- **shadcn/ui + Radix UI** component foundations
- **MUI Icons, lucide-react, motion, and supporting UI libraries** as included in the Figma Make export

## Project Structure

```text
ys/
|-- src/
|   |-- app/
|   |   |-- App.tsx                  # Main prospectus experience
|   |   `-- components/ui/           # Reusable UI primitives
|   |-- imports/
|   |   |-- pasted_text/             # Original prospectus design brief
|   |   |-- image.png
|   |   |-- *.jpg
|   |   `-- litti_chokha_show_prospectus.pdf
|   |-- styles/                      # Theme, globals, fonts, Tailwind styles
|   `-- main.tsx                     # React entrypoint
|-- guidelines/                      # Figma Make guidance notes
|-- ATTRIBUTIONS.md                  # Third-party attribution notes
|-- package.json
|-- vite.config.ts
`-- README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Vite will print the local preview URL after the dev server starts.

## Source Material

The repository includes the original creative prompt at:

```text
src/imports/pasted_text/litti-chokha-prospectus.md
```

That document defines the brand direction, page structure, visual motifs, color system, typography expectations, and sponsorship-deck positioning used by the React implementation.

## Attribution

This project includes generated/exported UI assets and third-party UI components. See [ATTRIBUTIONS.md](./ATTRIBUTIONS.md) for licensing and attribution notes.

## Status

This is a frontend prospectus build focused on visual presentation and sponsor-facing storytelling. It is suitable for local review, design iteration, and deployment as a static Vite site.
