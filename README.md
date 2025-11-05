Example Exercise: Prompt Evolution
Scenario: Financial Analysis Tool
Basic Prompt:
"Analyze this 10-K report."
```

**Intermediate Prompt:**
```
"You are a financial analyst. Analyze this 10-K report and summarize the key findings."
```

**Advanced Prompt:**
```
"You are a senior financial analyst at an investment firm. Analyze the attached 10-K report and provide:

1. Executive Summary (3-4 sentences)
2. Key Financial Metrics:
   - Revenue growth (YoY %)
   - Profit margins
   - Cash flow status
3. Risk Factors (top 3)
4. Investment Recommendation (Buy/Hold/Sell with brief rationale)

Format your response as JSON with these exact keys: executive_summary, financial_metrics, risk_factors, recommendation.

If any data is missing or unclear, state "Not Available" for that field. Do not make assumptions about missing data."
```

**Activity:** Ayo compares all three outputs and discusses:
- What improved?
- What token cost differences exist?
- Which would work best for different user types?

---

### Module 2: Prompt Patterns in Action (25 minutes)

#### **Pattern 1: Zero-Shot Prompting**

**Example - Customer Support Triage:**
```
"Classify this customer message into one category: Technical Issue, Billing Question, Feature Request, or General Inquiry.

Message: 'I was charged twice for my subscription this month and I can't find the invoice.'

Category:"
```

**When to use:** Simple, well-defined tasks with clear boundaries

---

#### **Pattern 2: Few-Shot Prompting**

**Example - Email Tone Adjustment:**
```
"Adjust the following emails to be more professional while keeping the core message:

Example 1:
Original: 'Hey, can u send me that report? Need it ASAP lol'
Professional: 'Hello, could you please send me the report at your earliest convenience? Thank you.'

Example 2:
Original: 'This is totally wrong. Fix it now.'
Professional: 'I've noticed some inconsistencies in the data. Could we review and correct these items?'

Example 3:
Original: 'Whatever, just do what you want'
Professional: 'I trust your judgment on this matter. Please proceed as you see fit.'

Now adjust this email:
Original: 'Why isn't this working??? So frustrated!!!'
Professional:"
```

**When to use:** Style consistency, format matching, subjective tasks

---

#### **Pattern 3: Chain-of-Thought Prompting**

**Example - Product Pricing Decision:**
```
"Help me decide on pricing for a new SaaS product. Think through this step-by-step:

Product: AI-powered content calendar for social media managers
Target Market: Small businesses and freelancers
Competitors: Buffer ($15/mo), Hootsuite ($99/mo), Later ($25/mo)
Our Features: AI content generation, analytics, scheduling for 5 platforms

Please reason through:
1. What value does our product provide compared to competitors?
2. What should our positioning be (budget, mid-tier, or premium)?
3. What price range makes sense given our features and market?
4. What pricing model would work best (per user, flat rate, tiered)?

Think out loud through each step, then provide your final recommendation."
```

**When to use:** Complex decisions, multi-variable problems, when you need to verify reasoning

---

#### **Pattern 4: Template-Based Prompting**

**Example - Product Requirements Document (PRD) Generator:**
```
"Generate a PRD section using this template:

**Feature Name:** {feature_name}

**User Problem:** 
{problem_statement}

**Proposed Solution:**
{solution_approach}

**Success Metrics:**
- Primary: {primary_metric}
- Secondary: {secondary_metric}

**Technical Requirements:**
{technical_details}

**Out of Scope:**
{what_were_not_building}

Now fill this template for: Feature Name = 'Dark Mode Toggle'"
```

**When to use:** Repetitive tasks, standardization across teams, scaling

---

#### **Pattern 5: Multi-Step Prompting**

**Example - Content Creation Pipeline:**

**Step 1:**
```
"Generate 5 blog post title ideas about 'AI in healthcare' targeted at hospital administrators. Make them compelling and specific."
```

**Step 2:**
```
"Take title #3 from your previous response and create a detailed outline with:
- Introduction hook
- 4-5 main sections with key points
- Conclusion with call-to-action"
```

**Step 3:**
```
"Using the outline you created, write the Introduction section (200-250 words). Make it engaging and establish credibility."
```

**When to use:** Complex workflows, quality control at each stage, when intermediate review needed

---

**🔨 Activity:** Ayo picks one of his current use cases and we design it using 2 different patterns, comparing results.

---

## **PART 2: COST OPTIMIZATION & PERSONALIZATION** (30-40 minutes)

### Module 3: Token Economics in Practice (20 minutes)

**🔨 Compression Exercise:**

**Verbose Prompt (Token Count: ~450):**
```
"I need you to act as a highly experienced customer service representative who has worked in the technology industry for many years. You should analyze the following customer complaint very carefully and thoroughly. Take your time to really understand what the customer is saying and feeling. Then, I want you to write a response that addresses all of their concerns. Make sure you're empathetic and understanding. Show that you care about their problem. Offer them a solution that makes sense. If you can't solve it immediately, let them know the next steps. Be professional but also friendly and warm. Make sure you apologize if appropriate. Always maintain a positive tone throughout your response. Remember to thank them for their patience and for bringing this to our attention..."

