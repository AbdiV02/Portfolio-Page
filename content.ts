// ============================================================
// lib/content.ts — EDIT THIS FILE TO UPDATE YOUR SITE CONTENT
// ============================================================

export const personal = {
  name: 'Abdirahman Sadeeq',
  title: 'Computer Science Student | Aspiring Consultant & Business Analyst',
  subheading:
    'I enjoy solving complex business problems, improving processes, and understanding how organisations create value through technology and strategy.',
  university: 'Newcastle University',
  degree: 'BSc Computer Science',
  graduationYear: '2026',
  location: 'Newcastle upon Tyne, UK',
  email: 'your.email@newcastle.ac.uk', // ← UPDATE THIS
  linkedIn: 'https://linkedin.com/in/yourprofile', // ← UPDATE THIS
  firstYearAverage: '79%',
}

export const stats = [
  { number: '79%',  label: 'First Year Average', sub: 'Academic Excellence'    },
  { number: '1st',  label: 'Class Track',         sub: 'On Course for Honours'  },
  { number: '2+',   label: 'Leadership Roles',    sub: 'Teams & Communities'    },
  { number: '3',    label: 'Key Experiences',     sub: 'Internship & Volunteering' },
]

export const skills = [
  { label: 'Problem Solving',      level: 95 },
  { label: 'Communication',        level: 90 },
  { label: 'Data Analysis',        level: 85 },
  { label: 'Leadership',           level: 88 },
  { label: 'Commercial Awareness', level: 82 },
]

export const experiences = [
  {
    org: 'Focusing First on People',
    role: 'Summer Intern',
    date: 'Summer 2024',
    description:
      'Contributed to operational planning and day-to-day coordination across multiple workstreams. Engaged directly with stakeholders to support service delivery and ensure clear, timely communication. Applied structured thinking to process management, identifying opportunities for improved efficiency and smoother operations.',
    tags: ['Operations', 'Stakeholder Management', 'Process Coordination', 'Communication', 'Service Design'],
  },
  {
    org: 'Community Education Programme',
    role: 'Volunteer ESL Instructor',
    date: '2023 – Present',
    description:
      'Designed and delivered English language instruction to diverse adult learners, adapting curriculum to accommodate varying ability levels and cultural backgrounds. Built trust with participants through patient, structured communication and measurable progress tracking. Demonstrated grassroots leadership and commitment to community impact beyond academic achievement.',
    tags: ['Leadership', 'Communication', 'Curriculum Design', 'Community Impact', 'Adaptability'],
  },
  {
    org: 'International Debate Competition',
    role: 'Team Leader',
    date: '2023',
    description:
      'Led a team through a high-pressure international debate competition, managing preparation strategy, team dynamics, and in-the-moment decision-making. Developed compelling, evidence-based arguments on complex policy and business topics. Represented the team with confidence and composure under scrutiny — a direct analogue to consulting client presentations.',
    tags: ['Leadership', 'Strategic Thinking', 'Public Speaking', 'Team Management', 'Persuasion'],
  },
]

