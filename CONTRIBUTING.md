# Contributing to Awesome Travel MCP

Pull requests and issue submissions are very welcome! This repository is backed by the source-verified **[TravelKit.dev](https://travelkit.dev)** catalog, while accepting direct GitHub Pull Requests so maintainers and contributors can add servers in 1 minute.

## How to Submit via Pull Request (Recommended)

1. Fork this repository and edit `README.md`.
2. Add **one bullet line** inside the `<!-- COMMUNITY_ADDITIONS_START -->` ... `<!-- COMMUNITY_ADDITIONS_END -->` block at the bottom of `README.md` using this exact format:

   ```markdown
   - **[Server Name](https://primary-docs-or-repo-url)** (Official or Community · Read-Only / Checkout Handoff / Direct Booking) `https://optional-remote-endpoint` — Concise one-sentence factual description (max 160 chars).
   ```

3. Open a Pull Request and fill out the short PR checklist.

## Quality & Verification Rules

- **Primary source required:** Link directly to the provider's official documentation, public GitHub repository, or Official MCP Registry page (no blog posts, aggregators, or affiliate redirect links).
- **HTTPS only:** Every URL must use `https://`.
- **Official vs. Community:** Use `Official` **only** when the server is published on the provider's own domain or verified GitHub organization. Otherwise label it `Community` (and ensure the repository has an open-source `LICENSE`).
- **Accurate booking capability:** Clearly state whether the server is `Read-Only`, `Checkout Handoff`, `Direct Booking`, or `Unknown`. Never overclaim booking or payment support.
- **No duplicates:** CI automatically checks for duplicate links and formatting issues.

## What Happens After Merge?

- Your PR addition is **never overwritten** when the automated weekly sync runs — the sync script preserves all entries inside `COMMUNITY_ADDITIONS` until a maintainer promotes them into `travelkit.dev/data/mcp/`.
- Once promoted to **[travelkit.dev](https://travelkit.dev)**, your server receives:
  - A canonical catalog page (`https://travelkit.dev/mcp/<slug>`)
  - Automated live reachability monitoring on [`/status`](https://travelkit.dev/status) (for keyless Streamable HTTP endpoints)
  - Classification in [`/bookable-mcps`](https://travelkit.dev/bookable-mcps)
  - A ready-to-embed SVG badge (`https://travelkit.dev/badges/mcp/<slug>.svg`)
