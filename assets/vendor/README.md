# Local browser assets

- **Lucide 1.47.0**: selected SVG symbols in `../img/icons/lucide-1.47.0.svg`, sourced from the published `lucide-static@1.47.0` package. The icon IDs match the site's existing `icon()` helper. Brand marks are kept separately. See `lucide-LICENSE.txt` (ISC and applicable Feather MIT notices).
- **GSAP 3.15.1**: `gsap-3.15.1.min.js`, the unmodified core build from the published `gsap@3.15.1` package (no plugins). It drives the entrances, the typed commands and the counters. GSAP is distributed under GreenSock's standard no-charge licence (<https://gsap.com/standard-license>); the notice is kept at the top of the file.

These files are served locally. No package installation or build is required to publish the portfolio on GitHub Pages. Keep library versions fixed when replacing assets, retain license notices, and verify the reduced-motion and missing-library fallbacks after an update.

Upstream: https://lucide.dev/guide/static · https://gsap.com/docs/v3/