export const caseStudies = [
  {
    id: 1,
    title: 'Digital Transformation in Retail Banking',
    category: 'Strategy',
    summary:
      'Analysis of how UK retail banks are leveraging digital channels to reduce cost-to-serve and improve customer lifetime value.',
    problem:
      'Legacy banking infrastructure creates high cost-to-serve and poor digital UX, driving customer churn to challenger banks.',
    analysis:
      'Benchmarked 6 UK banks across digital channel adoption, NPS scores, and operational cost metrics using publicly available annual reports and industry data.',
    recommendation:
      'Phased cloud migration with customer-led UX redesign, targeting 30% cost reduction over 3 years with measurable NPS improvement milestones.',
    skills: ['Strategy', 'Digital Transformation', 'Financial Services', 'Benchmarking'],
    pdfUrl: '', // e.g. '/case-studies/banking.pdf' — add your PDF to public/case-studies/
  },
  {
    id: 2,
    title: 'Market Entry Strategy: EdTech in Sub-Saharan Africa',
    category: 'Business Analysis',
    summary:
      'Competitive landscape analysis and go-to-market recommendation for an EdTech platform targeting emerging markets.',
    problem:
      'EdTech platform seeking expansion into high-growth, low-infrastructure markets without a clear prioritisation framework.',
    analysis:
      "PESTLE and Porter's Five Forces analysis across 5 target markets. Assessed mobile penetration, regulatory environment, and existing competitor density.",
    recommendation:
      'Enter Nigeria first via B2B school partnerships before B2C consumer rollout. Leverage mobile-first design given low desktop penetration.',
    skills: ['Market Research', 'Strategy', 'Emerging Markets', 'Competitive Analysis'],
    pdfUrl: '',
  },
  {
    id: 3,
    title: 'ESG Reporting Frameworks — FTSE 100 Benchmarking',
    category: 'Finance',
    summary:
      'Comparative analysis of ESG disclosure quality across 20 FTSE 100 companies, assessing alignment with TCFD and GRI standards.',
    problem:
      'Inconsistent ESG reporting creates opacity for institutional investors and undermines capital allocation decisions.',
    analysis:
      'Scored 20 FTSE 100 companies across 40 TCFD and GRI disclosure criteria. Identified material gaps in scope 3 emissions reporting and supply chain disclosures.',
    recommendation:
      'Mandatory ISSB-aligned reporting with third-party assurance for all FTSE 350 firms by 2026. Phased approach for smaller constituents.',
    skills: ['ESG', 'Finance', 'Benchmarking', 'Regulatory Analysis'],
    pdfUrl: '',
  },
  {
    id: 4,
    title: 'AI Adoption in Professional Services',
    category: 'Technology',
    summary:
      'Research into barriers and accelerators of AI tool adoption across consulting, legal, and accounting firms.',
    problem:
      'Despite significant AI investment, adoption rates in professional services remain below 30% of knowledge workers.',
    analysis:
      'Survey analysis of 150 professionals across consulting, legal, and accounting. Identified change management gaps, trust deficits, and workflow integration barriers.',
    recommendation:
      'AI adoption requires a people-first change programme before technology deployment. Pilot with high-agency early adopters and build internal champions.',
    skills: ['AI Strategy', 'Technology', 'Change Management', 'Research'],
    pdfUrl: '',
  },
  {
    id: 5,
    title: 'Operational Efficiency Review — NHS Procurement',
    category: 'Consulting',
    summary:
      'A structured framework assessment of procurement inefficiencies within a mid-size NHS trust, with recommendations for cost reduction.',
    problem:
      'NHS trust overspending on medical supplies by an estimated 18% versus peer trusts due to fragmented supplier relationships.',
    analysis:
      'Spend analysis across 12 supplier categories. Benchmarked against NHS Supply Chain framework pricing. Identified consolidation and renegotiation opportunities.',
    recommendation:
      'Centralise procurement under a single category manager. Consolidate to 3 preferred suppliers per category. Projected £2.4M annual saving.',
    skills: ['Operations', 'Healthcare', 'Cost Analysis', 'Procurement'],
    pdfUrl: '',
  },
  {
    id: 6,
    title: 'Supply Chain Resilience Post-COVID',
    category: 'Consulting',
    summary:
      'Case breakdown of how leading FMCG firms restructured global supply chains following COVID-19 disruptions.',
    problem:
      'Global FMCG supply chains were exposed as brittle single-source systems during the pandemic, causing widespread stockouts.',
    analysis:
      'Compared supply chain redesign strategies of Unilever, P&G, and Nestlé. Assessed nearshoring, dual-sourcing, and digital visibility investments.',
    recommendation:
      'Adopt a hybrid supply chain model: nearshore critical SKUs, maintain low-cost offshore for stable demand lines. Invest in tier-2 supplier visibility.',
    skills: ['Supply Chain', 'Risk Management', 'Operations', 'FMCG'],
    pdfUrl: '',
  },
]