Customer complaint: "I've been waiting 3 days for my order and nobody has responded to my emails."
```

**Optimized Prompt (Token Count: ~120):**
```
"You are a customer service expert. Respond to this complaint with empathy and clear next steps:

Complaint: 'I've been waiting 3 days for my order and nobody has responded to my emails.'

Requirements:
- Acknowledge delay
- Apologize 
- Provide solution or timeline
- Professional, warm tone
- 3-4 sentences max"
```

**Cost Calculation:**
- Verbose version: 450 tokens × $0.003/1K × 100K queries/month = $135/month
- Optimized version: 120 tokens × $0.003/1K × 100K queries/month = $36/month
- **Savings: $99/month or $1,188/year**

**Activity:** Ayo takes a prompt from his work and optimizes it for token cost.

---

### Module 4: Personalization Through Metadata (15 minutes)

**🔨 Dynamic Personalization Example:**

**Base Prompt with User Context:**
```
"User Profile: {user_type}, {experience_level}, {industry}

Explain how to implement a CI/CD pipeline.

Instructions:
- If user_type = 'Developer' AND experience_level = 'Senior': Be concise, technical, assume knowledge of git, Docker, K8s
- If user_type = 'Product Manager' AND experience_level = 'Mid': Use analogies, focus on benefits and workflow, minimal jargon
- If user_type = 'Student' OR experience_level = 'Junior': Step-by-step, define all terms, include examples"
```

**Example Outputs:**

**For Senior Developer:**
```
"Set up a CI/CD pipeline using GitHub Actions:
1. Create .github/workflows/main.yml
2. Configure triggers (on: push, pull_request)
3. Add build, test, deploy jobs
4. Use Docker containers for consistent environments
5. Deploy to K8s cluster with kubectl apply"
```

**For Product Manager:**
```
"A CI/CD pipeline is like an assembly line for code. Every time your developers make changes:
1. The system automatically tests the code (Quality Control)
2. If tests pass, it packages the code (Packaging)
3. Then deploys it to production (Shipping to customers)

Benefits: Faster releases, fewer bugs, less manual work.
Timeline: 2-3 weeks to set up, saves ~10 hours/week long-term."
```

**Activity:** Ayo designs one prompt with 3 persona variants for his product.

---

## **PART 3: CONTEXT ENGINEERING - RAG VS FINE-TUNING** (50-60 minutes)

### Module 5: Understanding Through Examples (20 minutes)

#### **RAG Example: Company Knowledge Base**

**Scenario:** Employee HR Assistant

**How RAG Works:**
1. Employee asks: "What's our parental leave policy?"
2. System converts question to embedding
3. Searches vector database of HR documents
4. Retrieves relevant policy sections
5. Generates answer with sources

**Sample Prompt:**
```
"Based on the following retrieved documents, answer the employee's question about parental leave policy.

Retrieved Documents:
[Document 1: Employee_Handbook_2024.pdf, Section 4.2]
'Full-time employees are eligible for 16 weeks of paid parental leave for primary caregivers and 8 weeks for secondary caregivers. Leave must be taken within 12 months of birth or adoption...'

[Document 2: Benefits_Update_Oct2024.pdf]
'Effective October 1, 2024: Parental leave extended to include foster parents and applies to both birth and adoptive parents equally...'

Question: What's our parental leave policy?

Instructions:
- Cite specific documents
- Include recent updates
- Format as bullet points
- End with: 'For more details, see [document names]'"
```

**Why RAG Here:**
- ✅ Policy changes quarterly
- ✅ Need source transparency for HR compliance
- ✅ Different employees need different policy sections
- ✅ Fast to update (just add new documents)

---

#### **Fine-Tuning Example: Brand Voice Consistency**

**Scenario:** Marketing Copy Generator for Luxury Watch Brand

**Training Data Examples:**
```
Input: "New watch with water resistance"
Output: "Introducing the Meridian Collection: where timeless elegance meets uncompromising performance. Crafted for the discerning individual who demands both sophistication and durability, each timepiece features water resistance to 100 meters—because true luxury never compromises."

Input: "Affordable watch option"
Output: "The Heritage Series brings accessible luxury to your wrist. Expertly crafted with the same attention to detail as our premium collections, these timepieces offer an entry point into the world of fine watchmaking."

