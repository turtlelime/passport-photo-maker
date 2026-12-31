# Passport Photo Maker by Turtlelime

A free passport, visa and ID photo maker by [Turtlelime](https://www.turtlelime.com)
that runs entirely in your browser. Pick a document, add a photo, check the
head and eye measurements, and download a single photo, an exact-size digital
file, or a print sheet. Nothing is uploaded, there is no account and no
watermark, and your face is never edited.

Live tool: https://turtlelime.github.io/passport-photo-maker/

Website: www.turtlelime.com — Based on PortraitPass by PortraitPass
contributors, MIT License.

> Passport Photo Maker is an independent open-source project, not affiliated
> with or endorsed by any government or passport office. We check sizes and
> positions; the issuing authority decides acceptance. Photo rules change, so
> always check the issuing authority's current rules.

## Features

- **49 documents** — passports, visas, ID and residence cards, a lottery and
  exam forms across 22 countries and regions, each with its source URL and
  check date. Documents that cannot be made at home are marked as such, with
  where to get the photo instead.
- **Exact sizes.** Print dimensions in millimetres, head-height and eye-line
  guides drawn on your photo, and live measurements (head, eyes, centring,
  resolution) shown as pass / fail / unknown — never as an approval.
- **Print sheets.** 6-up 4×6 edge to edge, or A4 / Letter with cut marks, as
  PDF or image.
- **Digital uploads.** One JPEG at the exact pixel size inside the form's KB
  range, plus untouched-original passthrough where a form wants the original
  file.
- **Private by design.** Face detection, framing, background checks and every
  export run on your device. No upload, no account, no cookies, no analytics
  and no third-party scripts; fonts and models are self-hosted.
- **Optional background replacement** with an on-device mask, kept off by
  default where a document's rules forbid altered photos. Your face is never
  edited.
- **Camera capture** with framing hints, saved project files, offline use
  (installable PWA), keyboard accessibility, dark mode, and document guides in
  English, Spanish, Portuguese, Hindi, Bengali, Urdu and Arabic.

## Run locally

You need Node.js 24 or newer and pnpm (via Corepack: `corepack enable`).

```bash
pnpm install
pnpm dev        # http://127.0.0.1:4319
```

## Build and test

```bash
pnpm typecheck
pnpm test       # core test suite
pnpm build      # typecheck + Vite build + prerender into dist/
pnpm preview
```

The build prerenders every document, size and guide page plus sitemaps,
`robots.txt`, social cards and the document dataset as JSON
(`/data/documents.json`).

## Command line and MCP

The same core also runs locally for AI assistants and scripts. After
`pnpm install`:

```bash
./scripts/portraitpass presets --json
./scripts/portraitpass inspect --input /path/photo.jpg --preset us-passport --json
./scripts/portraitpass sheet --input /path/photo.jpg --preset uk-passport --paper 4x6 --output /path/sheet.pdf --json
./scripts/portraitpass digital --input /path/photo.jpg --preset dv-lottery --width 600 --height 600 --max-kb 240 --kb-bytes 1000 --output /path/dv.jpg --json
./scripts/portraitpass-mcp   # MCP server over stdio (8 tools, absolute paths only)
```

The `portraitpass` script names, `portraitpass_*` MCP tool names and
`.portraitpass.json` project files are kept from the original project so
existing projects and integrations keep working. Schemas, exit codes and MCP
configuration: [docs/agent-guide.md](docs/agent-guide.md). The site also
serves [llms.txt](public/llms.txt) for agents.

## The document dataset

`src/core/documents.ts` and `src/core/data/` hold the photo-spec dataset:
print and digital specs, background colours and edit rules, plain-language
rules, whether a photo can be made at home, and a source URL with check date
for every entry. Wrong number? Open an issue in this repository with the
issuing authority's source link.

## Credits and licence

Based on PortraitPass by PortraitPass contributors, MIT License. The original
copyright notice is kept unchanged in [LICENSE](LICENSE), and the original
[CREDITS.md](CREDITS.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
are kept as published.

Third-party components keep their own licences, detailed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md): the on-device MediaPipe
models and runtime are Apache-2.0, and the DM Sans and Instrument Serif fonts
are SIL Open Font License 1.1. Demo portraits are synthetic images of
fictional people (see CREDITS.md) and are not suitable for an identity
application.

This software is provided as is, without warranty. It does not guarantee that
any photo will be accepted.
