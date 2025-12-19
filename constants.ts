
import { Section, ResourceType, KeyConcept } from './types';

export const KEY_CONCEPTS: KeyConcept[] = [
  { role: 'King', concept: 'Content', color: 'bg-blue-600' },
  { role: 'Queen', concept: 'Context', color: 'bg-purple-600' },
  { role: 'Secret Sauce', concept: 'Feedback & Eval', color: 'bg-orange-500' },
  { role: 'God', concept: 'Distribution', color: 'bg-emerald-600' }
];

export const DATA: Section[] = [
  {
    id: 'tech-stack',
    title: 'Tech Stack & Automation',
    icon: 'Terminal',
    subsections: [
      {
        title: 'Core AI Skills & Automations',
        resources: [
          { title: 'n8n Claude Skills Image 1', url: 'https://www.dropbox.com/scl/fi/vi09yuw4udytv6kb1fd9c/n8n-skills-claude.jpeg.png?rlkey=qj5ztrpwkfz31zpzr53r29yn4&dl=0', type: ResourceType.IMAGE },
          { title: 'n8n Claude Skills Image 2', url: 'https://www.dropbox.com/scl/fi/woiovr5q4xdjvivs946zg/IMG_C954917F4050-1.jpeg?rlkey=w1tpchrc1emkq2noq3k7jno7m&dl=0', type: ResourceType.IMAGE },
          { title: '5 Boring n8n AI Automations', url: 'https://www.dropbox.com/scl/fi/bxirzm09diswofbllvngn/5-Boring-n8n-AI-Automations-That-Do-the-Work-for-You-Part-1-by-Kalash-Vasaniya-Medium.webloc?rlkey=odyae9ki39zkv0pqk33gqv7fd&dl=0', type: ResourceType.WEBLOC },
          { title: 'How to Automate ANYTHING', url: 'https://www.dropbox.com/scl/fi/eveuqf34ypwu9i4ggu49k/How-to-automate-ANYTHING.pdf?rlkey=5by2lnr7pvbqb2lymmh50fa9u&dl=0', type: ResourceType.PDF },
          { title: 'Automate Sentiment Analysis (Zapier)', url: 'https://agents.zapier.com/copy/f10a0a75-a40c-4cd6-9a49-d1faf6e50108', type: ResourceType.LINK },
          { title: 'Rocket Templates', url: 'https://www.rocket.new/templates', type: ResourceType.LINK }
        ]
      },
      {
        title: 'Agents & Scraping',
        resources: [
          { title: 'Agent Building: ExpressAI', url: 'https://www.dropbox.com/scl/fi/7djje2zoiirp7ntsctxa2/expressAI.png?rlkey=d8ixsbuyvyc9o1i7zi4a8aa8y&dl=0', type: ResourceType.IMAGE },
          { title: 'Agent TARS Architecture', url: 'https://www.dropbox.com/scl/fi/ul2nxct5bdj7586a7ciuk/AgentTARs.png?rlkey=wrghvyeb0r2k781r92ea8a03w&dl=0', type: ResourceType.IMAGE },
          { title: 'Firecrawler: Web Crawling', url: 'https://www.dropbox.com/scl/fi/lm01m4u7ouiw52ts4h1eh/firecrawler.png?rlkey=5q9l5wz3dpqbo21lnm2yreq1u&dl=0', type: ResourceType.IMAGE },
          { title: 'Google Scraping Startup (Jina)', url: 'https://www.dropbox.com/scl/fi/92wjgnqc9emn2r9hqzcl9/Meet-the-Google-Scraping-Startup-Used-by-ChatGPT-Cursor-and-Perplexity-The-In.pdf?rlkey=698qbalfjpdn2dugqusyhbygr&dl=0', type: ResourceType.PDF },
          { title: 'Google Agent Pack', url: 'https://www.dropbox.com/scl/fi/fxw78zysyj0csshw78in7/googlePackAgent.png?rlkey=ex5wor13s1kke3jwsstl089i4&dl=0', type: ResourceType.IMAGE },
          { title: 'Automated Listen Agent', url: 'https://www.dropbox.com/scl/fi/joa5qqx1999c7n2vjez7t/Screenshot-2025-12-17-at-13.41.31.png?rlkey=rzr8wt3483p9jtftt2xulpd9r&dl=0', type: ResourceType.IMAGE }
        ]
      },
      {
        title: 'Engineering Frameworks',
        resources: [
          { title: 'Ex-Cursor Engineer Hack', url: 'https://www.dropbox.com/scl/fi/x9j0rw0hdx3mc0v4pkzji/Ex-Cursor-engineer-showed-me-this-hack.-Changed-how-I-code-forever.-I-built-a.pdf?rlkey=uyrsqctntk16hp3nm9i3ujdr8&dl=0', type: ResourceType.PDF },
          { title: 'MarkItDown: Microsoft Python Tool', url: 'https://www.dropbox.com/scl/fi/b0ckbwqd3ftdxy8v5s5mf/GitHub-microsoft-markitdown-Python-tool-for-converting-files-and-office-docum.pdf?rlkey=ccsfxsm97zswkvis6w8ooldko&dl=0', type: ResourceType.PDF },
          { title: '20 Open Source SaaS Tools', url: 'https://www.dropbox.com/scl/fi/ml46yme86patxyjkrao2s/Paying-for-software-is-stupid-20-open-source-SaaS-tools-to-destroy-your-SaaS-bills-by-Tari-Ibaba-Coding-Beauty-Jun-2025-Medium.webloc?rlkey=vr630x9ylqnga8xpqm4ea6b2f&dl=0', type: ResourceType.WEBLOC },
          { title: 'Gumloop: Social Listening', url: 'https://www.dropbox.com/scl/fi/638yb3k00ei7plsnlechv/gumloop.png?rlkey=5chjfbe31edu3hgnjwxj7r3ql&dl=0', type: ResourceType.IMAGE },
          { title: 'Crawling Documentation Feature', url: 'https://www.dropbox.com/scl/fi/h1f18q3t4pgmbg7rcoc6a/Screenshot-2025-06-13-at-8.44.10.png?rlkey=nc26edr5g1cvlk1vz5ozjq8ap&dl=0', type: ResourceType.IMAGE }
        ]
      }
    ]
  },
  {
    id: 'product-biz',
    title: 'Product & Business Strategy',
    icon: 'Briefcase',
    subsections: [
      {
        title: 'Strategy & Growth',
        resources: [
          { title: 'Scaling Lenny\'s Newsletter to 1M', url: 'https://www.dropbox.com/scl/fi/354hxm6mnl5dw7n3l8mbh/Lenny-Newsletter-1-000-000.pdf?rlkey=lgwe4xihhxkvy8bxwcf1apa0s&dl=0', type: ResourceType.PDF },
          { title: 'Building Products in Age of AI', url: 'https://www.dropbox.com/scl/fi/r4whfuilz82wts3vsr0cb/Building-Products-in-the-Age-of-AI-UX-Collective.webloc?rlkey=wyx19tt35nf6wwbwfbfvyy2tx&dl=0', type: ResourceType.WEBLOC },
          { title: 'How to build PM tools (Substack)', url: 'https://www.dropbox.com/scl/fi/v499hgk9k1q95otma0e0x/Lenny-s-Newsletter-Lenny-Rachitsky-Substack.webloc?rlkey=01z2x8j9u3ejnli944ghfwaqr&dl=0', type: ResourceType.WEBLOC },
          { title: 'Strategy for Taxila Business', url: 'https://www.dropbox.com/scl/fi/qdemqx3e2sgxdnhv7pikq/StrategyForTaxilaBusiness-Ashish.txt?rlkey=ap3abn84a2m6eld2opn1mz3q6&dl=0', type: ResourceType.TEXT },
          { title: 'Clay Model: Building Moats', url: 'https://www.dropbox.com/scl/fi/ipam593l6n4npqgrd380y/ClayModel.png?rlkey=khpzlujbgy6girt7q7rz5x1ud&dl=0', type: ResourceType.IMAGE },
          { title: 'AI Native Startup: Dan Shipper', url: 'https://www.dropbox.com/scl/fi/ndo9ww12uco84h6qg2hx3/Gmail-The-AI-native-startup_-5-products-7-figure-revenue-100-AI-written-code-_-Dan-Shipper-co-founder_CEO-of-Every.pdf?rlkey=2eb828safkcrnz8bws60hns11&dl=0', type: ResourceType.PDF }
        ]
      },
      {
        title: 'Business Models & Competitive Intel',
        resources: [
          { title: 'OpenEvidence Case Study', url: 'https://www.dropbox.com/scl/fi/w9ul0do2sf6omt1v464fw/OpenEvidence-Business-Case_-Monetization-Strategy-Analysis.pdf?rlkey=wgmld9q2m8tdv5unowmc7s990&dl=0', type: ResourceType.PDF },
          { title: 'OpenEvidence vs UpToDate', url: 'https://www.dropbox.com/scl/fi/b5fw5jmcpqdav6xwsxzvq/openEvidence-UpToDate.png?rlkey=2olfhensijw3hpdt1e1qd1d9b&dl=0', type: ResourceType.IMAGE },
          { title: 'Distyl AI: Enterprise Distiller', url: 'https://distyl.ai/distiller/', type: ResourceType.LINK },
          { title: 'Hospitalogy: Healthcare Newsletter', url: 'https://www.dropbox.com/scl/fi/00i3azempi9gmmlkcw9i2/Hospitalogy-A-healthcare-industry-newsletter-covering-the-latest-across-strategy-finance-M-A-and-innovation.webloc?rlkey=ghukeww29uskh8e0frzkrybj4&dl=0', type: ResourceType.WEBLOC },
          { title: 'Market Valuation From Prompt', url: 'https://manus.im/share/FJluiQ5X6KZTNLWbEB3uL0?replay=1', type: ResourceType.LINK }
        ]
      }
    ]
  },
  {
    id: 'features',
    title: 'Product Features & UX',
    icon: 'Layers',
    subsections: [
      {
        title: 'UI Design & Intelligence Features',
        resources: [
          { title: 'KYC (Know Your Cannabis) Concept', url: 'https://upgrader.gapminder.org/q/85/', type: ResourceType.LINK },
          { title: 'Key Moments Section Idea', description: 'YouTube-style timestamps for finance reports.', type: ResourceType.TEXT },
          { title: 'Report Design: Green Headings', url: 'https://www.dropbox.com/scl/fi/bhtywafjm8dmb4m77wmgz/HOWTOWRITE-Trade-War-Looms-Painkiller-and-Building-a-Meaningful-Life.pdf?rlkey=f88h2xasb5dsvqhmqmuerroqy&dl=0', type: ResourceType.PDF },
          { title: 'Shorts: Story Idea Format', url: 'https://www.dropbox.com/scl/fi/aqvs6j6yk7m3512h571h6/Shots-StoryIdea-Can-cannabis-drinks-shake-up-the-US-alcohol-industry_.pdf?rlkey=1h5wl2djuaqa9dcsrzqnztlgj&dl=0', type: ResourceType.PDF },
          { title: 'Prediction Logic (Hacker News)', url: 'https://www.dropbox.com/scl/fi/82m4xemv3dmagayuk779b/Gmail-I-Cloned-2-000-Hacker-News-Users-to-Predict-Viral-Posts.pdf?rlkey=m0pyrbzps85ilvstiaic46vya&dl=0', type: ResourceType.PDF },
          { title: 'Recap Feature Concept', url: 'https://www.dropbox.com/scl/fi/k50pfk4nviz7v8fz2prvr/recap.jpeg.png?rlkey=d0ppr2fjms937nncmyvxpjvm3&dl=0', type: ResourceType.IMAGE }
        ]
      },
      {
        title: 'Data Visualization',
        resources: [
          { title: 'Sci-Fi Dashboard Python', url: 'https://medium.com/data-science-collective/build-a-sleek-sci-fi-dashboard-with-python-and-dash-0fccf536af3a', type: ResourceType.LINK },
          { title: 'Plotset Visualization Gallery', url: 'https://plotset.com/gallery', type: ResourceType.LINK },
          { title: 'Visual Capitalist Reference', url: 'https://www.visualcapitalist.com/', type: ResourceType.LINK },
          { title: 'Leafwell Research Dashboard', url: 'https://leafwell.com/research/dashboard', type: ResourceType.LINK },
          { title: 'Data Extraction Tool', url: 'https://www.dropbox.com/scl/fi/g4ncogyoh4j7gdxtcprg2/extract-data.jpeg.png?rlkey=6j4g170q887uvpupru9prjm10&dl=0', type: ResourceType.IMAGE }
        ]
      }
    ]
  },
  {
    id: 'knowledge-research',
    title: 'Knowledge & Prompting',
    icon: 'Search',
    subsections: [
      {
        title: 'Advanced Prompting Techniques',
        resources: [
          { title: 'DSPy: Stop Writing Prompts', url: 'https://www.dropbox.com/scl/fi/zbcgbxl1rzar1q25vaa98/I-ve-Stopped-Writing-Prompts-DSPy-Does-It-Better.webloc?rlkey=b2qex8lpfgm2zvqqd6uhatamq&dl=0', type: ResourceType.WEBLOC },
          { title: '6 Pattern Prompt Engineering', url: 'https://www.dropbox.com/scl/fi/ey27zqn1d1y2596v0zn7i/After-1000-hours-of-prompt-engineering-I-found-the-6-patterns-that-actually-matter-_-r_PromptEngineering.pdf?rlkey=x46gd07faeo1ez6z9m97mxanf&dl=0', type: ResourceType.PDF },
          { title: 'Prompting Fundamentals 2.0', url: 'https://www.dropbox.com/scl/fi/du6x1cje3le84gomxbclu/prompting-2.pdf?rlkey=oql7rozvmq0o9hqq1q4tw8nwj&dl=0', type: ResourceType.PDF },
          { title: 'Prompting Techniques PDF', url: 'https://www.dropbox.com/scl/fi/bq34ex5v1no5dznpqnekp/promptingTechnique.pdf?rlkey=101n2ste3f6az8ide0zpnq0i8&dl=0', type: ResourceType.PDF },
          { title: 'Context Engineering: Claude/Gemini', url: 'https://www.dropbox.com/scl/fi/cvjhcg67gu9aw15nc1ung/10-ChatGPT-Claude-AI-and-Gemini-Prompts-for-Faster-Academic-Reading-by-Vugar-Ibrahimov-Medium.webloc?rlkey=1k1pny7b3k91phnenv9co5w1d&dl=0', type: ResourceType.WEBLOC }
        ]
      },
      {
        title: 'Research & Search Tools',
        resources: [
          { title: 'Google Search Tips & Tricks', url: 'https://www.dropbox.com/scl/fi/49wp6oc3y7ctgjlmtqx1c/GoogleSearchTips.pdf?rlkey=ej0yfxl6einnecxltmtt1o8kr&dl=0', type: ResourceType.PDF },
          { title: 'Google Scholar Labs', url: 'https://www.dropbox.com/scl/fi/m3lhmdeketm7w1lf3i6hx/GoogleScholar.png?rlkey=xa8jaxal7nwqmsiwm0b52ojmh&dl=0', type: ResourceType.IMAGE },
          { title: 'Retraction Watch Integration', url: 'https://retractionwatch.com/', type: ResourceType.LINK },
          { title: 'Building Eval Systems (Lenny)', url: 'https://www.lennysnewsletter.com/p/building-eval-systems-that-improve', type: ResourceType.LINK }
        ]
      }
    ]
  }
];
