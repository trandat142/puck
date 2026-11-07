# `next` recipe — studio landing page

This app is a working landing page for a fictional drawing studio ("Xưởng Mây"),
built with Puck. It is also a reference for the most common landing-page shape:
one page, one JSON record, a public SSR route and a protected editor.

## Demonstrates

- Next.js App Router with a catch-all route for both the public page and the editor
- JSON-file persistence with a PUT API, so the page is server-rendered (SEO) instead of `localStorage`
- Image uploads to a local directory, wired through a Puck custom field
- Lead capture endpoint behind the same form block
- A full block library for a course landing page: announcement bar, header, hero,
  course facts, curriculum, pricing, instructor, student gallery, testimonials,
  FAQ, CTA, lead form and footer

## Usage

Start the server:

```sh
pnpm dev
```

- Public page: http://localhost:3000
- Editor: http://localhost:3000/edit
- Server-render smoke page: http://localhost:3000/rsc

## How the page content is stored

| What             | Where                                                            |
| ---------------- | ---------------------------------------------------------------- |
| Page JSON        | `.data/pages.json` (override the directory with `PUCK_DATA_DIR`) |
| Uploaded images  | `.data/uploads/`, served from `/api/uploads/<name>`              |
| Form submissions | `.data/leads.jsonl`, one JSON object per line                    |

`.data/` is git-ignored and deliberately outside `public/`. The first request to
`/` falls back to the seed content in `config/studio/initial-data.ts`, so the
editor and the page are never empty on a fresh clone.

Swap the helpers in `lib/pages.ts` for a real database (and object storage) before
deploying somewhere with an ephemeral filesystem.

## Configuring the page

Everything the editor exposes lives in `config/studio`:

- `blocks/*.tsx` — one file per block, with its `fields` and `defaultProps`
- `fields/imageField.ts` + `fields/ImageUpload.tsx` — reusable image field
  (upload, or paste a URL)
- `root.tsx` — page wrapper plus the `title`/`description` fields used for SEO
- `initial-data.ts` — seed content and the empty page state
- `styles.css` — the visual language (palette, type, section rhythm)

### Editing text on the canvas

Blocks opt individual fields into in-place editing with `contentEditable: true`,
which Puck maps to its `<InlineTextField>`: hover a headline in the editor and
type. It is enabled for every field whose value is rendered as text — titles,
ledes, labels, eyebrows, captions, FAQ answers and form labels.

These fields stay in the right-hand panel, because Puck swaps the prop for a
React element while editing, which breaks anything that reads it as a string:

| Field kind                                  | Reason                              |
| ------------------------------------------- | ----------------------------------- |
| `href`, `anchor`, `alt`, `name`, `id`       | Used as an HTML attribute           |
| `placeholder`                               | Rendered as an attribute            |
| Multi-line lists (bullets, features, creds) | Split with `splitLines()` at render |
| `options` for a `select`                    | Split on newlines before rendering  |

When adding a block, only set `contentEditable: true` on a field rendered
directly as a child node.

## Deploying to Vercel

This app lives in a pnpm workspace, so the build has to run from the repository
root. `apps/demo/vercel.json` handles that:

```json
{
  "installCommand": "cd ../.. && pnpm install --frozen-lockfile",
  "buildCommand": "cd ../.. && pnpm turbo run build --filter=demo"
}
```

Deploy with the Vercel CLI from the repository root:

```sh
vercel link --cwd apps/demo
vercel env add PUCK_EDITOR_PASSWORD production --cwd apps/demo
vercel deploy --prod --cwd apps/demo
```

`vercel link` needs to be run once to create the project and link it to
`apps/demo`. The `Root Directory` setting on the project must stay at
`apps/demo`.

### Editor access

`apps/demo/proxy.ts` guards every route ending in `/edit` with HTTP Basic
Auth. Set `PUCK_EDITOR_PASSWORD` (and optionally `PUCK_EDITOR_USERNAME`,
defaults to `editor`) before deploying:

- Password set: `/edit` prompts for credentials and returns `401` without them.
- Password unset: the editor stays open in development, but returns `503` in
  production so a public deployment cannot be used as an open page builder.

Published pages are always public. Content is stored server-side in
`.data/pages.json`, so every visitor sees the same published page.

The write endpoints (`PUT /api/puck`, `POST /api/upload`) check the same
credentials, so the store cannot be written from the public internet.

## Vercel caveat

Vercel's filesystem is read-only outside `/tmp`, so the JSON store and uploads
will not survive there. For a Vercel deploy, replace `lib/pages.ts` with a real
database and object storage (for example Postgres plus Cloudinary), keeping the
same function signatures.

## License

MIT © [The Puck Contributors](https://github.com/puckeditor/puck/graphs/contributors).
