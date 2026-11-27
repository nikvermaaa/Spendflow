# SpendFlow — 5-Minute Video Pitch Script & Prep

> **Aligned with Volopay Product & Tech Assignment (Page 2 Rubric)**  
> Total duration: 5 minutes maximum.

---

### Segment 1: Who You Are (45 seconds)
* **Goal:** Introduce yourself as the founder and establish your background.
* **Talking Points:**
  - *"Hi Volopay team, I'm [Your Name]. I'm a full-stack engineer and product builder with experience developing modern web applications, scalable APIs, and fintech workflows."*
  - *"I've worked on [mention your background: e.g., Next.js, TypeScript, API architectures, distributed systems, or SaaS products]."*
  - *"I built SpendFlow to solve a real financial headache that every high-growth startup faces: uncontrolled SaaS spend and disconnected procurement forms."*

---

### Segment 2: Your Best Work (30 seconds)
* **Goal:** Highlight one notable project or accomplishment with numbers / proof.
* **Talking Points:**
  - *"One of my proudest projects was [Your Project Name], where I [describe what you built: e.g., scaled a real-time web platform to X users, reduced API latency by Y%, or built a fintech integration that processed Z transactions]."*
  - *"What that taught me was that great software isn't about bloated features—it's about stripping away friction and delivering instant value to the user."*

---

### Segment 3: Why This Business Will Win (1 minute)
* **Goal:** Who is it for? What problem does it solve? Why do people need your app, and not just Claude?
* **Talking Points:**
  - **Who it is for:** *"SpendFlow is built for startup founders, finance managers, and department heads at companies with 20 to 500 employees."*
  - **The Problem:** *"Whenever someone wants to buy a tool—like Figma, AWS, or Datadog—they hate filling out clunky 15-field internal procurement forms. So things get purchased on personal cards, renewal dates get missed, and department budgets get blown."*
  - **Why not just Claude?**
    - *"Claude is brilliant at reading a messy contract PDF or Slack chat and understanding the numbers. But Claude alone has no state. Once you close the chat, the contract is forgotten. Claude can't enforce a \$35,000 engineering budget, can't provide a shared ledger for the VP of Finance to review, and can't send automated renewal alerts."*
    - *"SpendFlow turns Claude into the conversational input layer, while our app provides the persistent ledger, department budget guardrails, and audit trail."*

---

### Segment 4: Live Demo (2 minutes)
* **Goal:** Type a request in Claude, show it appear in SpendFlow, then edit it.
* **Demo Sequence:**
  1. **Show Claude Desktop:**
     - Open Claude with SpendFlow MCP enabled.
     - Type prompt:
       > *"Hey Claude, we need to approve a new contract for Datadog: \$2,400 monthly for Engineering under Alex Chen, renewal on Dec 15th, spend cap \$3,000 for APM monitoring."*
     - Show Claude invoking `create_vendor_spend` and returning the SpendFlow confirmation link.
  2. **Switch to SpendFlow Dashboard:**
     - Show the newly created Datadog request appearing in the table with the `Claude MCP` badge.
     - Show the Engineering Department budget meter updating in real-time.
  3. **Show Human Editing & Modification:**
     - Click **"Edit & Audit"** on the Datadog record.
     - Change the spend limit from \$3,000 to \$2,800.
     - Change status from `Pending` to `Approved`.
     - Add a note: *"Approved per Q4 infrastructure budget review."*
     - Click Save.
  4. **Highlight the Audit Trail:**
     - Show the chronological log: *"Created via Claude MCP"* → *"Edited by Finance Admin: limit changed to \$2,800, status approved"*.
     - Point out: **\$0 in AI API costs**.

---

### Segment 5: The Money (45 seconds)
* **Goal:** Unit economics, pricing, customer acquisition, and 1-year / 3-year vision.
* **Talking Points:**
  - **Cost to run per customer:** *"Essentially \$0.00 in AI costs. The customer brings their own Claude subscription. My only cost is serverless web hosting (~cents per customer)."*
  - **Pricing:** *"\$49/month for startups (up to 20 vendors), \$149/month for growth companies (unlimited vendors + multi-department budgets)."*
  - **First 100 Customers:** *"Direct outreach to YC & startup founder communities, LinkedIn outreach to early-stage Finance Ops leads, and product directory launches (Product Hunt, MCP server directories)."*
  - **1 Year vs 3 Years:**
    - *"Year 1: 100 paying customers, reaching \$120k ARR with >95% gross margin."*
    - *"Year 3: \$1.8M ARR by expanding into automated ERP reconciliation (Xero, QuickBooks) and integrating corporate card issuance through fintech platforms like Volopay."*