export const articles = [
  {
    id: 1,
    category: 'Digital Strategy',
    title: 'Why Companies Digitally Transform (And Why Most Fail)',
    excerpt:
      'Digital transformation is one of the most misunderstood strategic imperatives of our era. Most organisations conflate technology adoption with transformation — a costly mistake.',
    date: 'November 2024',
    readTime: '8 min read',
    slug: 'why-companies-digitally-transform',
    content: `
## The Transformation Illusion

Most digital transformation programmes fail not because of technology — but because of strategy. Organisations invest heavily in new tools while leaving the underlying operating model unchanged. McKinsey research consistently finds that fewer than 30% of transformation programmes achieve their stated objectives.

The pattern is familiar: a leadership team, energised by a competitor's digital announcement, commissions a large-scale technology programme. Budgets are approved. Vendors are selected. But two years later, the promised productivity gains have not materialised — and the organisation is no closer to becoming genuinely digital.

## What Real Transformation Looks Like

True digital transformation requires three simultaneous shifts: process redesign, cultural change, and technology adoption. When companies do only the third, they digitise broken processes rather than fix them. A slow, paper-based approval workflow does not become efficient simply because it is replicated in software.

The organisations that transform successfully share a common characteristic: they start with the customer problem, not the technology solution.

## The Strategic Imperative

Leaders who successfully navigate digital transformation treat it as a business problem, not a technology project. They define success in terms of customer outcomes and operational metrics — not system deployments or feature releases.

## What This Means for Aspiring Consultants

For those of us entering consulting or strategy roles, this framing is essential. Clients will frequently arrive with a technology solution already in mind. Our value lies in stepping back, reframing the problem, and ensuring the organisation pursues change in the right sequence: strategy first, operating model second, technology third.
    `,
  },
  {
    id: 2,
    category: 'Consulting',
    title: 'How McKinsey Frames a Problem: The Pyramid Principle',
    excerpt:
      'The most powerful consulting frameworks are deceptively simple. Understanding how top firms structure thinking can elevate any analyst\'s output significantly.',
    date: 'October 2024',
    readTime: '6 min read',
    slug: 'pyramid-principle-explained',
    content: `
## The Core Idea

Barbara Minto's Pyramid Principle, adopted and refined by McKinsey, is arguably the most influential communication framework in professional services. The premise is simple: lead with the conclusion, then support it with arguments, then support each argument with data.

This is the inverse of how most people naturally communicate — building up to the conclusion after presenting all the evidence. In business contexts, that approach wastes the audience's most scarce resource: attention.

## Structure in Practice

A well-structured consulting document or presentation follows this architecture:

**Situation** — What is the context the client already knows?
**Complication** — What has changed or what is the problem?
**Question** — What does the client need to answer?
**Answer** — The recommendation, stated first and clearly.

Everything beneath the answer is supporting logic. Every supporting point should be mutually exclusive and collectively exhaustive (MECE) — no overlap, no gaps.

## Why This Matters for Analysts

Junior analysts and graduates often underestimate how much of consulting value is communication, not analysis. A brilliant insight buried in slide 40, after 39 slides of methodology, will never drive a decision. The same insight on slide 1, stated plainly, changes the meeting.

Practising pyramid-structured writing — in emails, reports, and presentations — is one of the highest-leverage investments a graduate can make before joining a firm.
    `,
  },
  {
    id: 3,
    category: 'Finance',
    title: 'The Rise of ESG: Investment Trend or Permanent Shift?',
    excerpt:
      'ESG assets surpassed $35 trillion globally. This analysis examines whether ESG integration represents genuine capital reallocation or sophisticated greenwashing.',
    date: 'September 2024',
    readTime: '7 min read',
    slug: 'rise-of-esg',
    content: `
## The Numbers Are Striking

Global ESG assets under management surpassed $35 trillion in 2023, representing more than a third of total professionally managed assets. The growth rate over the past decade has been extraordinary — from a niche concern to a mainstream allocation framework.

But volume alone does not confirm legitimacy. Critics argue that much of what is labelled ESG is simply conventional portfolio management with green marketing applied. The question for serious analysts is: what is actually happening to capital allocation?

## The Case for Real Change

There is credible evidence that ESG considerations are influencing capital costs. Companies with poor environmental scores face measurably higher cost of debt in bond markets. Institutional investors — particularly pension funds facing regulatory pressure — have formalised ESG criteria into their investment mandates.

The EU's Sustainable Finance Disclosure Regulation (SFDR) has added regulatory teeth, requiring fund managers to classify and disclose ESG alignment with legal accountability.

## The Sceptic's Case

ESG ratings from different agencies correlate at only 0.54 — compared to 0.99 for credit ratings. This inconsistency makes it difficult to argue that ESG scores represent objective, comparable data. A company rated highly by MSCI may score poorly with Sustainalytics.

Greenwashing remains prevalent, and the rush to launch ESG-branded products has outpaced the development of rigorous measurement frameworks.

## The Verdict

ESG is neither a bubble nor a revolution — it is a genuine but imperfect evolution of how investors incorporate non-financial risk. The long-term direction of travel is toward mandatory disclosure and standardised metrics. For finance professionals, developing fluency in ESG frameworks is now a professional requirement, not an optional add-on.
    `,
  },
  {
    id: 4,
    category: 'Market Analysis',
    title: 'Platform Economics: Why Winner-Takes-Most Markets Emerge',
    excerpt:
      'From Amazon to LinkedIn, platform businesses exhibit network effects that create durable competitive moats. A first-principles examination.',
    date: 'August 2024',
    readTime: '5 min read',
    slug: 'platform-economics',
    content: `
## What Makes a Platform Different

A traditional business creates value by producing a product or service and selling it. A platform business creates value by facilitating interactions between two or more distinct user groups. Amazon connects buyers and sellers. LinkedIn connects professionals and recruiters. Airbnb connects hosts and guests.

This structural difference has profound implications for competition.

## Network Effects

The defining characteristic of platforms is network effects: the value of the platform to each user increases as more users join. LinkedIn becomes more valuable to you as more of your professional network joins it. This creates a self-reinforcing dynamic that incumbents can sustain almost indefinitely.

Direct network effects occur when users benefit from other users on the same side — as in messaging apps. Indirect network effects occur when users on one side benefit from growth on the other — as when more Uber drivers reduce wait times for passengers, attracting more passengers, which attracts more drivers.

## Why Winner-Takes-Most (Not Winner-Takes-All)

Pure monopoly is rare even in platform markets. Most markets support 2-3 dominant platforms because users can multi-home (use multiple platforms simultaneously) and because different user segments have different preferences. Both Uber and Lyft survive. Both iOS and Android thrive.

The key insight for strategists: in platform markets, the critical metric is not revenue — it is liquidity. A marketplace that reliably matches supply and demand is far more defensible than one with higher transaction volume but lower match rates.

## Implications for Strategy

For businesses considering platform strategies, the hardest problem is the cold start: how do you attract users to a platform that has no users yet? The solutions are well-documented — subsidise one side, seed content artificially, or focus on a single geography or niche before expanding.
    `,
  },
  {
    id: 5,
    category: 'Strategy',
    title: 'Porter vs. Christensen: Which Framework Applies Today?',
    excerpt:
      'Two of the most influential strategic frameworks offer conflicting prescriptions. Which should leaders trust in an AI-driven economy?',
    date: 'July 2024',
    readTime: '9 min read',
    slug: 'porter-vs-christensen',
    content: `
## Two Giants, Two Answers

Michael Porter's Competitive Positioning framework argues that sustainable competitive advantage comes from choosing a defensible strategic position: cost leadership, differentiation, or focus. The prescription is clear — pick a position, build capabilities around it, and defend it against imitation.

Clayton Christensen's Disruptive Innovation theory argues that incumbents' greatest strengths become their greatest vulnerabilities when disruption arrives from below. The very capabilities that make companies successful in their core markets blind them to threats from simpler, cheaper alternatives targeting underserved segments.

These frameworks are not merely different — they are in tension.

## Where Porter is Right

In structurally stable industries with high barriers to entry — pharmaceuticals, aerospace, professional services, infrastructure — Porter's framework remains the most reliable guide. The five forces analysis (supplier power, buyer power, competitive rivalry, threat of substitutes, threat of new entrants) provides a rigorous map of industry attractiveness.

In these sectors, competitive position can be held for decades. The strategic imperative is to build moats: scale advantages, switching costs, proprietary assets, and regulatory barriers.

## Where Christensen Wins

In technology-adjacent markets, media, retail, and financial services, Christensen's model better explains competitive dynamics. Netflix did not beat Blockbuster through superior execution in the existing model — it created a new model that made the existing one obsolete.

The pattern is consistent: the disruptor initially targets over-served customers (who don't need all the features of the incumbent product) or non-consumers (who couldn't access the market at all). It offers a simpler, cheaper, more convenient solution. The incumbent dismisses it. By the time the disruptor moves upmarket, it is too late.

## The Synthesis for Strategists

The most sophisticated strategists hold both frameworks simultaneously. Porter tells you how to defend your current position. Christensen tells you where existential threats are likely to emerge. The question is not which framework is correct — it is which one is most relevant to your specific competitive context right now.

For aspiring consultants, the ability to diagnose which framework applies — and to articulate why — is a mark of genuine strategic maturity.
    `,
  },
  {
    id: 6,
    category: 'Technology & Business',
    title: 'Generative AI and the Future of Knowledge Work',
    excerpt:
      'AI tools are reshaping consulting, finance, and strategy functions. This analysis examines where human expertise remains irreplaceable.',
    date: 'June 2024',
    readTime: '10 min read',
    slug: 'generative-ai-knowledge-work',
    content: `
## The Productivity Shock

Generative AI tools — large language models, code assistants, and document analysis platforms — are producing measurable productivity gains in knowledge work. Early studies suggest productivity improvements of 20-40% in well-defined analytical tasks: drafting documents, summarising research, generating code, and building financial models.

For professional services firms, the implications are significant. If an associate can produce a first-draft market analysis in two hours rather than eight, the economics of the traditional pyramid staffing model are under pressure.

## Where AI Adds the Most Value

The tasks where generative AI delivers the highest productivity uplift share common characteristics: they are well-defined, have clear quality criteria, and involve processing large quantities of text or data. Summarising earnings calls, drafting slide structures, and generating scenario models are all strong candidates.

In consulting specifically, AI is most powerful in the diagnosis and hypothesis-generation phases — scanning large datasets, identifying patterns, and structuring initial problem framings. This is precisely the work that junior analysts spend most of their time on.

## Where Human Expertise Remains Irreplaceable

Three areas remain robustly human: relationship management, contextual judgment, and ethical reasoning.

The ability to understand what a client is not saying — to read the political dynamics of a leadership team, to sense when a recommendation will fail not because it is wrong but because the organisation is not ready for it — is not encodable in a language model.

Strategic judgment in ambiguous, novel situations also remains human. AI systems perform well on tasks that resemble their training data. Genuinely novel strategic problems — a geopolitical event, an unexpected regulatory shift, a competitor's irrational move — require reasoning that goes beyond pattern-matching.

## The Graduate's Advantage

For those entering consulting, finance, or strategy in the next five years, the key insight is this: AI raises the floor for analytical work, which means the ceiling for human value shifts upward. The graduate who can frame the right question, interpret the AI's output critically, and communicate conclusions to a sceptical executive is more valuable than ever — not less.

The risk is for those who do neither: who can't match AI on volume and speed, but who also haven't developed the judgment and communication skills that remain distinctively human. That middle ground is where displacement will occur.
    `,
  },
]

export const categories = ['All', 'Consulting', 'Strategy', 'Business Analysis', 'Finance', 'Technology']
