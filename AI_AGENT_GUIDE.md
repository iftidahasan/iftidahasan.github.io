# 🤖 AI-Agent-Friendly Repository Guide

A reusable pattern to make any repo efficient for AI agents to work with. Follow these conventions to minimize token consumption and maximize productivity.

## 📋 **Core Principles**

1. **Data First** - Keep logic in data files, not scattered across components
2. **Concise Documentation** - README should be scannable, not tutorial-length
3. **Consistent Structure** - Predictable file locations and export formats
4. **Token-Efficient Code** - Remove redundant comments, verbose descriptions

## 🛠️ **Required Files Structure**

```
your-repo/
├── README.md              # Token-efficient overview (see format below)
├── package.json
├── src/
│   ├── data/              # ALL dynamic data goes here
│   │   ├── personalInfo.js
│   │   ├── skills.js
│   │   ├── projects.js
│   │   └── experience.js
│   ├── components/        # Presentational components only
│   └── index.jsx          # Entry point (minimal imports)
└── vite.config.js
```

## 📄 **README.md Template** (≈30 lines max)

```markdown
# Project Name

One sentence description.

## Quickstart

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Data Structure

Key files in `src/data/`:
- `personalInfo.js` — Name, contact, social links
- `skills.js` — Categories and skill lists
- `projects.js` — Project entries (see format below)
- `experience.js` — Work history

## Skills

See `skills.js` for category structure.

## Projects

See `projects.js` array format.

## Deploy

```bash
npm run deploy   # Whatever your deploy script is
```
```

## 💾 **Data File Format Standards**

### `personalInfo.js`
```javascript
export const personalInfo = {
  name: "Your Name",
  role: "Your Role",
  email: "you@example.com",
  github: "https://github.com/username",
  // Keep it minimal - only what's needed
};
```

### `skills.js`
```javascript
export const skillCategories = [
  {
    title: "Category Name",
    skills: ["skill1", "skill2", "skill3"],
  },
  // One category per object
];
```

### `projects.js`
```javascript
export const projects = [
  {
    id: 1,
    title: "Project Name",
    category: "category",      // e.g., web, app, system
    description: "Brief description (1 sentence)",
    tech: ["tech1", "tech2"],  // Tech stack
    github: "https://github.com/url",
    // OPTIONAL: color, demo, screenshots (keep concise)
  },
];
```

### `experience.js`
```javascript
export const experience = [
  {
    role: "Job Title",
    company: "Company Name",
    period: "Start – End",
    highlights: ["bullet1", "bullet2"], // 2-3 key points max
  },
];
```

## 🎯 **Component Conventions**

### ✅ **DO**
- Import data from `../data/...`
- Use data in JSX via `{/* from data */}`
- Keep components presentational (no logic)
- Export data objects as named exports

### ❌ **DON'T**
- Hard-code values in components
- Include long descriptive paragraphs in code
- Mix logic with presentation
- Use inline styles (prefer Tailwind classes from config)

## 📊 **Token Savings Examples**

| Anti-Pattern | Token Cost | AI-Friendly Alternative |
|-------------|------------|----------------------|
| `description: "Very long paragraph..."` | 50+ tokens | `description: "Brief description."` |
| Verbose README with features list | 200+ tokens | 30-token Quickstart + Data Structure section |
| Components with inline logic | Variable | Data-driven components |
| Redundant comments // "renders header" | 10+ tokens per file | Remove or make meaningful |

## 🚀 **Quick Implementation**

1. **Move all data** out of components into `src/data/` files
2. **Rewrite README** using the template above
3. **Standardize exports** - use same object shapes
4. **Update components** to import from data files
5. **Test** - run `npm run dev` and verify AI can parse structure

## 💡 **Pro Tips**

- **One data file = one source of truth**
- **Descriptions ≤ 2 sentences** (AI truncates longer)
- **Use consistent key names** across all projects (`title`, `category`, `tech`, `github`)
- **Keep skills as flat arrays** within categories
- **Avoid nested objects** unless absolutely necessary

## 🔄 **When to Update**

Update data files when:
- Adding/removing projects or skills
- Changing contact info
- Updating tech stack
- New experiences added

Don't update README for minor changes - just update the data file and rebuild.

---
*Follow this pattern and any AI agent (including me) can work efficiently on your repo without token waste or frustration.*