Input: "Limited edition chronograph"
Output: "We present a masterwork of horological artistry: the Apex Chronograph, limited to 500 numbered pieces worldwide. Each watch represents countless hours of hand-finishing by our master craftsmen—a testament to the enduring art of Swiss watchmaking."
```

**Why Fine-Tuning Here:**
- ✅ Brand voice must be perfectly consistent
- ✅ Style/tone is stable over time
- ✅ No need for real-time data (watch specs are fixed)
- ✅ Every piece of copy must feel "on-brand"

---

### Module 6: Decision Framework With Real Cases (30 minutes)

**🔨 Case Study Exercise: Ayo Decides**

#### **Case 1: Legal Document Analysis Tool**

**Requirements:**
- Analyze contracts for risk factors
- Must cite specific clauses
- Laws change frequently
- Need to explain reasoning
- Used by lawyers who verify everything

**Ayo's Decision: RAG or Fine-Tuning?**
- Discussion of trade-offs
- Cost implications
- UX considerations
- Maintenance burden

**Correct Answer:** RAG
- Laws change often (freshness critical)
- Citation/transparency essential for legal work
- Trust requires showing sources
- Lawyers need to verify—black box won't work

---

#### **Case 2: Customer Service Chatbot for SaaS Company**

**Requirements:**
- Handle common support questions
- Must match company's friendly tone
- Product features change monthly
- Need to escalate complex issues
- Integration with ticket system

**Ayo's Decision: Hybrid Approach**
- Discussion of why neither pure approach works

**Correct Answer:** Hybrid
- Fine-tune for tone and escalation judgment (consistent behavior)
- Use RAG for product documentation (frequent updates)
- Example prompt structure:
```
"[Fine-tuned personality/style] + [RAG-retrieved product info] = Response"

Case 3: Medical Coding Assistant
Requirements:

Convert doctor's notes to billing codes
Codes are standardized (ICD-10, CPT)
Coding rules rarely change
Must be extremely accurate
Pattern recognition from medical terminology

Ayo's Decision: RAG or Fine-Tuning?
Correct Answer: Fine-Tuning

Domain expertise is stable
Consistent reasoning patterns needed
Speed matters (per-query cost)
No need for real-time updates
Pattern recognition > information retrieval


Case 4: News Summarization App
Requirements:

Summarize breaking news articles
Multiple sources needed
Must attribute information
Content changes hourly
Users want to verify claims

Ayo's Decision: RAG or Fine-Tuning?
Correct Answer: RAG

Content freshness is core value prop
Attribution required for credibility
Sources change constantly
Cannot train on future news
Transparency builds trust


Module 7: Cost Analysis Exercise (10 minutes)
🔨 Build a Simple TCO Model Together
Scenario: 1 million queries/month
RAG Costs:

Embedding generation: $50/month
Vector database: $200/month
Retrieval API calls: $300/month
Generation (with retrieved context): $450/month
Total: $1,000/month

Fine-Tuning Costs:

One-time training: $2,000
Monthly retraining: $500/month
Inference (cheaper per query): $150/month
Model hosting: $100/month
Total: $750/month (after initial $2K)

Break-even Analysis:

RAG: Consistent $1K/month
Fine-tuning: $2K + ($750 × months)
Break-even at month 3

But Consider:

How often does data change?
What's the cost of wrong answers?
What's your team's ML expertise?


PART 4: TESTING & ACTION PLANNING (20-30 minutes)
Module 8: Building a Testing Framework (15 minutes)
🔨 Create Ayo's Prompt Testing Sheet
Template Structure:
Test #ScenarioPrompt VersionOutput Quality (1-5)Token CostLatency (ms)Winner?1New user onboardingv1 (verbose)44502300❌1New user onboardingv2 (optimized)41801200✅2Technical supportv1 (zero-shot)32001500❌2Technical supportv2 (few-shot)53201800✅
Activity: Ayo fills out first 2 rows with real examples from his product.

Module 9: Action Plan & Next Steps (15 minutes)
Immediate Actions (Next 7 Days):

Audit Existing Prompts

List all prompts in current product
Identify 3 highest-cost prompts
Measure current token usage


Optimize One High-Impact Prompt

Apply compression techniques
Test with real queries
Measure improvement


Make One RAG vs Fine-Tuning Decision

Pick one feature from roadmap
Apply decision framework
Document reasoning



Follow-Up (30 Days):

Schedule review session
Share results and learnings
Discuss scaling strategies


Wrap-Up (10 minutes)
Key Takeaways

Prompts are product interfaces—design them intentionally
Patterns (zero-shot, few-shot, CoT, etc.) are tools for different jobs
Token optimization = cost optimization at scale
RAG vs Fine-tuning is a strategic product decision, not just technical
Testing and iteration are non-negotiable

Resources Provided

All example prompts from today's session
Decision framework checklist
Testing sheet template
Cost calculator spreadsheet


Session Note: This outline prioritizes showing examples and hands-on practice over creating new documents. Ayo will leave with concrete examples he can adapt and immediately apply to his products.RetryClaude does not have the ability to run the code it generates yet.Claude can make mistakes. Please double-check responses. Sonnet 4.5