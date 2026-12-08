# Workspace Skills

Place your custom Antigravity skills inside this directory.

Each skill must live in its own subfolder containing a `SKILL.md` file with YAML frontmatter:

```text
.agents/skills/
└── my-skill-name/
    ├── SKILL.md          # Required: instructions with name & description frontmatter
    ├── scripts/          # Optional: helper scripts
    ├── references/       # Optional: reference docs
    └── resources/        # Optional: templates or assets
```

Example `SKILL.md`:

```markdown
---
name: my-skill-name
description: Describe what this skill does and when the agent should use it.
---

# My Skill Name

Step-by-step instructions for the agent.
```
