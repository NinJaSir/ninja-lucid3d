# Platform Installation & Setup Guide

`ninja-lucid3d` conforms to the cross-agent **Agent Skills** standard,
Anthropic's **Claude Code Plugin Marketplace**, OpenAI's **Codex `openai.yaml`**
metadata spec, and **Google Antigravity** workspace/global discovery.

---

## 1. Universal CLI (`npx skills add`)

Install once across supported coding agents:

```bash
npx skills add NinJaSir/ninja-lucid3d
```

Install for specific agents only:

```bash
npx skills add NinJaSir/ninja-lucid3d -a claude-code -a codex -a antigravity -a cursor
```

---

## 2. Anthropic Claude Code

Inside Claude Code:

```text
/plugin marketplace add NinJaSir/ninja-lucid3d
/plugin install ninja-lucid3d@ninja-lucid3d
```

Or install directly into a single repository:

```bash
mkdir -p .claude/skills
cp -R skills/ninja-lucid3d .claude/skills/ninja-lucid3d
```

---

## 3. OpenAI Codex

Codex automatically reads `skills/ninja-lucid3d/SKILL.md` and UI metadata
from `skills/ninja-lucid3d/agents/openai.yaml` (`display_name`,
`short_description`, `icon_small`, `icon_large`):

```bash
# Global Codex installation
mkdir -p ~/.codex/skills
cp -R skills/ninja-lucid3d ~/.codex/skills/ninja-lucid3d

# Or project-local
mkdir -p .agents/skills
cp -R skills/ninja-lucid3d .agents/skills/ninja-lucid3d
```

---

## 4. Google Antigravity

Antigravity automatically discovers skills in `.agents/skills/<name>/SKILL.md`
(project-local) and `~/.gemini/config/skills/<name>/SKILL.md` (global):

```bash
# Project-local
mkdir -p .agents/skills
cp -R skills/ninja-lucid3d .agents/skills/ninja-lucid3d

# Global
mkdir -p ~/.gemini/config/skills
cp -R skills/ninja-lucid3d ~/.gemini/config/skills/ninja-lucid3d
```

---

## 5. DeepSeek Harness (`dsh`)

Install into the local `dsh` skills directory:

```bash
mkdir -p ~/.dsh/skills
cp -R skills/ninja-lucid3d ~/.dsh/skills/ninja-lucid3d
```

---

## 6. Starting From an Empty Directory

If you do not already have a Vite + React + Three.js app, scaffold one from the
bundled starter template:

```bash
cp -R skills/ninja-lucid3d/templates/standalone-vite-app my-3d-explainer
cd my-3d-explainer
npm install
npm run dev
```

---

## 7. Automated WebGL2 Verification Prerequisites

To run the bundled verification scripts (`validate_exhibit.py` and
`capture_cinema.mjs`):

- **Python 3.9+** (standard library only, zero pip packages required):
  ```bash
  # Run built-in adversarial self-tests
  python3 skills/ninja-lucid3d/scripts/validate_exhibit.py --self-test

  # Validate an exhibit directory (add --evidence no if built with evidence=no)
  python3 skills/ninja-lucid3d/scripts/validate_exhibit.py src/exhibit
  ```
- **Node.js 18+ and Playwright** (for headless Chrome WebGL2 captures):
  ```bash
  npm install -D playwright
  node skills/ninja-lucid3d/scripts/capture_cinema.mjs \
    --url http://127.0.0.1:5173/ \
    --out /tmp/exhibit-shots \
    --max-median 20.0 --max-p95 33.4 --fail-on-jank
  ```
  `capture_cinema.mjs` tries system Google Chrome (`channel: 'chrome'`) first
  for hardware-accelerated WebGL2, and automatically falls back to Playwright's
  bundled Chromium.
