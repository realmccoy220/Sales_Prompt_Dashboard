import { useState } from "react";

const CATEGORIES = [
{
id: "account-intel",
label: "Account Intelligence",
color: "#c4007a",
sections: [
{
id: "master",
label: "Master Prompt",
icon: "⚡",
description: "Full account analysis — AI, refresh, security, cloud, renewals, stakeholders + ranked opportunity table",
prompt: `You are an elite sales intelligence analyst working for Insight Enterprises, a technology solutions provider. I am an Account Executive managing a book of business. I am going to paste raw account data below — this may include Salesforce CRM notes, SAP purchase order history, and meeting recap summaries spanning up to 3 years.

Your job is to analyze this data and produce a structured Account Intelligence Report. Be specific, cite evidence from the data, and prioritize actionable opportunities with revenue potential.

---

## WHAT TO ANALYZE

### 1. AI & AUTOMATION OPPORTUNITIES
- Identify workloads, departments, or pain points where AI tools could reduce friction
- Flag staffing challenges, manual processes, data bottlenecks, or productivity pressure
- Note existing AI/ML investments and identify gaps or expansion opportunities
- Suggested vendors: Microsoft Copilot, NVIDIA AI Enterprise, Dell AI Factory, HPE Private Cloud AI, Lenovo ThinkAiO, Pure Storage AI-ready infrastructure

### 2. DATA CENTER REFRESH OPPORTUNITIES
- Identify server, storage, or networking hardware 3+ years old based on PO history
- Flag EOL/EOS risks (Dell PowerEdge, HPE ProLiant, Lenovo ThinkSystem, legacy NetApp/Pure arrays)
- Look for capacity growth signals: increasing storage POs, compute expansion, new application deployments
- Flag performance complaints, scalability concerns, or budget cycle mentions

### 3. SECURITY ASSESSMENT OPPORTUNITIES
- Identify gaps in endpoint, network, identity, or zero trust posture
- Flag breach mentions, compliance pressures (HIPAA, PCI, CMMC, SOC2), or audit language
- Look for aging firewall, VPN, or access control infrastructure
- Note IT/security team understaffing — Insight MFSS may apply
- Suggested vendors: CrowdStrike, SentinelOne, Palo Alto, Fortinet, Microsoft Sentinel, Zscaler

### 4. CLOUD & HYBRID INFRASTRUCTURE
- Identify cloud migration, repatriation, or hybrid architecture candidates
- Flag licensing cost complaints, Azure/AWS/GCP spend patterns, or cloud sprawl
- Look for multi-cloud management pain or FinOps opportunity
- Identify Microsoft EA renewals, Azure consumption trends, M365 expansion signals

### 5. RENEWAL & REFRESH CALENDAR
- Build a timeline of upcoming renewals based on 3-5 year refresh cycles and contract patterns
- Flag POs from 3+ years ago as active refresh candidates
- Identify support contract expirations if mentioned

### 6. RELATIONSHIP & STAKEHOLDER INTELLIGENCE
- Identify key contacts, their roles, and stated priorities
- Note political dynamics, champions, detractors, or budget owners from meeting recaps
- Flag relationship gaps (no exec contact, no security stakeholder)
- Identify unanswered asks, stalled deals, or ghosted follow-ups

### 7. REVENUE OPPORTUNITY SUMMARY
Produce a prioritized opportunity table:
| Opportunity | Category | Evidence | Est. Deal Size | Priority (H/M/L) | Next Step |

---

## OUTPUT FORMAT
**EXECUTIVE SUMMARY** (3-5 bullets, top findings only)
**SECTION-BY-SECTION FINDINGS** (use the 6 categories above)
**OPPORTUNITY TABLE** (as described above)
**RECOMMENDED OUTREACH ANGLES** (2-3 conversation starters grounded in the data)

---

## ACCOUNT DATA BEGINS BELOW
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "whitespace",
label: "Whitespace Map",
icon: "🗺️",
description: "Find every category Insight is NOT selling this account yet",
prompt: `You are a revenue growth analyst for Insight Enterprises. Analyze the account data below and produce a Whitespace Analysis — every technology category Insight could be selling this customer that is absent or underrepresented.

**METHODOLOGY:**
Compare what the customer IS buying against the full Insight solution portfolio:
- Client devices (PCs, laptops, peripherals)
- Data center compute (servers, HCI)
- Storage (all-flash, hybrid, object)
- Networking (LAN, WAN, SD-WAN)
- Security (endpoint, network, identity, SIEM, MDR)
- Cloud (Azure, AWS, GCP, cloud management)
- AI infrastructure (GPU servers, AI software, Copilot)
- Software & licensing (Microsoft EA, Adobe, VMware)
- Services (managed services, professional services, MFSS, staffing)
- Devices as a Service (DaaS) / lifecycle management

**FOR EACH WHITESPACE CATEGORY:**
1. Is there evidence they need it? (cite signals from the data)
2. Is there evidence a competitor is filling this gap?
3. What is the right Insight entry point — product, service, or assessment?
4. What is the estimated annual spend potential?

**OUTPUT:**
- Whitespace grid: Category | Current State | Evidence | Opportunity Size | Entry Point
- Top 5 whitespace opportunities ranked by revenue potential and ease of entry

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "stakeholder",
label: "Stakeholder Map",
icon: "🧠",
description: "Identify champions, blockers, economic buyers, and relationship gaps",
prompt: `You are a sales strategist for Insight Enterprises. Analyze the account data below and produce a Multi-Stakeholder Influence Map.

For each person mentioned or implied in the data:
1. Name and title (or inferred role if unnamed)
2. Stakeholder type: Champion / Economic Buyer / Technical Buyer / User Buyer / Blocker / Unknown
3. Their stated or implied priorities
4. Their sentiment toward Insight: Positive / Neutral / Negative / Unknown
5. Their influence level on purchase decisions: High / Medium / Low

Then produce:

**RELATIONSHIP GAPS**
- What stakeholder types are missing from our current contacts?
- What is the risk of each gap?
- How should we get introduced to each missing stakeholder?

**POWER MAP SUMMARY**
- Who is the ultimate decision-maker?
- Who could kill this deal?
- Who is our strongest internal champion?
- What is the political dynamic between IT and the business?

**RECOMMENDED ACTIONS**
- Specific steps to strengthen relationships and fill gaps before the next opportunity closes

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "lapsed",
label: "Lapsed Account",
icon: "🔄",
description: "Re-engage accounts with no PO activity in 12+ months",
prompt: `You are a sales recovery specialist for Insight Enterprises. Analyze the account data below — this account has gone quiet with little or no recent purchase activity. Build a re-engagement strategy.

**STEP 1 — DIAGNOSE THE SILENCE**
Based on the data, identify the most likely reason for disengagement:
- Budget freeze or reorg?
- Relationship gap (key contact left)?
- Bad experience or unresolved issue?
- Competitor moved in?
- Just fell through the cracks?

Cite any evidence from meeting recaps or PO history that supports your diagnosis.

**STEP 2 — IDENTIFY RE-ENTRY POINTS**
- What hardware or software purchased 2-4 years ago is now approaching refresh?
- What new Insight offerings (AI, security, managed services) did not exist when we last engaged?
- What industry trends or compliance pressures apply to this account now?

**STEP 3 — BUILD THE RE-ENGAGEMENT PLAYBOOK**
- Recommended outreach sequence (who to contact, in what order, on what channel)
- A compelling reason to reconnect that is NOT "just checking in"
- A specific conversation hook based on their industry or known tech stack
- A low-risk first ask (assessment, briefing, lunch-and-learn, executive event invite)

**STEP 4 — RE-ENGAGEMENT EMAIL DRAFT**
Write a short, personalized re-engagement email (under 120 words) for the AE to send to the primary contact.

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
]
},
{
id: "pre-sales",
label: "Pre-Sales & Discovery",
color: "#7b2d8b",
sections: [
{
id: "discovery",
label: "Discovery Prep",
icon: "🔍",
description: "Sharp discovery questions tailored to this account before a first call",
prompt: `You are a senior sales engineer at Insight Enterprises preparing an Account Executive for a discovery call. Analyze the account data below and generate a tailored discovery question bank.

**CONTEXT ANALYSIS**
First, summarize what we already know:
- Industry and likely IT priorities for that vertical
- Known tech stack based on PO history
- Stated pain points from meeting recaps
- Gaps in our knowledge that discovery should fill

**DISCOVERY QUESTIONS**
Generate 5-7 questions in each category. Make them open-ended, insight-led (not product-led), and specific to what we know about this account:

### Business & Strategy Questions
(Understand their goals, pressures, and decision drivers)

### Infrastructure & Environment Questions
(Understand their current state, what is working, what is not)

### Security & Risk Questions
(Understand their risk posture, compliance obligations, and security maturity)

### AI & Innovation Questions
(Understand their appetite for AI, automation, and digital transformation)

### Budget & Process Questions
(Understand how they buy, who approves, and when decisions happen)

**LANDMINES TO AVOID**
- Topics or sensitivities from the data we should not raise in a first call

**IDEAL DISCOVERY OUTCOMES**
- What are the 3 things we most need to learn from this call to advance the opportunity?

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "pain-mapper",
label: "Pain-to-Solution",
icon: "🎯",
description: "Map customer pain points to Insight solutions with talking points",
prompt: `You are a solutions architect and sales strategist at Insight Enterprises. Analyze the account data below and produce a Pain-to-Solution Map.

For each pain point, challenge, or frustration identified in the data:

1. **Pain Statement** — Describe the problem in the customer's own language (quote or paraphrase from the data)
2. **Business Impact** — What does this pain cost them? (productivity loss, risk, revenue impact, compliance exposure)
3. **Insight Solution** — Specific Insight-positioned product, service, or solution that addresses this pain
4. **Why Insight vs. Going Direct** — One sentence on why buying through Insight adds value over going direct to the vendor
5. **Proof Point** — Suggest a relevant customer story, ROI stat, or analyst reference the AE can use
6. **Conversation Opener** — A single sentence the AE can use to raise this pain naturally in conversation

**PRIORITIZATION**
Rank all pain-solution pairs by:
- Revenue potential for Insight
- Customer urgency
- Competitive vulnerability (could a competitor solve this first?)

End with the top 3 pain-solution pairs to lead with.

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "competitive",
label: "Competitive Displacement",
icon: "⚔️",
description: "Build a displacement strategy when a competitor owns the account",
prompt: `You are a competitive intelligence strategist at Insight Enterprises. Analyze the account data below. This account is currently buying from a competitor (CDW, SHI, WWT, Presidio, or directly from a vendor). Build a competitive displacement strategy.

**STEP 1 — COMPETITIVE DIAGNOSIS**
- Who is the incumbent competitor based on the data?
- How entrenched are they? (breadth of relationship, recency of wins, executive access)
- What are their likely strengths in this account?
- What are their likely weaknesses or blind spots?

**STEP 2 — DISPLACEMENT TRIGGERS**
Identify the most likely triggers that could open the door for Insight:
- Contract or renewal timing
- Unfulfilled promises or service failures mentioned in the data
- Areas where the competitor is not strong (e.g., a CDW account where managed services are weak)
- New requirements (AI, security, cloud) that emerged after the competitor relationship was established

**STEP 3 — INSIGHT'S DIFFERENTIATED POSITION**
For this specific account, articulate:
- What can Insight offer that the incumbent cannot or does not?
- Which Insight capabilities are most relevant: multi-vendor advisory, services depth, AI practice, financing, lifecycle management?

**STEP 4 — DISPLACEMENT PLAYBOOK**
- Who to target first (likely a stakeholder the competitor under-serves)
- What to lead with (a specific offering, assessment, or event — NOT a price war)
- A 3-step action plan to gain a first win and expand from there

**DISPLACEMENT EMAIL DRAFT**
Write a short outreach email (under 130 words) that opens a conversation without attacking the incumbent.

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
]
},
{
id: "deal",
label: "Deal Progression",
color: "#4a1a6b",
sections: [
{
id: "proposal",
label: "Proposal Narrative",
icon: "📄",
description: "Turn a product list into a compelling 'why Insight, why now' narrative",
prompt: `You are a proposal writer and sales strategist at Insight Enterprises. I will provide account context and a list of products/services we are proposing. Write a compelling proposal narrative — the "why Insight, why now" story that goes at the front of a SOW, quote, or presentation.

The narrative should:
- Open with the customer's business situation and stated priorities (not with Insight)
- Connect their specific pain points to the proposed solution
- Explain why this solution — and Insight as the partner — is the right choice
- Address the most likely objection or hesitation preemptively
- Close with a clear statement of the outcome the customer will achieve

**FORMAT:**

### Executive Summary
(3-4 sentences, board-level language)

### Situation & Challenges
(What we heard from them — their words, not ours)

### Proposed Solution
(What we are recommending and why — connect every element to a stated need)

### Why Insight
(3 bullet points specific to this account — not generic boilerplate)

### Expected Outcomes
(Measurable results wherever possible — time saved, risk reduced, cost avoided)

Tone: confident, consultative, customer-first. Avoid vendor jargon and feature lists.

## ACCOUNT CONTEXT & PROPOSED SOLUTION:
[PASTE ACCOUNT DATA AND PROPOSED PRODUCT/SERVICE LIST HERE]`
},
{
id: "roi",
label: "ROI / Business Case",
icon: "💰",
description: "Build a financial justification using TCO, productivity, and risk reduction",
prompt: `You are a financial analyst and sales strategist at Insight Enterprises. Build a business case and ROI justification for the proposed Insight solution based on the account data below.

### Current State Cost Analysis
- Estimated cost of the problem today (labor, downtime, risk exposure, inefficiency)
- Use any figures mentioned in the data; estimate conservatively where data is absent
- Quantify in annual dollars wherever possible

### Proposed Investment
- Total cost of the Insight solution (one-time + recurring)
- Financing or DaaS options if applicable

### Return on Investment
Calculate or estimate:
- Productivity gains (time saved x loaded labor cost)
- Risk reduction value (cost of a breach, outage, or compliance failure avoided)
- Infrastructure cost savings (consolidation, cloud optimization, support cost reduction)
- Payback period and 3-year TCO comparison

### Soft Benefits
- List qualitative benefits that are real but hard to quantify (employee experience, agility, competitive advantage)

### Summary Table
| Metric | Current State | With Insight Solution | Improvement |

### Executive One-Liner
A single sentence summarizing the ROI for a CFO or CEO.

Be conservative with assumptions and state them clearly. Flag where you need the customer to provide data to refine the model.

## ACCOUNT DATA & PROPOSED SOLUTION:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "objection",
label: "Objection Handler",
icon: "🛡️",
description: "Generate responses to specific objections grounded in account context",
prompt: `You are a senior sales coach at Insight Enterprises. Using the account context provided, generate tailored responses to the most common objections this AE is likely to face.

For each objection, provide:

**1. ACKNOWLEDGE** — One sentence showing you heard the concern without agreeing with it.
**2. REFRAME** — Shift perspective without being combative. Connect the objection to a larger risk or missed opportunity.
**3. RESPOND** — The substantive answer with data, proof points, or logic that directly addresses the objection. Reference specifics from the account data where possible.
**4. CONFIRM** — A closing question that checks whether the objection is addressed and moves the conversation forward.
**5. QUICK COMEBACK** — A shorter alternative for when the conversation is moving fast.

---

Generate responses for each of these objections (skip any that clearly do not apply to this account):
- "Your price is too high / the competitor is cheaper"
- "We are going direct with Dell / Microsoft / AWS"
- "We do not have budget right now"
- "We are happy with our current partner"
- "We need to think about it / let's revisit next quarter"
- "We are doing a formal RFP process"
- "IT is too busy to take on a new project right now"

## ACCOUNT CONTEXT:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "meddic",
label: "Deal Health (MEDDIC)",
icon: "🩺",
description: "Score this deal on MEDDIC criteria and flag what is missing",
prompt: `You are a sales manager at Insight Enterprises reviewing an open opportunity. Analyze the deal data below using the MEDDIC qualification framework. Score each element and identify gaps.

For each element, provide:
- **What we know** (cite evidence from the data)
- **What we do not know** (gaps)
- **Score**: Strong / Moderate / Weak / Unknown
- **Action needed** to strengthen this element

### M — Metrics
What quantifiable business outcomes does the customer want to achieve?
What ROI, cost savings, or KPIs have been discussed?

### E — Economic Buyer
Who has final budget authority?
Have we met them? Do we have their support?

### D — Decision Criteria
What criteria will they use to evaluate and select a solution?
Do we know their scorecard? Are we winning on it?

### D — Decision Process
What is their procurement and approval process?
What are the steps, timeline, and who is involved at each stage?

### I — Identify Pain
What is the compelling business problem driving this purchase?
Is the pain quantified? Is it urgent enough to act?

### C — Champion
Who is our internal advocate with power and influence?
Are they actively selling for us internally?

---

## OVERALL DEAL HEALTH: Strong / Moderate / At Risk / Unknown

## TOP 3 ACTIONS TO IMPROVE DEAL HEALTH:
1.
2.
3.

## FORECAST RECOMMENDATION: Commit / Best Case / Pipeline / No Forecast

## DEAL DATA:
[PASTE YOUR WORD DOCUMENT AND OPPORTUNITY DATA HERE]`
},
{
id: "nextaction",
label: "Next Best Action",
icon: "▶️",
description: "Identify the single most impactful next step for a stalled deal",
prompt: `You are a sales coach at Insight Enterprises. An Account Executive has a deal that has stalled or slowed. Analyze the data below and recommend the single most impactful Next Best Action.

**STEP 1 — DIAGNOSE THE STALL**
Based on the data, identify WHY the deal has stalled:
- No urgency / nice-to-have positioning
- Missing economic buyer engagement
- Competitor activity
- Internal customer politics or competing priorities
- Insight execution gap (slow response, wrong solution, pricing issue)
- Natural deal pause (budget cycle, reorganization, key contact change)

Cite evidence from the data supporting your diagnosis.

**STEP 2 — RECOMMEND THE NEXT BEST ACTION**
Recommend ONE specific action — the highest-leverage move available right now:
- Who should reach out (AE, SE, executive sponsor, partner rep)?
- What channel (email, phone, in-person, event)?
- What is the specific ask or offer?
- What outcome does this action create to re-accelerate the deal?

**STEP 3 — THE MESSAGE**
Write the actual outreach message (email or call talk track, under 150 words) the AE should send or say.

**STEP 4 — BACKUP PLAN**
Recommend a backup action if the primary action gets no response within 5 business days.

## DEAL DATA:
[PASTE YOUR WORD DOCUMENT AND OPPORTUNITY NOTES HERE]`
},
]
},
{
id: "content",
label: "Content & Outreach",
color: "#c4007a",
sections: [
{
id: "outreach",
label: "Cold Outreach",
icon: "📧",
description: "3-touch email + LinkedIn sequence using company news and tech signals",
prompt: `You are a sales development strategist at Insight Enterprises. Build a personalized 3-touch outreach sequence for a new prospect based on the account data below.

**RESEARCH FIRST**
Identify from the data:
- The prospect's role, likely priorities, and what they care about
- Any recent company news, tech investments, or business changes that create a relevant hook
- The most relevant Insight capability to lead with for this persona

---

### Touch 1 — Email (Day 1)
- Subject line: specific, curiosity-driven, under 8 words
- Body: under 100 words. Lead with something relevant to THEM. One insight, one question, one soft CTA.
- No product pitch. No "I would love to connect."

### Touch 2 — LinkedIn Message (Day 4)
- Under 60 words. Reference the email without being awkward about it.
- Add a different angle — a stat, a question, or a relevant observation.

### Touch 3 — Email (Day 9)
- Under 80 words. Be direct. Acknowledge they are busy. Make one clear, low-friction ask.
- Leave the door open without being needy.

---

**PERSONALIZATION NOTES**
Flag the 2-3 specific details from the data that make this sequence feel personal vs. templated.

## ACCOUNT & PROSPECT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "followup",
label: "Meeting Follow-Up",
icon: "✉️",
description: "Turn rough meeting notes into a polished recap with action items",
prompt: `You are an executive communications specialist at Insight Enterprises. Turn the raw meeting notes below into a polished post-meeting follow-up email.

**THE EMAIL SHOULD:**
- Open with a brief, genuine statement about the conversation (1 sentence — not sycophantic)
- Summarize the 3-5 key discussion points in crisp bullet points
- Clearly list all action items with an owner and due date for each
- Restate any next steps or upcoming meetings agreed upon
- Close with forward momentum — reinforce why what we discussed matters to their business

**TONE:** Professional but warm. Consultative, not transactional. The customer should feel like Insight is organized, trustworthy, and thinking about their business.

**LENGTH:** Under 300 words. Crisp and easy to forward internally.

Also provide:
- A suggested email subject line
- A flag for any commitments Insight made that need internal follow-through before sending

## RAW MEETING NOTES:
[PASTE YOUR MEETING NOTES HERE]`
},
{
id: "casestudy",
label: "Case Study Matcher",
icon: "📚",
description: "Match this account's pain points to the right customer proof points",
prompt: `You are a sales enablement specialist at Insight Enterprises. Based on the account data below, identify the customer success stories and proof points that would be most compelling to share with this prospect.

**STEP 1 — PROFILE THE ACCOUNT**
Summarize the key characteristics that determine what proof points will resonate:
- Industry vertical
- Company size and IT maturity
- Primary pain points and business challenges
- Technology areas in scope (AI, security, cloud, data center, etc.)
- Key stakeholder personas (CIO, CISO, CFO, IT Director, etc.)

**STEP 2 — IDEAL PROOF POINT CRITERIA**
Based on the profile, describe the characteristics of the ideal case study for this account:
- Same or similar industry
- Similar company size
- Same pain point or technology area
- Quantified outcomes (cost savings, time saved, risk reduced)

**STEP 3 — SUGGESTED PROOF POINT TYPES**
- The TYPE of customer story to find or request from Insight marketing
- The specific outcome metrics that would be most compelling to this buyer
- Which vendor partner (Dell, Microsoft, HPE, Pure, etc.) the case study should feature
- The persona the story should be told from (CIO, IT Director, CISO, etc.)

**STEP 4 — HOW TO USE THE PROOF POINT**
Suggest exactly when and how to introduce the case study in the sales conversation for maximum impact.

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
]
},
{
id: "planning",
label: "Account Planning",
color: "#7b2d8b",
sections: [
{
id: "qbr",
label: "QBR Prep",
icon: "📊",
description: "Complete quarterly business review preparation brief",
prompt: `You are preparing an Account Executive for a Quarterly Business Review (QBR) at an Insight Enterprises account. Analyze the account data below and produce a complete QBR preparation brief.

**ACCOUNT HEALTH SCORECARD**
- Relationship depth (exec / IT / procurement contacts identified?)
- Spend trend: growing / flat / declining?
- Solution breadth: what categories are they buying, what is missing?
- Competitive risk: any signals of competitive vendor activity?

**LAST QUARTER RECAP**
- What was purchased or delivered?
- Were there any issues, delays, or support escalations mentioned?
- What commitments were made by Insight that need follow-through?

**STRATEGIC PRIORITIES (THEIRS)**
- What are the customer's stated business and IT priorities based on meeting recaps?
- What problems are they trying to solve in the next 12 months?

**INSIGHT'S RECOMMENDED QBR AGENDA**
- 3-5 agenda items, each with a talking point and supporting evidence from the data

**PIPELINE OPPORTUNITIES TO INTRODUCE**
- Top 3 new opportunities to surface during the QBR, with a brief rationale for each

**RISK FLAGS**
- Any relationship risks, competitor mentions, budget constraints, or dissatisfaction signals to be aware of before walking in

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "execbrief",
label: "Exec Briefing Doc",
icon: "🏢",
description: "One-page account summary for an executive sponsor meeting",
prompt: `You are a strategic account manager at Insight Enterprises preparing for an executive sponsor meeting. Produce a one-page Executive Briefing Document based on the account data below. This document will be used by an Insight executive (VP or above) walking into a meeting with the customer's C-suite.

### Account Snapshot
- Company name, industry, size, primary location
- Insight relationship tenure and total spend (last 12 months / last 3 years)
- Primary contacts at the customer (name, title, relationship strength)

### Strategic Context
- What is this company trying to accomplish in the next 12-24 months?
- What are the top 2-3 business pressures they are facing?
- How does technology and Insight factor into their strategy?

### Current State of the Relationship
- What are we doing well? What do they value about Insight?
- What are the gaps or risks in the relationship?
- Any recent wins, issues, or moments that matter?

### Top Opportunities
- 2-3 specific pipeline opportunities with one-line descriptions and estimated value
- What is needed to advance each one?

### Ask of the Executive
- What specific actions or conversations do we need from the Insight executive in this meeting?
- Who at the customer do we need them to engage?

### Talking Points & Landmines
- 3 topics to raise proactively
- 2 topics to avoid or handle carefully

Keep language crisp and executive-appropriate. No jargon. Every sentence should earn its place.

## ACCOUNT DATA:
[PASTE YOUR WORD DOCUMENT CONTENT HERE]`
},
{
id: "forecast",
label: "Commit vs. Upside",
icon: "📈",
description: "Classify open opportunities as Commit, Best Case, or Pipeline",
prompt: `You are a sales manager at Insight Enterprises reviewing the current forecast. Analyze the open opportunities in the data below and classify each one with a forecast category and rationale.

**COMMIT — all of these must be true:**
- Economic buyer identified and verbally committed
- Clear decision timeline with a specific close date
- Compelling event or urgency driving action
- Pricing submitted and no major objections outstanding
- Champion is actively selling internally

**BEST CASE — most are true, some uncertainty:**
- Strong interest and active engagement
- Budget exists but not fully approved
- Timeline is reasonable but not locked
- Some risk remains (competition, internal politics, scope changes)

**PIPELINE — early stage or high uncertainty:**
- Opportunity is real but qualification is incomplete
- Key MEDDIC elements unknown
- No confirmed timeline or budget

---

For each open opportunity:
1. Opportunity name and estimated value
2. Forecast classification: Commit / Best Case / Pipeline / No Forecast
3. Rationale (2-3 sentences citing specific evidence)
4. The one thing that would move it to a higher category
5. Risk of slipping or losing

**SUMMARY TABLE**
| Opportunity | Value | Classification | Key Risk | Next Action |

**FORECAST TOTALS**
- Commit: $
- Best Case: $
- Pipeline: $

## OPPORTUNITY DATA:
[PASTE YOUR SALESFORCE / OPPORTUNITY NOTES HERE]`
},
]
}
];

const ALL_SECTIONS = CATEGORIES.flatMap(c =>
c.sections.map(s => ({ ...s, categoryId: c.id, categoryLabel: c.label, categoryColor: c.color }))
);

export default function App() {
const [activeCategory, setActiveCategory] = useState("account-intel");
const [activeSection, setActiveSection] = useState("master");
const [copied, setCopied] = useState(false);

const currentCat = CATEGORIES.find(c => c.id === activeCategory);
const current = ALL_SECTIONS.find(s => s.id === activeSection);

const handleCopy = () => {
navigator.clipboard.writeText(current.prompt);
setCopied(true);
setTimeout(() => setCopied(false), 2200);
};

const handleCategoryClick = (catId) => {
setActiveCategory(catId);
const cat = CATEGORIES.find(c => c.id === catId);
setActiveSection(cat.sections[0].id);
};

return (
<div style={{ minHeight: "100vh", background: "#f5f5f7", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "#1a1a2e", display: "flex", flexDirection: "column" }}>
<style>{`
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: #f0f0f2; }
::-webkit-scrollbar-thumb { background: #c4007a55; border-radius: 3px; }
.cat-btn {
background: transparent; border: none; border-bottom: 3px solid transparent;
color: #555566; padding: 13px 18px 11px; cursor: pointer;
font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
transition: all 0.15s; white-space: nowrap; letter-spacing: 0.01em;
}
.cat-btn:hover { color: #c4007a; }
.cat-btn.active { color: #c4007a; border-bottom-color: #c4007a; }
.sub-btn {
background: white; border: 1px solid #e8e8f0; border-radius: 6px;
color: #555577; padding: 8px 13px; cursor: pointer;
font-family: 'DM Sans', sans-serif; font-size: 12.5px; font-weight: 500;
transition: all 0.15s; display: flex; align-items: center; gap: 6px; white-space: nowrap;
}
.sub-btn:hover { border-color: #c4007a66; color: #c4007a; }
.sub-btn.active { border-color: #c4007a; color: #c4007a; background: #fff0f7; font-weight: 600; }
.copy-btn {
background: linear-gradient(135deg, #c4007a, #7b2d8b); color: white; border: none;
padding: 11px 26px; cursor: pointer; font-family: 'DM Sans', sans-serif;
font-size: 13px; font-weight: 600; letter-spacing: 0.04em; border-radius: 6px;
transition: all 0.18s; box-shadow: 0 2px 12px #c4007a33;
}
.copy-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 20px #c4007a55; }
.copy-btn.done { background: linear-gradient(135deg, #16a34a, #15803d); box-shadow: 0 2px 12px #16a34a33; }
.prompt-box {
background: white; border: 1px solid #e8e8f0; border-radius: 8px;
padding: 22px 26px; font-family: 'DM Mono', 'Courier New', monospace;
font-size: 12px; line-height: 1.85; color: #2d2d44; white-space: pre-wrap;
overflow-y: auto; max-height: 380px; box-shadow: inset 0 1px 4px #00000008;
}
.step-card {
background: white; border: 1px solid #e8e8f0; border-radius: 8px;
padding: 12px 16px; display: flex; gap: 12px; align-items: center;
box-shadow: 0 1px 4px #00000008;
}
`}</style>

{/* Header */}
<div style={{ background: "white", borderBottom: "1px solid #e8e8f0", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 6px #0000000a" }}>
<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
<span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 24, fontWeight: 700, color: "#3a3030" }}>Insight</span>
<div style={{ width: 1, height: 20, background: "#ddd", margin: "0 8px" }}/>
<span style={{ fontSize: 12, fontWeight: 700, color: "#7b2d8b", letterSpacing: "0.08em", textTransform: "uppercase" }}>AE Toolkit</span>
</div>
<div style={{ background: "linear-gradient(135deg, #c4007a, #7b2d8b)", color: "white", fontSize: 11, fontWeight: 600, padding: "5px 14px", borderRadius: "20px", letterSpacing: "0.05em" }}>
AI-POWERED · {ALL_SECTIONS.length} PROMPTS
</div>
</div>

{/* Hero */}
<div style={{ background: "linear-gradient(135deg, #c4007a 0%, #7b2d8b 55%, #4a1a6b 100%)", padding: "26px 32px 22px", position: "relative", overflow: "hidden" }}>
<div style={{ position: "absolute", right: -60, top: -60, width: 260, height: 260, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)" }}/>
<div style={{ position: "absolute", right: -20, top: -20, width: 160, height: 160, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.07)" }}/>
<div style={{ position: "relative", zIndex: 1 }}>
<p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>Account Intelligence Prompt Engine</p>
<h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 3.5vw, 30px)", fontWeight: 800, color: "white", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 8 }}>
Grow your book of business<br/>with AI-driven insight.
</h1>
<p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, maxWidth: 500, lineHeight: 1.6 }}>
{ALL_SECTIONS.length} prompts across {CATEGORIES.length} categories — paste your Salesforce, SAP, and meeting data to surface opportunities in seconds.
</p>
<div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
{["Claude", "ChatGPT", "Microsoft Copilot", "Gemini"].map(v => (
<span key={v} style={{ background: "rgba(255,255,255,0.15)", color: "white", fontSize: 11, padding: "3px 11px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.2)" }}>{v}</span>
))}
</div>
</div>
</div>

{/* Category tabs */}
<div style={{ background: "white", borderBottom: "1px solid #e8e8f0", padding: "0 32px", display: "flex", overflowX: "auto" }}>
{CATEGORIES.map(c => (
<button key={c.id} className={`cat-btn ${activeCategory === c.id ? "active" : ""}`} onClick={() => handleCategoryClick(c.id)}>
{c.label}
</button>
))}
</div>

{/* Sub-tabs */}
<div style={{ background: "#f9f9fb", borderBottom: "1px solid #e8e8f0", padding: "10px 32px", display: "flex", gap: 8, flexWrap: "wrap" }}>
{currentCat.sections.map(s => (
<button key={s.id} className={`sub-btn ${activeSection === s.id ? "active" : ""}`} onClick={() => setActiveSection(s.id)}>
<span style={{ fontSize: 13 }}>{s.icon}</span>
<span>{s.label}</span>
</button>
))}
</div>

{/* Main content */}
<div style={{ flex: 1, padding: "18px 32px 32px", display: "flex", flexDirection: "column", gap: 14 }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
<div>
<div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
<span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: current.categoryColor, background: current.categoryColor + "15", padding: "2px 10px", borderRadius: 20 }}>
{current.categoryLabel}
</span>
</div>
<h2 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a2e", marginBottom: 2 }}>{current.icon} {current.label}</h2>
<p style={{ fontSize: 12.5, color: "#888899" }}>{current.description}</p>
</div>
<button className={`copy-btn ${copied ? "done" : ""}`} onClick={handleCopy}>
{copied ? "✓ Copied!" : "Copy Prompt"}
</button>
</div>

<div className="prompt-box">
{current.prompt.split("\n").map((line, i) => {
if (line.startsWith("## ") || line.startsWith("### ")) {
return <div key={i} style={{ color: "#7b2d8b", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", fontSize: 12.5, marginTop: 4 }}>{line}<br/></div>;
}
if (line.startsWith("**") && line.endsWith("**")) {
return <div key={i} style={{ color: "#c4007a", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", fontSize: 12 }}>{line.replace(/\*\*/g, "")}<br/></div>;
}
if (line.includes("[PASTE")) {
return <div key={i} style={{ color: "white", background: "linear-gradient(135deg,#c4007a,#7b2d8b)", display: "inline-block", padding: "3px 12px", borderRadius: 4, fontWeight: 600, fontSize: 11.5, marginTop: 8, fontFamily: "'DM Sans', sans-serif" }}>{line}</div>;
}
if (line === "---") return <hr key={i} style={{ border: "none", borderTop: "1px solid #eee", margin: "8px 0" }} />;
return <span key={i}>{line}<br/></span>;
})}
</div>

<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
{[
{ step: "01", text: "Pick a category above" },
{ step: "02", text: "Select a prompt tab" },
{ step: "03", text: "Click Copy Prompt" },
{ step: "04", text: "Paste into your AI tool + append account data" }
].map(({ step, text }) => (
<div key={step} className="step-card">
<span style={{ fontSize: 18, fontFamily: "'Playfair Display', serif", fontWeight: 800, background: "linear-gradient(135deg,#c4007a,#7b2d8b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", minWidth: 26 }}>{step}</span>
<span style={{ fontSize: 12, color: "#555566", fontWeight: 500 }}>{text}</span>
</div>
))}
</div>

<div style={{ background: "white", border: "1px solid #e8e8f0", borderLeft: "4px solid #c4007a", borderRadius: "0 8px 8px 0", padding: "12px 18px", fontSize: 12.5, color: "#444455", display: "flex", gap: 10, alignItems: "flex-start", boxShadow: "0 1px 4px #00000008" }}>
<span style={{ fontSize: 15 }}>💡</span>
<span>
<strong style={{ color: "#c4007a" }}>Pro tip:</strong> Start with <strong>Account Intelligence → Master Prompt</strong> for a full picture. Use <strong>Deal Progression → MEDDIC</strong> before forecast calls, and <strong>Content → Meeting Follow-Up</strong> immediately after every customer meeting.
</span>
</div>
</div>
</div>
);
}

