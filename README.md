# SignalCraft MCP Server — 6-Platform AI Video Trend Radar & Micro-Niche Finder

[![Hosted MCP Endpoint](https://img.shields.io/badge/MCP-https%3A%2F%2Fniqivo.top%2Fapi%2Fmcp-10b981)](https://niqivo.top/mcp)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20Free-10b981)](https://chromewebstore.google.com/detail/ifhgfolcdnmloemblhefciajnhkgbbco)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Connect **SignalCraft** (`https://niqivo.top`) directly into **Claude Desktop, Claude Code, Cursor, Windsurf, ChatGPT, or any MCP-compatible AI agent** to discover live breakout AI video micro-niches across **YouTube, TikTok, Bilibili, Douyin, Xiaohongshu & X** — complete with **CN-to-Global cross-region arbitrage gaps**, **estimated RPM benchmarks**, **16 viral micro-niche playbooks**, and **1-click first-frame prompt reverse-engineering**.

> **Free Tier requires ZERO API keys.** Just connect to `https://niqivo.top/api/mcp` and start querying live breakout AI video trends immediately.

---

## Hosted Streamable HTTP Endpoint (Recommended — Zero Local Install)

**Endpoint URL:** `https://niqivo.top/api/mcp`  
**Interactive Docs:** `https://niqivo.top/mcp`  
**Live Web Radar:** `https://niqivo.top/app/intelligence`

### Claude Code (1-Line Setup)
```bash
claude mcp add --transport http signalcraft https://niqivo.top/api/mcp
```

### Cursor / Windsurf / Claude Desktop (`mcp.json`)
```json
{
  "mcpServers": {
    "signalcraft": {
      "url": "https://niqivo.top/api/mcp"
    }
  }
}
```

### Stdio Bridge (Local Node.js / Docker / Smithery)
```json
{
  "mcpServers": {
    "signalcraft": {
      "command": "node",
      "args": ["./bin/signalcraft-mcp.mjs"]
    }
  }
}
```

### Unlock Pro Tools (Optional)
Upgrade to SignalCraft Pro ($9/mo) at [niqivo.top/pricing](https://niqivo.top/pricing) and pass your Bearer token to unlock full 8+ live niches, complete 6-platform CN↔Global arbitrage gaps, and `reverse_engineer_prompt`:
```json
{
  "mcpServers": {
    "signalcraft": {
      "url": "https://niqivo.top/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_SIGNALCRAFT_PRO_TOKEN"
      }
    }
  }
}
```

---

## Available MCP Tools (4 Tools)

| Tool | Tier | Description |
| :--- | :--- | :--- |
| `get_trending_ai_niches` | Free (Top 3) / Pro (8+) | Fetches live breakout AI video micro-niches across 6 platforms with competition scores (`BLUE_OCEAN` / `DIFFERENTIATE` / `CROWDED`), peak views, and estimated Shorts & Long-form RPM. |
| `get_cross_region_gaps` | Free (Top 2) / Pro (All) | Surfaces **CN-to-Global** and **Global-to-CN** arbitrage niches blowing up on Douyin/Xiaohongshu/Bilibili 2–4 weeks before hitting English YouTube Shorts & TikTok. |
| `get_niche_playbook` | **100% Free** | Returns the viral hook formula, 3 ready-to-shoot starter episodes, estimated RPM, pitfalls, and copy-ready English first-frame prompt for any of our 16 curated AI video micro-niches (`glass-fruit`, `miniature`, `veggies`, `cat`, `folklore`, `history`, etc.). |
| `reverse_engineer_prompt` | Pro | Turns any viral video title or concept into a 3-second visual breakdown, English First-Frame Image Prompt, Motion Prompt, and 3 remix angles. |

---

## Example Prompts to Ask Claude / Cursor

- *"Use SignalCraft to find today's top blue-ocean AI video micro-niches and compare their estimated RPM."*
- *"Check SignalCraft cross-region gaps: what AI video formats are trending in China that haven't saturated English YouTube Shorts yet?"*
- *"Get the full SignalCraft playbook and starter image prompt for Glass Fruit Cutting ASMR."*

---

## Ecosystem Links

- **Live 6-Platform AI Radar**: https://niqivo.top/app/intelligence
- **16 AI Video Micro-Niche Playbooks (EN / ZH)**: https://niqivo.top/en/ai-niches
- **Official Chrome Web Store Extension (Free)**: https://chromewebstore.google.com/detail/ifhgfolcdnmloemblhefciajnhkgbbco
- **niqivoAI Desktop Studio Download**: https://niqivo.top/download
- **35% Recurring Creator Affiliate Program**: https://niqivo.top/affiliates
- **Support**: panweimate@gmail.com
