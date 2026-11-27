# SpendFlow 💳 ⚡
> **Product & Tech Assignment for Volopay**  
> *Build a business that runs on Claude, with no AI inside it.*

SpendFlow is an **AI-Assisted Corporate Spend & Vendor Approval Hub**. It transforms unstructured conversations, vendor quotes, and contract terms into real-time corporate spend requests, budget guardrails, and finance approval workflows.

---

## 💡 The Core Thesis: $0 AI SaaS

Most AI SaaS applications pay high token fees to OpenAI or Anthropic every time a customer clicks a button, destroying unit economics.

**SpendFlow flips the model:**
1. **The customer already pays for Claude** (Pro, Team, or Enterprise).
2. The customer connects Claude to SpendFlow via **Model Context Protocol (MCP)**.
3. **Claude does 100% of the thinking and writing**: parsing vendor PDFs, calculating renewal schedules, extracting contract limits, and structuring line items.
4. **SpendFlow does everything else**: persistent storage, department budget enforcement, live web hosting, team collaboration, human editing, and finance approvals.
5. **Our AI Costs = $0.00**. We only pay standard web hosting costs.

---

## 🚫 Explicit Constraints Adherence

- ❌ **Not a website builder**
- ❌ **Not an online shop**
- ✅ **Zero AI inside the app**: No `OPENAI_API_KEY`, no Anthropic SDK, no LLM calls inside SpendFlow.
- ✅ **Runs from Claude**: Users type natural prompts in Claude Desktop, and structured requests are created in SpendFlow via MCP.
- ✅ **Human-in-the-Loop**: Finance admins can open SpendFlow, review Claude's created entries, edit amounts, limits, renewal dates, and status, and view a complete chronological audit trail.
- ✅ **High Willingness to Pay**: Startups and SMEs pay $50–$250/mo for spend control and procurement software (e.g. Ramp, Vendr, Zip, Spendesk).

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────┐
│  Claude (Desktop / Web)                      │
│  - Paid by the customer's Claude plan        │
│  - Reads quotes, extracts data, reasons      │
└──────────────────────┬───────────────────────┘
                       │ Model Context Protocol (MCP)
                       ▼
┌──────────────────────────────────────────────┐
│  SpendFlow MCP Bridge (`mcp-server.js`)      │
│  - Tools: `create_vendor_spend`,             │
│    `get_spend_dashboard`, `list_requests`   │
└──────────────────────┬───────────────────────┘
                       │ JSON-RPC / HTTP
                       ▼
┌──────────────────────────────────────────────┐
│  SpendFlow Web Application (Next.js 14)       │
│  - Live Dashboard                            │
│  - Department Budget Meters                  │
│  - Request Table & Quick Approval Actions    │
│  - In-Place Human Editor & Audit Trail       │
│  - Persistent Database (Zero AI Tokens)      │
└──────────────────────────────────────────────┘
```

---

## 🚀 Quick Start (Running Locally)

### 1. Install dependencies & build
```bash
npm install
npm run build
npm start
```
The app will be running at `http://localhost:3000`.

### 2. Connect Claude Desktop (1 Minute)
Add SpendFlow to your `claude_desktop_config.json`:

* **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
* **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "spendflow": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/volo/mcp-server.js"],
      "env": {
        "SPENDFLOW_URL": "http://localhost:3000"
      }
    }
  }
}
```

Restart Claude Desktop. The hammer icon 🔨 in Claude will now display SpendFlow tools!

---

## 🧪 Testing with Claude

Type any of the following natural prompts into Claude Desktop:

### Prompt 1: New DevOps Subscription
> *"Hey Claude, log a new vendor subscription for Datadog: $2,400 monthly for Engineering under Alex Chen, renewal on the 15th, spend limit $3,000 for APM and logs."*

### Prompt 2: Design Tooling Procurement
> *"We want to approve 25 Figma Enterprise seats for Design team: $1,500/month owned by Maya Patel, renewal Dec 10, spend limit $1,800."*

### Prompt 3: Cloud Infrastructure Scale
> *"Create a spend approval for Snowflake compute credits: $3,800 monthly for Engineering under Sarah Miller."*

**What happens:**
1. Claude parses the vendor name, cost, cadence, department, owner, spend cap, and justification.
2. Claude calls `create_vendor_spend`.
3. Claude responds with the confirmation and direct link to SpendFlow.
4. The request immediately appears live on the SpendFlow dashboard with status **Pending Finance Approval**.

---

## ✏️ Human Modification & Audit Trail

1. Open `http://localhost:3000`.
2. Locate the newly created request (tagged with the **Claude MCP** badge).
3. Click **"Edit & Audit"**.
4. Change any field: adjust the spend limit, reassign department, or toggle status to **Approved**, **Under Review**, or **Rejected**.
5. View the **Audit Trail** showing the exact history:
   - *"Created via Claude MCP by Claude Assistant"*
   - *"Edited by Finance Admin: spend limit changed to $2,800, status changed to approved"*

---

## 💰 Business Model & Unit Economics

| Metric | Projection | Rationale |
| :--- | :--- | :--- |
| **App AI Cost per Customer** | **$0.00** | Customer brings their own Claude / Anthropic subscription |
| **Hosting Cost** | ~$5 / mo | Standard serverless Next.js + database |
| **Pricing** | $49 / mo (Starter)<br>$149 / mo (Growth) | Unlimited spend requests, 5 department budgets, Slack/MCP sync |
| **Gross Margin** | **> 95%** | Pure software economics without LLM token burn |
| **First 100 Customers** | YC founder Slack communities, LinkedIn B2B finance outreach, product directories | Target early-stage VP Finance and Head of Ops struggling with SaaS sprawl |
| **Year 1 Target** | $120,000 ARR (100 companies @ $99/mo avg) | Focus on high NPS and retention |
| **Year 3 Target** | $1.8M ARR (1,000 companies + Enterprise tier) | Multi-entity budgets, ERP auto-sync, virtual card issuance integration (partnering with fintechs like Volopay) |
