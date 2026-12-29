# Contributing to Ninja Lucid3D

Thank you for helping make interactive 3D scientific and engineering explainers
both **photorealistic** and **immediately understandable**.

## Core Philosophy

1. **Zero Boilerplate Worlds**: Never add rigid room presets (no default grey
   studios, hangars, or water troughs). Always improve the First-Principles
   reasoning protocol so the agent autonomously derives the subject's authentic
   360° physical world.
2. **Clarity First, Beauty Second**: Every shader, animation, and camera preset
   must serve comprehension. If a visual looks dramatic but misleads a learner
   about physical direction, scale, or conservation laws, it is a bug.
3. **Model & Platform Portability**: Keep `skills/ninja-lucid3d/` 100%
   independent of proprietary repositories, private asset policies, or specific
   model names so it runs cleanly on Claude Code, OpenAI Codex, Google
   Antigravity, and Cursor.

## How to Test Changes

Before opening a pull request:

1. Validate the skill's static auditor against a real or example exhibit:
   ```bash
   python3 skills/ninja-lucid3d/scripts/validate_exhibit.py <exhibit-dir> --prefix <slug>
   ```
2. Verify the marketplace manifest and OpenAI Codex metadata parse cleanly:
   ```bash
   python3 -c "import json; json.load(open('.claude-plugin/marketplace.json'))"
   ```
3. Ensure `skills/ninja-lucid3d/SKILL.md` stays concise (< 250 lines) and
   pushes detailed tables and protocols into `references/`.
4. Keep binary screenshots out of Git unless explicitly added to a dedicated
   media release branch; use SVG for icons and diagrams.
