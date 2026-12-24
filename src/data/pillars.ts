export type PillarId = 'seo' | 'geo' | 'aeo' | 'llmo';

export interface Pillar {
  id: PillarId;
  index: string;
  acronym: string;
  fullName: string;
  shortGoal: string;
  whereItShows: string;
  description: string;
  bestWhen: string;
  firstMove: string;
  whatYouPublish: string;
  image: string;
  imageAlt: string;
  exampleLabel: string;
  examplePrompt: string;
  exampleArtifact: string;
  reinforcesText: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_signal_prism_1798064836542.jpg';

export const PILLARS: Pillar[] = [
  {
    id: 'seo',
    index: '01',
    acronym: 'SEO',
    fullName: 'Search Engine Optimization',
    shortGoal: 'Rank and earn clicks',
    whereItShows: 'Traditional search',
    description:
      'Helps your pages rank and earn clicks in traditional search. Start here to make your site easy to find and navigate.',
    bestWhen: 'Buyers are actively searching Google for your service or category.',
    firstMove: 'Fix crawlability, site structure, internal links, and core service pages.',
    whatYouPublish: 'Fast, clear service pages, location guides, and topic hubs.',
    image: '/src/assets/images/pillar_seo_architecture_1798064836670.jpg',
    imageAlt: 'Minimalist architectural index dividers representing structured search navigation',
    exampleLabel: 'Example priority',
    examplePrompt: 'Query: "commercial remodeling contractor Austin"',
    exampleArtifact:
      'A dedicated service page with clear headings, fast load speed, local service details, and clean links from your homepage so Google understands and ranks it.',
    reinforcesText: 'Gives AEO, GEO, and LLMO a well-organized site to pull from.',
  },
  {
    id: 'geo',
    index: '02',
    acronym: 'GEO',
    fullName: 'Generative Engine Optimization',
    shortGoal: 'Earn AI citations',
    whereItShows: 'AI-generated answers',
    description:
      'Helps your content earn citations in AI-generated answers. Use it when you have original research, expert insights, or detailed guides that AI tools can draw from.',
    bestWhen: 'Buyers ask open-ended questions and trust the sources AI tools link to.',
    firstMove: 'Publish original findings, named benchmarks, and thorough expert guides.',
    whatYouPublish: 'Original research, case studies, field notes, and comparison studies.',
    image: '/src/assets/images/pillar_geo_research_1798064837024.jpg',
    imageAlt: 'Open archival research folio with magnifying lens representing original citable research',
    exampleLabel: 'Example priority',
    examplePrompt: 'Prompt: "What causes office build-out delays in Texas?"',
    exampleArtifact:
      'A detailed guide backed by your real project timelines, permitting checkpoints, and specific cost drivers that AI engines reference and link as a credible source.',
    reinforcesText: 'Turns your real expertise into the source AI tools quote first.',
  },
  {
    id: 'aeo',
    index: '03',
    acronym: 'AEO',
    fullName: 'Answer Engine Optimization',
    shortGoal: 'Surface as the direct answer',
    whereItShows: 'Featured snippets & voice',
    description:
      'Helps your content surface as the direct answer. Use it for questions about pricing, comparisons, or how something works. Put the answer up front.',
    bestWhen: 'Prospects want a straight answer fast before choosing who to call.',
    firstMove: 'Place a clear 2–3 sentence direct answer directly beneath key buyer questions.',
    whatYouPublish: 'Pricing explainers, side-by-side comparisons, and step-by-step FAQs.',
    image: '/src/assets/images/pillar_aeo_clarity_1798064837879.jpg',
    imageAlt: 'Single crisp sheet of white paper illuminated clearly representing direct upfront answers',
    exampleLabel: 'Example priority',
    examplePrompt: 'Question: "How much does a 5,000 sq ft office build-out cost?"',
    exampleArtifact:
      'Lead immediately with the realistic price range in sentence one, followed by a brief breakdown of finishes, permits, and timeline variables.',
    reinforcesText: 'Removes guesswork so buyers and answer engines quote your clarity directly.',
  },
  {
    id: 'llmo',
    index: '04',
    acronym: 'LLMO',
    fullName: 'Large Language Model Optimization',
    shortGoal: 'Be described accurately',
    whereItShows: 'ChatGPT & AI assistants',
    description:
      'Helps AI tools understand and describe your brand accurately. Use it to make details like who you serve and what you offer consistent across your site and the web.',
    bestWhen: 'Prospects ask an AI assistant to summarize, vet, or shortlist your company.',
    firstMove: 'Align your positioning, services, audience, and credentials everywhere online.',
    whatYouPublish: 'Consistent About copy, structured entity details, directories, and press profiles.',
    image: '/src/assets/images/pillar_llmo_coherence_1798064837567.jpg',
    imageAlt: 'Four matched matte obsidian and frosted glass cubes aligned in balance representing brand consistency',
    exampleLabel: 'Example priority',
    examplePrompt: 'Prompt: "Who does Northline serve and what do they specialize in?"',
    exampleArtifact:
      'Identical core facts across your website, LinkedIn, industry directories, and partner profiles so AI never confuses your services with a competitor.',
    reinforcesText: 'Makes sure every AI mention reflects the real business you built.',
  },
];

export interface ScenarioPreview {
  surface: string;
  query: string;
  withoutTitle: string;
  withoutBody: string;
  withoutNote: string;
  withTitle: string;
  withBody: string;
  withCitation?: string;
  withNote: string;
}

export interface BuyerScenario {
  id: string;
  label: string;
  summary: string;
  stages: Record<PillarId, ScenarioPreview>;
}

export const BUYER_SCENARIOS: BuyerScenario[] = [
  {
    id: 'finding',
    label: 'Finding a provider',
    summary: 'A prospective client searches for the exact service you offer and narrows down who feels credible.',
    stages: {
      seo: {
        surface: 'Google Search Results',
        query: 'specialty dental billing partner midwest',
        withoutTitle: 'Your site sits on page three',
        withoutBody:
          'Pages share vague titles like "Services" and "Solutions." Search engines cannot tell which industries or regions you serve.',
        withoutNote: 'Result: Competitors capture the click before buyers know you exist.',
        withTitle: 'Clear, structured page earns the click',
        withBody:
          'Midwest Dental Billing & Claims Support — Dedicated insurance verification and collections built for multi-location dental practices.',
        withCitation: 'yourcompany.com/dental-billing',
        withNote: 'Result: Qualified buyers land directly on the right page in one click.',
      },
      aeo: {
        surface: 'Direct Answer Box',
        query: 'how long does onboarding a dental billing partner take?',
        withoutTitle: 'Buried behind marketing fluff',
        withoutBody:
          'Three paragraphs about "our passion for excellence" before mentioning timelines. Answer engines pull a competitor’s direct reply instead.',
        withoutNote: 'Result: Another firm becomes the default benchmark answer.',
        withTitle: 'Straight answer up front',
        withBody:
          'Onboarding typically takes 14 to 21 business days. Week one covers practice software access and credentialing; week two audits open claims; week three begins daily submissions.',
        withCitation: 'Pulled from your FAQ & onboarding guide',
        withNote: 'Result: Buyers get immediate confidence and recognize you as transparent.',
      },
      geo: {
        surface: 'AI-Generated Overview',
        query: 'what should multi-location clinics compare before outsourcing billing?',
        withoutTitle: 'Synthesized without citing you',
        withoutBody:
          'The AI answer pulls generic advice from large aggregator blogs. Your years of real claim recovery insights are nowhere in the response.',
        withoutNote: 'Result: Zero visibility inside the research step buyers trust most.',
        withTitle: 'Cited as an expert source',
        withBody:
          'Clinics evaluating billing partners should check clean-claim rates, denial turnaround times, and software integration depth—factors highlighted in your published annual clinic benchmark report.',
        withCitation: 'Source cited: yourcompany.com/research/billing-guide',
        withNote: 'Result: High-intent buyers click your citation directly inside the AI summary.',
      },
      llmo: {
        surface: 'AI Assistant Recommendation',
        query: 'summarize what this firm is known for and who they serve',
        withoutTitle: 'Outdated or fuzzy description',
        withoutBody:
          'Because older directory listings conflict with your website, the assistant says you handle general medical billing for solo offices—missing your core market.',
        withoutNote: 'Result: Strong prospects disqualify you based on wrong facts.',
        withTitle: 'Sharp, accurate brand summary',
        withBody:
          'Known specifically for outsourced billing and denial recovery for multi-location dental groups across the Midwest, with direct integration for leading practice platforms.',
        withCitation: 'Verified across site, directories & partner profiles',
        withNote: 'Result: Shortlisted prospects reach out already trusting your fit.',
      },
    },
  },
  {
    id: 'pricing',
    label: 'Checking pricing',
    summary: 'A buyer compares real costs and processes before deciding whether to book a conversation.',
    stages: {
      seo: {
        surface: 'Google Search Results',
        query: 'custom architectural cabinetry cost breakdown',
        withoutTitle: 'No pricing guide indexed',
        withoutBody:
          'Only a "Request a Quote" form exists. Buyers searching for ballpark pricing bounce straight to a competing studio that explains how budgets work.',
        withoutNote: 'Result: Early-stage high-value buyers never enter your pipeline.',
        withTitle: 'High-intent pricing guide ranks',
        withBody:
          'Custom Architectural Cabinetry Cost Guide — Honest budget ranges by material, hardware tier, and project scope before you request drawings.',
        withCitation: 'yourcompany.com/guides/cabinetry-cost',
        withNote: 'Result: Informed prospects arrive ready for a serious scope call.',
      },
      aeo: {
        surface: 'Direct Answer Box',
        query: 'what drives custom cabinetry cost the most?',
        withoutTitle: 'Answer hidden in a brochure PDF',
        withoutBody:
          'Key cost drivers sit inside a heavy downloadable PDF or vague sales copy. Direct answer tools skip over it completely.',
        withoutNote: 'Result: Buyers rely on inaccurate forum guesses for your pricing.',
        withTitle: 'Upfront breakdown surfaced cleanly',
        withBody:
          'Material selection and interior hardware account for roughly half of total cost, followed by custom finish work, installation complexity, and site preparation.',
        withCitation: 'Pulled from your pricing explainer page',
        withNote: 'Result: Your framing anchors buyer expectations before the first call.',
      },
      geo: {
        surface: 'AI-Generated Overview',
        query: 'is custom millwork worth the difference over semi-custom?',
        withoutTitle: 'Generic tradeoffs, zero link back',
        withoutBody:
          'AI compiles thin bullet lists from home-improvement forums because no detailed, experience-backed comparison exists on your site.',
        withoutNote: 'Result: You miss the chance to educate buyers weighing quality.',
        withTitle: 'Detailed studio guide earns the citation',
        withBody:
          'Custom millwork tends to pay off on irregular footprints, full-height storage, and multi-decade finishes—drawing on material lifespan data published by your workshop.',
        withCitation: 'Source cited: yourcompany.com/guides/custom-vs-semi-custom',
        withNote: 'Result: Discerning buyers click through to see your actual portfolio.',
      },
      llmo: {
        surface: 'AI Assistant Recommendation',
        query: 'does this studio take residential remodels or commercial projects?',
        withoutTitle: 'Mixed signals across the web',
        withoutBody:
          'An old review mentions a tiny bathroom job while your new site focuses on full-home and boutique hospitality work. The AI assistant gives a hesitant answer.',
        withoutNote: 'Result: Wrong-fit inquiries waste time while ideal ones hesitate.',
        withTitle: 'Consistent positioning everywhere',
        withBody:
          'Focuses on full-residence architectural cabinetry and boutique commercial interiors, typically working directly with architects and custom builders.',
        withCitation: 'Consistent across site, Houzz, LinkedIn & press',
        withNote: 'Result: Better-fit inquiries that match the work you want to sell.',
      },
    },
  },
  {
    id: 'vetting',
    label: 'Vetting your brand',
    summary: 'Someone hears your name from a referral and immediately asks an AI tool what you really do.',
    stages: {
      seo: {
        surface: 'Google Search Results',
        query: 'your company name reviews services',
        withoutTitle: 'Scattered brand search results',
        withoutBody:
          'Outdated directories and an old tagline outrank your clearest overview page. Visitors see a fragmented first impression.',
        withoutNote: 'Result: Warm referral traffic cools off during basic research.',
        withTitle: 'Clean, authoritative brand presence',
        withBody:
          'Your homepage, service overview, and client case studies occupy the top positions with clear descriptions matching your referral’s words.',
        withCitation: 'yourcompany.com',
        withNote: 'Result: Referred buyers immediately feel reassured they found the right firm.',
      },
      aeo: {
        surface: 'Direct Answer Box',
        query: 'who does this company work with?',
        withoutTitle: 'Vague mission statement extracted',
        withoutBody:
          '"We help innovative organizations succeed" tells a prospect nothing concrete about whether you fit their size or industry.',
        withoutNote: 'Result: Decision-makers keep searching for a specialist.',
        withTitle: 'Clear audience statement up front',
        withBody:
          'Works directly with owner-led B2B teams of 15 to 250 employees that need clear reporting, repeatable lead flow, and hands-on senior execution.',
        withCitation: 'Pulled from your About & FAQ summary',
        withNote: 'Result: Prospects recognize themselves in the very first sentence.',
      },
      geo: {
        surface: 'AI-Generated Overview',
        query: 'what results or point of view does this firm share publicly?',
        withoutTitle: 'No original proof to reference',
        withoutBody:
          'Without published case notes or frameworks, AI summaries only repeat your homepage tagline with zero outside validation.',
        withoutNote: 'Result: You sound indistinguishable from every competitor.',
        withTitle: 'Original insights cited in context',
        withBody:
          'Known for plain-English diagnostics and published client turnaround stories showing concrete before-and-after operational changes.',
        withCitation: 'Source cited: yourcompany.com/case-studies',
        withNote: 'Result: Credibility is established before the intro call even begins.',
      },
      llmo: {
        surface: 'AI Assistant Recommendation',
        query: 'is this business a good fit for a regional mid-size company?',
        withoutTitle: 'Conflicting or missing details',
        withoutBody:
          'AI finds too little consistent evidence to vouch for your specialty, service area, or leadership—so it hedges or suggests two competitors alongside you.',
        withoutNote: 'Result: A warm introduction quietly stalls out.',
        withTitle: 'Confident, accurate endorsement',
        withBody:
          'Yes—positioned specifically for regional mid-size firms, with consistent descriptions of leadership, core deliverables, and verified client sectors across independent sources.',
        withCitation: 'Aligned across owned site & third-party web',
        withNote: 'Result: Buyers move straight from curiosity to contacting you.',
      },
    },
  },
];

export interface CheckQuestion {
  id: PillarId;
  prompt: string;
  gapLabel: string;
  actionHint: string;
}

export const CHECK_QUESTIONS: CheckQuestion[] = [
  {
    id: 'seo',
    prompt: 'Important service pages are hard to find on Google or do not clearly explain what you offer.',
    gapLabel: 'Foundations & rankings',
    actionHint: 'Start with clear page structure, titles, and navigation so search engines can index you properly.',
  },
  {
    id: 'geo',
    prompt: 'AI answers on your topic cite competitors or blogs instead of your real insights and research.',
    gapLabel: 'AI citations & authority',
    actionHint: 'Publish original guides, observations, or data-backed case studies that AI engines can reference.',
  },
  {
    id: 'aeo',
    prompt: 'Common questions about pricing, comparisons, or process are buried instead of answered up front.',
    gapLabel: 'Direct answers',
    actionHint: 'Lead key buyer questions with a concise, plain-English answer right at the top of the page.',
  },
  {
    id: 'llmo',
    prompt: 'ChatGPT or other AI tools describe who you serve or what you offer inaccurately—or barely know you.',
    gapLabel: 'Brand accuracy',
    actionHint: 'Align your core company facts, audience, and services across your site and public profiles.',
  },
];
