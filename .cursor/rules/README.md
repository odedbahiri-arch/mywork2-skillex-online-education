# Cursor Rules: Webflow → Next.js Portfolio

## What's Included

```
.cursor/rules/
├── 00-project-context.mdc     # Always loaded (~15 lines)
│                                 Stack, naming conventions, critical rules
│
├── nextjs-patterns.mdc        # Auto-loads for app/ directory files (~60 lines)
│                                 Font setup, layout, image config, Vercel fixes
│
├── webflow-conversion.mdc     # Agent-requested — loads when relevant (~70 lines)
│                                 Export structure, cleanup, integration pattern
│
└── performance.mdc            # Agent-requested — loads when relevant (~50 lines)
                                 Images, fonts, CSS/JS optimization

AGENTS.md                       # Cross-tool (works in Cursor, Claude Code, Copilot)
                                 Full project overview, workflow, file structure
```

## Installation

### For each new Webflow conversion project:

1. Create your Next.js project:
   ```bash
   npx create-next-app@latest my-project --app --tailwind --typescript
   cd my-project
   ```

2. Copy the `.cursor/` folder into your project root:
   ```bash
   cp -r /path/to/this-package/.cursor/ .
   ```

3. Copy `AGENTS.md` to your project root:
   ```bash
   cp /path/to/this-package/AGENTS.md .
   ```

4. Restart Cursor to load the rules.

5. Verify: Press Cmd+Shift+P → "Cursor: Rules for AI" → you should see all 4 files.

## How the Rules Load (Token Budget)

| File | When it loads | Token cost |
|------|--------------|------------|
| `00-project-context.mdc` | EVERY conversation | ~100 tokens (always) |
| `nextjs-patterns.mdc` | When editing app/ files | ~300 tokens (conditional) |
| `webflow-conversion.mdc` | When AI decides it's relevant | ~350 tokens (on-demand) |
| `performance.mdc` | When AI decides it's relevant | ~250 tokens (on-demand) |

Typical conversation uses ~400 tokens on rules (context + patterns).
Maximum (all rules active): ~1,000 tokens — well within budget.

## Why AGENTS.md?

AGENTS.md is a cross-tool standard (Linux Foundation). Unlike .mdc files:
- Works in Cursor, Claude Code, VS Code Copilot, Codex, Gemini CLI
- Simple markdown, no frontmatter
- Always loaded entirely (no conditional activation)
- Contains the full project overview any AI tool needs

Use BOTH: AGENTS.md for universal context, .mdc files for Cursor-specific optimization.

## Customization

### Adding a new project page
Open Cursor chat and say:
```
I have a new Webflow export ZIP for [project name]. 
Help me integrate it following the webflow-conversion rules.
```

### If Cursor ignores a rule
1. Check file extension is `.mdc` (not `.md`)
2. Restart Cursor
3. Verify via Cmd+Shift+P → "Rules for AI"
