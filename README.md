# SpendFlow 💳 ⚡
> **Autonomous Corporate Spend & Vendor Approval Hub**  
> *Product & Tech Assignment for Volopay • Build a business that runs on Claude, with $0 AI costs inside it.*

[![Next.js](https://img.shields.io/badge/Next.js-14.2_App_Router-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![MCP](https://img.shields.io/badge/Protocol-Model_Context_Protocol-purple?style=for-the-badge)](https://modelcontextprotocol.io/)
[![AI Cost](https://img.shields.io/badge/App_AI_Tokens-$0.00-emerald?style=for-the-badge)](#-the-000-ai-cost-thesis)

---

## 🌐 Live Demo & Quick Links

* **Live Web Application**: `https://your-spendflow-app.vercel.app` *(or run locally at `http://localhost:3000`)*
* **Built-in Simulator**: Click **"Simulate"** in the top navbar to trigger live MCP payloads right in the browser with **zero configuration**.
* **Connect Claude Desktop**: Full support for **macOS**, **Windows**, and **Linux** via Model Context Protocol.

---

## 💡 The $0.00 AI Cost Thesis

Most B2B AI SaaS startups suffer from upside-down unit economics: every time a customer runs a prompt, summarizes a contract, or clicks an action, the company pays an expensive token bill to OpenAI or Anthropic.

**SpendFlow inverts this paradigm:**
1. **The customer brings their own Claude subscription** (Claude Pro, Team, or Enterprise).
2. The customer connects Claude to SpendFlow using the open **Model Context Protocol (MCP)**.
3. **Claude performs 100% of the cognitive labor**: parsing messy vendor agreements, calculating renewal schedules, extracting cost caps, and structuring finance proposals—at **$0 cost to us**.
4. **SpendFlow handles enterprise state and governance**: persistent web ledger, department budget cap enforcement, team collaboration, finance approval gates, and immutable audit logs.
5. **Our AI Cost per Customer = $0.00**. We only pay standard web hosting costs, achieving **>95% gross margins**.

---

## 🚫 Assignment Constraints Checklist

| Requirement | Implementation | Status |
| :--- | :--- | :---: |
| **Not a website builder** | B2B Spend management, procurement & AP automation platform | ✅ PASS |
| **Not an online shop** | Corporate procurement & finance governance hub | ✅ PASS |
| **$0 AI costs inside the app** | Zero LLM API keys (`OPENAI_API_KEY`, Anthropic SDK) inside SpendFlow | ✅ PASS |
| **Runs from Claude** | First-class MCP server exposing structured procurement tools to Claude | ✅ PASS |
| **Human-in-the-Loop** | Finance admins can inspect, edit amounts/caps, approve/reject, and audit changes | ✅ PASS |
| **High Willingness to Pay** | Companies pay $50–$250/mo for spend control (Ramp, Vendr, Zip, Spendesk) | ✅ PASS |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Customer's Claude Client                  │
│             (Claude Desktop / Claude Code / Web)            │
│         • Reads unstructured contracts, quotes & terms      │
│         • Paid by customer's existing Claude plan           │
│         • Reasons & structures procurement parameters       │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               │ Model Context Protocol (stdio / JSON-RPC)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 SpendFlow MCP Server Bridge                 │
│                      (`mcp-server.js`)                      │
│   Exposes 4 Core Tools:                                     │
│   • create_vendor_spend    • get_spend_dashboard            │
│   • list_spend_requests    • update_spend_status            │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               │ HTTPS / REST API
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 SpendFlow Web Application                   │
│             (Next.js 14 App Router + Tailwind)              │
│   • Live Financial Metrics Bento Cards                      │
│   • Real-Time Department Budget Guardrails                  │
│   • Corporate Spend Ledger & Filterable Tabs                │
│   • Slide-over In-Place Human Editor & Audit History        │
│   • Woday-Inspired Minimalist Monochrome Aesthetic          │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚡ How Interviewers Can Demo This

You have two simple ways to evaluate SpendFlow:

### Option A: Instant 1-Click Browser Demo (Zero Setup)
1. Open the web application.
2. In the top navigation bar, click **"Simulate"**.
3. Select any realistic corporate scenario (e.g., *Datadog APM*, *Figma Enterprise Seats*, or *AWS Scale*).
4. Click **"Run Simulation"**: Watch Claude's structured MCP tool payload validate department budgets, enforce spending caps, and create live entries on the ledger with a full audit log.

---

### Option B: Connect Your Own Claude Desktop (2 Minutes)

You can connect your own Claude Desktop directly to the SpendFlow MCP server on any operating system.

#### 1. Open your Claude Desktop configuration:
* **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
* **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
* **Linux**: `~/.config/Claude/claude_desktop_config.json`

#### 2. Add the SpendFlow server:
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
*(Note: If testing against a live Vercel deployment, replace `"http://localhost:3000"` with your Vercel URL!)*

#### 3. Restart Claude Desktop
You will see the hammer icon (🔨) appear in Claude with SpendFlow's tools ready!

---

## 🧪 Try These Prompts in Claude

Once connected to Claude, test the system with natural, unstructured prompts:

### Scenario 1: New DevOps Tooling
> *"Hey Claude, please log a new vendor subscription for Datadog: $2,400 monthly for Engineering under Alex Chen, renewal on the 15th, spend limit $3,000 for APM and logs."*

### Scenario 2: Design Seat Expansion
> *"We want to approve 25 Figma Enterprise seats for the Design team: $1,500/month owned by Maya Patel, renewal Dec 10, spend limit $1,800."*

### Scenario 3: Infrastructure Cap Check
> *"Create a spend approval for Snowflake compute credits: $3,800 monthly for Engineering under Sarah Miller. Also show me our current department budget health."*

**What Claude & SpendFlow do:**
1. Claude parses vendor, amount, frequency, department, owner, renewal date, and limit.
2. Claude calls `create_vendor_spend` via MCP.
3. SpendFlow checks department budget headroom (e.g. Engineering $35,000 cap).
4. SpendFlow records the transaction with status `pending`, generates a unique request ID (e.g., `req-847291`), and timestamps the initial audit log.
5. The request instantly appears on the live SpendFlow web ledger.

---

## 🛠️ MCP Tool Reference

| Tool Name | Parameters | Purpose |
| :--- | :--- | :--- |
| `create_vendor_spend` | `vendorName`, `category`, `amount`, `currency`, `frequency`, `department`, `owner`, `spendLimit`, `renewalDate`, `description` | Extracts structured procurement details and logs a new spend approval request. |
| `get_spend_dashboard` | *(none)* | Returns real-time metrics: monthly spend, active subscriptions, pending approvals, and budget headroom by department. |
| `list_spend_requests` | `department?`, `status?`, `limit?` | Fetches historical and active corporate spend requests with filtering. |
| `update_spend_status` | `id`, `status` (`approved` \| `under_review` \| `rejected`), `notes?` | Allows Claude or finance admins to adjust the approval status of an existing request. |

---

## ✏️ Human-in-the-Loop Governance

SpendFlow guarantees that AI never makes unchecked financial commitments:

1. **Live Review**: Finance admins review requests created by Claude (tagged with the `Claude MCP` badge).
2. **In-Place Editor**: Admins can adjust spend limits, change owners, reassign departments, or modify renewal dates.
3. **Approval Gates**: One-click quick status toggles (`Approve`, `Under Review`, `Reject`).
4. **Chronological Audit Trail**: Every modification is immutably logged with timestamp, actor, and explanatory notes:
   - *"Created via Claude MCP by Claude Assistant"*
   - *"Edited by Finance Admin: spend limit changed to $2,800, status changed to approved"*

---

## 💻 Local Development

### Prerequisites
* Node.js 18.x or later
* npm / pnpm / yarn

### Steps
```bash
# 1. Clone the repository
git clone https://github.com/your-username/spendflow.git
cd spendflow

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
http://localhost:3000
```

### Production Build
```bash
npm run build
npm run start
```

---

## 🚢 Deploying to Vercel (1 Minute)

1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Select your `spendflow` GitHub repository.
4. Click **Deploy**. Vercel will build and deploy the Next.js App Router app and serverless APIs automatically.
5. *(Optional)* Update your Claude Desktop `SPENDFLOW_URL` environment variable to point to your new `.vercel.app` domain.

---

## 📈 Business Model & Unit Economics

| Metric | Projection | Rationale |
| :--- | :--- | :--- |
| **App AI Cost per Customer** | **$0.00** | Customer brings their own Claude / Anthropic subscription |
| **Server Hosting Cost** | ~$5 / month | Standard serverless Next.js + edge storage |
| **Pricing Tiers** | **$49/mo** (Starter)<br>**$149/mo** (Growth) | Unlimited spend requests, 6 department budgets, MCP integration |
| **Gross Margin** | **> 95%** | Pure software economics without LLM token burn |
| **Target Customers** | High-growth startups & SMEs | Founders, Finance Leads, and Heads of Ops managing SaaS sprawl |
| **Year 1 Target** | $120,000 ARR | 100 paying companies at $99/mo blended average |
| **Year 3 Target** | $1.8M ARR | 1,000 companies + virtual corporate card integration with Volopay |

---

## 📄 License

This project was built for the **Volopay Product & Tech Assignment**. Open sourced under the [MIT License](LICENSE).
