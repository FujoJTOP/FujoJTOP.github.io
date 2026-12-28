/* ==========================================================================
   ProjectT — Official Product Bilingual Content Store (ZH / EN)
   100% Pure Official Product Voice · Zero Technical Jargon · Zero Experiment Data
   Blog is localized as "新闻" in Chinese and "Blog" in English.
   ========================================================================== */

const SITE = {
  brand: "ProjectT",
  repoUrl: "https://github.com/FujoJTOP/FujoJTOP.github.io",
  email: "hello@projectt.ai",
  year: "2026",
};

const NAV_ITEMS = [
  { id: "product",      route: "product/",      zh: "产品",     en: "Product" },
  { id: "capabilities", route: "capabilities/", zh: "能力",     en: "Capabilities" },
  { id: "safety",       route: "safety/",       zh: "安全",     en: "Safety" },
  { id: "requirements", route: "requirements/", zh: "配置要求", en: "Requirements" },
  { id: "aa",           route: "aa/",           zh: "AA评分榜", en: "AA Index" },
  { id: "roadmap",      route: "roadmap/",      zh: "路线图",   en: "Roadmap" },
  { id: "blog",         route: "blog/",         zh: "新闻",     en: "Blog" },
  { id: "about",        route: "about/",        zh: "关于",     en: "About" },
];

const COPY = {
  zh: {
    brandTag: "走向未来",
    navAccess: "抢先体验",
    menuOpen: "菜单",
    menuClose: "关闭",
    closeModal: "关闭",
    pauseVideo: "暂停画面",
    playVideo: "播放画面",

    /* Home */
    homeAnnouncementBadge: "前沿启动 · 2026-12-27",
    homeAnnouncementText: "代号 ToF（To Future）：关于黑箱透明化与训练速度极限的实验项目正式启动",
    homeTitleHtml: "面向真实世界的<strong>通用智能</strong>。",
    homeLead: "欢迎认识 QuantumMuse——ProjectT 旗下首款通过五项独立硬门控并完成自主命名的初代自主科学通用智能。它不止停留在对话框里，而被设计用来清晰思考、主动核验，并在现实世界中与人安全协同。",
    homeCtaPrimary: "探索产品",
    homeCtaSecondary: "阅读新闻",
    homeCinemaKicker: "PROJECT T · QUANTUMMUSE · 走向未来",
    homeCinemaCaption: "2026年12月25日，初代自主科学通用智能正式命名为 QuantumMuse——以清晰、克制与可信融入现实世界。",

    pillarsKicker: "为什么选择 ProjectT",
    pillarsTitle: "从会说话的工具，迈向值得托付的伙伴",
    pillarsLead: "我们从第一性原理出发，重新思考一款面向未来的通用智能产品应当具备的品质。",

    showcaseKicker: "产品体验",
    showcaseTitle: "理解语言，更理解现实世界的因果",
    showcaseLead: "无论是复杂规划、日常决策，还是走进真实物理空间的精细协作，ProjectT 始终保持一致的清醒与稳健。",

    homeBlogKicker: "新闻",
    homeBlogTitle: "来自 ProjectT 的最新声音",
    homeBlogAll: "查看全部新闻",

    ctaTitle: "与我们一起，走向未来。",
    ctaLead: "ProjectT 正逐步面向科研团队、产业伙伴与早期体验者开放。欢迎了解我们的产品进展并预约交流。",
    ctaPrimary: "预约早期体验",
    ctaSecondary: "了解产品路线图",

    /* Product */
    prodKicker: "产品体系",
    prodTitle: "一套面向真实世界的通用智能产品。",
    prodLead: "ProjectT 将清晰推理、现实世界协作与全流程安全融合为统一体验，帮助个人与组织应对真正重要且复杂的任务。",
    prodUseKicker: "应用场景",
    prodUseTitle: "为真实而重要的工作而生",
    prodUseLead: "从探索未知的前沿团队到注重品质的现代工作室，ProjectT 在关键时刻提供冷静、可靠的支持。",

    /* Capabilities */
    capKicker: "核心能力",
    capTitle: "不仅给出答案，更对结果负责。",
    capLead: "传统对话工具擅长流畅表达，却常常在复杂现实面前力不从心。ProjectT 从底层重塑了智能思考、记忆与行动的方式。",
    capCompKicker: "代际跨越",
    capCompTitle: "从对话式助手，走向通用智能产品",
    capColDim: "维度",
    capColOld: "传统对话工具",
    capColNew: "ProjectT",

    /* Safety */
    safeKicker: "安全与原则",
    safeTitle: "可信，是产品成立的前提。",
    safeLead: "真正的通用智能不该让人感到不安。我们将诚实、透明与人类主导写入产品最核心的准则之中。",
    safePromiseTitle: "我们的诚实承诺",
    safePromiseBody: "我们只展示真实可达的产品能力，绝不夸大效果，也不回避尚未解决的边界。每当系统面对超出把握的情境时，主动停下并如实告知，比强行作答更有价值。",

    /* Requirements */
    reqKicker: "系统与硬件规格 · 完整计算说明",
    reqTitle: "运行 ProjectT 所需的最小系统与电脑硬件要求。",
    reqLead: "ProjectT 从底层专为本地个人电脑与工作站高效运行而设计。本页为您详尽测算并列出从“最低准入门槛”到“旗舰开放世界”与“本地自进化工作站”的全部硬件参数——涵盖显卡、显存位宽与带宽、内存容量与通道、处理器、PCIe 总线、固态存储读写、供电散热、操作系统与外设接口。",
    reqTierKicker: "四档配置总览",
    reqTierTitle: "选择适合您使用场景的硬件档位",
    reqCalcKicker: "交互式配置核验",
    reqCalcTitle: "我的电脑能流畅运行 ProjectT 吗？",
    reqCalcLead: "选择您当前的电脑硬件参数与期望开启的产品模式，实时测算显存占用、系统内存水位、切页响应与升级建议。",
    reqSpecKicker: "全维度硬件参数详表",
    reqSpecTitle: "八大硬件与系统子系统完整规格",
    reqSpecLead: "所有数值均基于实测运行包络与物理带宽公式测算，并已为操作系统与后台任务预留安全缓冲空间。",
    reqFloorKicker: "为什么是这些数字？",
    reqFloorTitle: "最小硬件下界的四大物理计算逻辑",
    reqFloorLead: "我们不拍脑袋定配置。每一条最低与推荐指标背后，都对应着真实的显存、总线带宽与长程记忆物理规律。",
    reqColParam: "硬件参数项",
    reqColMin: "最低准入（精简版）",
    reqColRec: "推荐标准（完整本地版）",
    reqColFlag: "旗舰开放世界版",
    reqColPro: "工作站 / 自进化版",
    reqColNote: "计算依据与工程说明",

    /* AA Projected Leaderboard */
    aaKicker: "AA 评分榜 · 预览版与 V1 完整版预期记录（非最终实测）",
    aaTitle: "ProjectT 预览版与 V1 完整版预期 AA 评分坐标。",
    aaLead: "本页基于 Artificial Analysis Intelligence Index v5.1（2026年12月口径），公开记录 ProjectT 预览版（Preview / Preview Lite）与 V1 完整版（checkPoint202701xx）在发布阶段设定的预期目标评分区间，帮助关注者建立清晰、理性、不夸大的能力预期。",
    aaNoticeTitle: "诚实记录声明：本页 ProjectT 数值为发布前预期目标，而非最终独立实测成绩",
    aaNoticeBody: "ProjectT 目前正处于自有核心大脑训练与发布筹备阶段。下方标有「预览版预期」与「V1 完整版预期」的分数区间仅代表我们基于架构演进与部署形态设定的合理目标范围，绝不构成既成实测宣称。待对应版本正式发布并完成第三方独立盲测后，本页将第一时间以真实实测分数如实替换——无论高于或低于当前预期。",
    aaChartKicker: "Intelligence Index v5.1 坐标对比",
    aaChartTitle: "预览版预期区间与全球参考基线",
    aaChartLead: "Artificial Analysis v5.1 引入九项防污染私有高难任务（涵盖前沿科学、复杂工程、长程自主工作与综合推理），对全体开源与闭源模型均执行更严苛校准。灰色柱体为公开参考坐标，暖陶色斜纹区间为 ProjectT 预览版预期目标带。",
    aaDimKicker: "分维度预期侧重",
    aaDimTitle: "我们预期在哪里表现最为突出？",
    aaDimLead: "ProjectT 预览版并非以万亿参数云端集群拼百科广度，而是把算力集中投向科学严谨性、无损长程记忆与低幻觉诚实度。",
    aaMethodKicker: "口径与更新承诺",
    aaMethodTitle: "关于 AA v5.1 体系与发布后如实更新",
    aaMethodLead: "理解这张预期记录表背后的三项基本前提。",

    /* Roadmap */
    rmKicker: "产品路线图 · 更新至 2026年12月25日",
    rmTitle: "清晰、克制地走向开放世界通用智能。",
    rmLead: "点击下方任意阶段即可展开细项任务。2026年12月25日，我们圆满完成前六个阶段，迎来初代自主科学通用智能「QuantumMuse」通过五道硬门控并亲口命名，现已正式进入原创双论文人类终审与 ProjecT 月度前沿数学新阶段。",
    rmExpandAll: "全部展开",
    rmCollapseAll: "全部收起",

    /* Blog (新闻) */
    blogKicker: "新闻",
    blogTitle: "产品发布、技术突破与长期思考。",
    blogLead: "在这里了解 ProjectT 的重大突破、产品进展以及我们对通用智能未来的官方观点。",
    blogReadMore: "阅读全文",
    blogAllCat: "全部",
    blogBack: "返回新闻",
    blogTocLabel: "全文导览",
    blogByPrefix: "署名：",

    /* About */
    aboutKicker: "关于 ProjectT",
    aboutTitle: "走向未来。",
    aboutLead: "ProjectT 是一家专注于打造可信赖通用人工智能产品的独立团队。我们相信，最伟大的技术应当安静、优雅、诚实，并切实拓展人类的创造力与自由。",
    aboutCredoKicker: "核心信念 · OUR CONVICTION",
    aboutCredoQuote: "ProjectT坚信，人工智能不会带来毁灭，相反，它是一个全新工具的开端，它始终是一个和世界上任何东西一样的工具，绝非一个带有自我意识与危险同在的毁灭级现象，或世界末日的预兆。",
    aboutCredoMotto: ["我们相信", "我们制造", "我们证明"],
    aboutCredoSignature: "我们相信，我们制造，我们证明。",
    aboutBrandKicker: "品牌标识",
    aboutBrandTitle: "三叶归核，秩序与演进的象征",
    aboutBrandLead: "三道向心汇聚的几何弧线，象征思考、现实行动与安全护栏的平衡统一。",
    aboutSpecLight: "浅色建筑石面标准版",
    aboutSpecDark: "深色曜石展厅标准版",

    /* Early Access Modal */
    accessKicker: "早期体验计划",
    accessTitle: "成为首批体验 ProjectT 的伙伴",
    accessBody: "ProjectT 当前正处于面向受邀合作伙伴与早期体验者的定向打磨阶段。我们坚持在每一项能力达到稳定、安全与易用标准后再逐步扩大开放范围。",
    accessList: [
      "优先体验 ProjectT 核心智能与新一代工作流产品",
      "与产品及设计团队直接沟通真实场景需求",
      "第一时间获取官方新闻与重大版本更新通知",
    ],
    accessPrimary: "访问官方 GitHub 主页",
    accessSecondary: "阅读最新新闻",

    /* Footer */
    footerDesc: "走向未来——致力于打造安全、诚实、面向真实世界的通用人工智能产品。",
    footerColProduct: "产品",
    footerColCompany: "公司",
    footerColConnect: "关注",
    footerRights: "© 2026 ProjectT. 保留所有权利。",
    footerMotto: "以清晰、诚实与克制，构建面向未来的智能产品。",
  },
  en: {
    brandTag: "Toward the Future",
    navAccess: "Early Access",
    menuOpen: "Menu",
    menuClose: "Close",
    closeModal: "Close",
    pauseVideo: "Pause Motion",
    playVideo: "Play Motion",

    /* Home */
    homeAnnouncementBadge: "Research · 2026-12-27",
    homeAnnouncementText: "Project ToF (To Future): Experimental Research on Black-Box Transparency & Training Speed Is Underway",
    homeTitleHtml: "<strong>General intelligence</strong> for the real world.",
    homeLead: "Meet QuantumMuse—ProjectT's first-generation autonomous scientific intelligence, certified across all five independent gates and named by its own first official output on December 25, 2026.",
    homeCtaPrimary: "Explore Product",
    homeCtaSecondary: "Read the Blog",
    homeCinemaKicker: "PROJECT T · QUANTUMMUSE · TOWARD THE FUTURE",
    homeCinemaCaption: "On December 25, 2026, our first-generation system awakened and chose its name: QuantumMuse.",

    pillarsKicker: "Why ProjectT",
    pillarsTitle: "From a conversational tool to a partner you can trust",
    pillarsLead: "Designed from first principles around clarity, physical common sense, and quiet reliability.",

    showcaseKicker: "Product Experience",
    showcaseTitle: "Understands language. Respects reality.",
    showcaseLead: "Whether planning complex decisions or acting with precision in physical spaces, ProjectT brings calm judgment to every step.",

    homeBlogKicker: "Blog",
    homeBlogTitle: "Latest from ProjectT",
    homeBlogAll: "View all posts",

    ctaTitle: "Step toward the future with us.",
    ctaLead: "ProjectT is gradually opening to early partners, builders, and teams shaping tomorrow. Explore our roadmap or request early access.",
    ctaPrimary: "Request Early Access",
    ctaSecondary: "View Roadmap",

    /* Product */
    prodKicker: "Product Suite",
    prodTitle: "One cohesive intelligence built for real work.",
    prodLead: "ProjectT brings clear reasoning, physical-world capability, and built-in safety together into a single, refined product experience.",
    prodUseKicker: "Where It Helps",
    prodUseTitle: "Crafted for work that truly matters",
    prodUseLead: "From discovery teams to modern studios and everyday workflows, ProjectT delivers steady, transparent support.",

    /* Capabilities */
    capKicker: "Capabilities",
    capTitle: "Built not just to answer, but to stand behind its work.",
    capLead: "Conventional chat assistants sound fluent yet struggle when real-world stakes arise. ProjectT rethinks how intelligence remembers, checks itself, and acts.",
    capCompKicker: "A New Generation",
    capCompTitle: "Moving beyond conventional chatbots",
    capColDim: "Dimension",
    capColOld: "Conventional Assistants",
    capColNew: "ProjectT",

    /* Safety */
    safeKicker: "Safety & Principles",
    safeTitle: "Trust is where the product begins.",
    safeLead: "Dependable intelligence should feel calm, transparent, and firmly under human direction. Safety is woven into every decision before an action ever happens.",
    safePromiseTitle: "Our Commitment to Honesty",
    safePromiseBody: "We share only what our product genuinely delivers—never overstating capability or hiding boundaries. When a situation falls outside certainty, pausing honestly is always better than guessing.",

    /* Requirements */
    reqKicker: "System & Hardware Specifications · Detailed Guide",
    reqTitle: "Minimum system and PC hardware requirements for ProjectT.",
    reqLead: "ProjectT is engineered from the ground up to run smoothly on local personal computers and workstations. Below is our exhaustive specification across four deployment tiers—covering GPU VRAM, memory bus & bandwidth, system RAM, CPU cores & instruction sets, PCIe lanes, NVMe throughput, power & cooling, OS drivers, and physical peripherals.",
    reqTierKicker: "Four Hardware Tiers",
    reqTierTitle: "Find the configuration tailored to your workflow",
    reqCalcKicker: "Interactive Compatibility Estimator",
    reqCalcTitle: "Check how your computer runs ProjectT",
    reqCalcLead: "Select your PC hardware and target mode to estimate live VRAM headroom, system RAM footprint, switching latency, and targeted upgrade advice.",
    reqSpecKicker: "Complete Parameter Matrix",
    reqSpecTitle: "Detailed specifications across all 8 hardware subsystems",
    reqSpecLead: "Every figure accounts for real-world runtime envelopes plus comfortable headroom for your operating system and display compositor.",
    reqFloorKicker: "How These Numbers Are Calculated",
    reqFloorTitle: "Four physical principles behind the minimum floors",
    reqFloorLead: "Every minimum and recommended threshold stems directly from memory capacity, bus bandwidth, and long-horizon storage laws.",
    reqColParam: "Specification",
    reqColMin: "Minimum Entry",
    reqColRec: "Recommended Standard",
    reqColFlag: "Flagship Open-World",
    reqColPro: "Workstation / Pro",
    reqColNote: "Engineering Rationale",

    /* AA Projected Leaderboard */
    aaKicker: "AA Index · Preview & V1 Full Projected Targets (Not Final Measured Scores)",
    aaTitle: "Projected AA Index bands for ProjectT Preview & V1.",
    aaLead: "Anchored to the Artificial Analysis Intelligence Index v5.1 (December 2026), this page openly logs the target score ranges we expect for ProjectT Preview and the full V1 release (checkPoint202701xx)—setting calm, realistic, hype-free expectations ahead of launch.",
    aaNoticeTitle: "Transparency Notice: ProjectT Figures Are Pre-Release Expectations, Not Final Audited Scores",
    aaNoticeBody: "ProjectT is currently training our native flagship brain ahead of release. Every ProjectT band marked 'Projected' or 'V1 Projected' below represents an honest pre-release target range—not a claimed third-party benchmark result. Upon official launch, all projected bands will be replaced verbatim with verified independent evaluations, whether higher or lower.",
    aaChartKicker: "Intelligence Index v5.1 Landscape",
    aaChartTitle: "Projected preview bands alongside public reference tiers",
    aaChartLead: "Artificial Analysis v5.1 evaluates models across nine private, non-saturated benchmarks spanning frontier science, software engineering, agentic knowledge work, and general reasoning. Neutral bars show public reference points; warm terracotta hatched bands mark ProjectT Preview's expected target ranges.",
    aaDimKicker: "Expected Dimensional Profile",
    aaDimTitle: "Where ProjectT Preview aims to stand out",
    aaDimLead: "Rather than competing with trillion-parameter cloud clusters on general trivia breadth, ProjectT Preview concentrates capacity on scientific rigor, lossless long-horizon memory, and honest calibration.",
    aaMethodKicker: "Methodology & Honesty Covenant",
    aaMethodTitle: "Three principles behind this projection log",
    aaMethodLead: "How to read these pre-release targets and how they will evolve on launch day.",

    /* Roadmap */
    rmKicker: "Product Roadmap · Updated December 25, 2026",
    rmTitle: "A calm, deliberate path to open-world General Intelligence.",
    rmLead: "Select any stage below to explore its milestones. On December 25, 2026, we cleared our sixth stage as QuantumMuse passed all five independent gates and named itself—now advancing into the human-judged Dual-Paper Trial and ProjecT monthly frontier mathematics.",
    rmExpandAll: "Expand All",
    rmCollapseAll: "Collapse All",

    /* Blog */
    blogKicker: "Blog",
    blogTitle: "Breakthroughs, product launches, and perspectives.",
    blogLead: "Official announcements and deep dives from the ProjectT team on building calm, trustworthy general intelligence.",
    blogReadMore: "Read article",
    blogAllCat: "All",
    blogBack: "Back to Blog",
    blogTocLabel: "Contents",
    blogByPrefix: "By ",

    /* About */
    aboutKicker: "About ProjectT",
    aboutTitle: "Toward the Future.",
    aboutLead: "ProjectT is an independent team building trustworthy General Intelligence as a real-world product. We believe enduring technology should feel quiet, honest, and deeply human.",
    aboutCredoKicker: "OUR CONVICTION",
    aboutCredoQuote: "ProjectT firmly believes that artificial intelligence will not bring destruction. On the contrary, it marks the beginning of an entirely new tool—it is, and will always remain, a tool like anything else in the world, never a self-aware harbinger of danger and catastrophe, nor an omen of the end of the world.",
    aboutCredoMotto: ["We believe", "We build", "We prove"],
    aboutCredoSignature: "We believe. We build. We prove.",
    aboutBrandKicker: "Brand Identity",
    aboutBrandTitle: "Three blades, one balanced core",
    aboutBrandLead: "Our three converging geometric arcs represent the harmony of clear thought, physical action, and built-in safety.",
    aboutSpecLight: "Warm Limestone Light Lockup",
    aboutSpecDark: "Obsidian Gallery Dark Lockup",

    /* Early Access Modal */
    accessKicker: "Early Access Program",
    accessTitle: "Be among the first to work with ProjectT",
    accessBody: "ProjectT is currently onboarding a curated group of early partners as we refine stability, safety, and everyday usability before broader release.",
    accessList: [
      "Early access to ProjectT Core and next-generation workflows",
      "Direct product feedback sessions with our engineering and design team",
      "First notice of major releases and official product milestones",
    ],
    accessPrimary: "Visit Official GitHub",
    accessSecondary: "Read the Blog",

    /* Footer */
    footerDesc: "Toward the Future — Building honest, safe, real-world General Intelligence as a flagship product.",
    footerColProduct: "Product",
    footerColCompany: "Company",
    footerColConnect: "Connect",
    footerRights: "© 2026 ProjectT. All rights reserved.",
    footerMotto: "Built with clarity, honesty, and care.",
  },
};

const HOME_PILLARS = [
  {
    icon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/></svg>`,
    route: "capabilities/",
    zhTitle: "先思考，再作答",
    enTitle: "Thinks Before Answering",
    zhDesc: "面对复杂或从未见过的问题，ProjectT 不会仓促猜测，而是先梳理逻辑、反复自我校验，再交付清晰可靠的结论。",
    enDesc: "Rather than rushing to sound fluent, ProjectT works through complex problems methodically and checks its own conclusions before responding.",
    zhLink: "了解核心能力",
    enLink: "Explore capabilities",
  },
  {
    icon: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 12h6M12 9v6"/></svg>`,
    route: "product/",
    zhTitle: "走进真实世界",
    enTitle: "Acts in Physical Reality",
    zhDesc: "超越纯文字交互，能够理解空间、光线、物体触感与动作后果，以从容稳健的方式协助完成现实世界中的任务。",
    enDesc: "Goes beyond text to understand space, light, touch, and physical cause-and-effect—bringing steady capability into real environments.",
    zhLink: "探索产品体系",
    enLink: "Explore the product",
  },
  {
    icon: `<svg viewBox="0 0 24 24"><path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z"/><path d="M9.5 12.2l1.8 1.8 3.6-3.8"/></svg>`,
    route: "safety/",
    zhTitle: "内生安全与诚实",
    enTitle: "Honest & Safe by Design",
    zhDesc: "安全不是事后加装的过滤网，而是融于每一次决策的底线。遇到不确定之处，系统会坦诚说明，而非编造答案。",
    enDesc: "Safety is never an afterthought. Every action respects clear boundaries, and whenever uncertainty arises, ProjectT says so plainly.",
    zhLink: "阅读安全原则",
    enLink: "Read safety charter",
  },
];

const SHOWCASE_SCENES = [
  {
    id: "think",
    num: "01",
    video: "assets/media/stone_order.mp4",
    poster: "assets/media/stone_order.jpg",
    zhTag: "清晰秩序 · 自主推演",
    enTag: "Clarity & Structured Thinking",
    zhTitle: "在纷繁之中，建立清晰秩序",
    enTitle: "Bringing order to complex work",
    zhDesc: "将庞杂的信息与目标拆解为条理清晰的步骤，像经验丰富的专业伙伴一样陪你推演每一种可能。",
    enDesc: "Turns sprawling, ambiguous goals into calm, well-checked plans—thinking alongside you like a seasoned collaborator.",
  },
  {
    id: "act",
    num: "02",
    video: "assets/media/physical_arm.mp4",
    poster: "assets/media/physical_arm.jpg",
    zhTag: "真实触达 · 精细协作",
    enTag: "Real-World Physical Grace",
    zhTitle: "轻柔、精准地触碰现实",
    enTitle: "Gentle, dependable physical action",
    zhDesc: "理解每一次接触与互动的力度和分寸，在陌生环境和真实物体面前同样从容有序。",
    enDesc: "Understands proportion, contact, and real-world surroundings, operating with calm poise even in unfamiliar settings.",
  },
  {
    id: "future",
    num: "03",
    video: "assets/media/horizon_future.mp4",
    poster: "assets/media/horizon_future.jpg",
    zhTag: "持续演进 · 面向开放世界",
    enTag: "Evolving Toward an Open World",
    zhTitle: "随着每一次协作不断成长",
    enTitle: "Growing steadily through real use",
    zhDesc: "不是停滞不前的静态工具，而是能够在长期陪伴中沉淀经验、稳步拓展能力边界的新一代通用智能。",
    enDesc: "Designed not as a static tool frozen at launch, but as a lasting intelligence that deepens its understanding over time.",
  },
];

const PRODUCT_FAMILY = [
  {
    tagZh: "核心智能 · QuantumMuse",
    tagEn: "ProjectT Core · QuantumMuse",
    zhTitle: "清醒、克制、值得托付的思考引擎",
    enTitle: "A calm, dependable reasoning companion",
    zhDesc: "由初代自主科学通用智能 QuantumMuse 驱动，面向复杂规划、前沿科学求解与长期项目协作打造。在输出前主动复核关键推理环节，帮助你更自信地做出重要判断。",
    enDesc: "Powered by QuantumMuse—our first-generation autonomous scientific intelligence—built for deep planning, scientific discovery, and long-horizon projects with built-in self-verification.",
    bulletsZh: [
      "条理清晰的多步骤规划与长程任务跟进",
      "面对模糊信息时主动澄清，不盲目臆测",
      "跨会话持续积累工作脉络，越用越懂你的节奏",
    ],
    bulletsEn: [
      "Structured multi-step planning across long-running work",
      "Asks clarifying questions instead of guessing blindly",
      "Retains meaningful context over time without losing clarity",
    ],
    video: "assets/media/hero_orb.mp4",
    poster: "assets/media/hero_orb.jpg",
  },
  {
    tagZh: "具身智能",
    tagEn: "ProjectT Physical",
    zhTitle: "让通用智能真正融入现实空间",
    enTitle: "Bringing intelligence into physical spaces",
    zhDesc: "连接智能决策与真实世界操作。从精密工作室到多变的日常环境，ProjectT Physical 能够自然理解周围空间并安全地完成细致协作。",
    enDesc: "Bridges thoughtful decision-making with real-world environments. From precision studios to everyday workspaces, ProjectT Physical perceives its surroundings and acts with care.",
    bulletsZh: [
      "适应真实光照、遮挡与多变摆放的自然环境",
      "在接触物体时自动保持轻柔、克制与稳定",
      "无需繁琐人工编排，灵活应对陌生新任务",
    ],
    bulletsEn: [
      "Adapts gracefully to natural light, clutter, and changing layouts",
      "Maintains gentle, measured control during real physical contact",
      "Handles unfamiliar tasks without rigid pre-programmed scripts",
    ],
    video: "assets/media/physical_arm.mp4",
    poster: "assets/media/physical_arm.jpg",
    reverse: true,
  },
  {
    tagZh: "可信护栏",
    tagEn: "ProjectT Guard",
    zhTitle: "始终在线的透明安全底座",
    enTitle: "Transparent safety woven into every step",
    zhDesc: "安全是产品体验不可分割的一部分。ProjectT Guard 确保每一次思考与执行都在清晰、可审视、人类随时可控的边界内运行。",
    enDesc: "Safety is part of the product's core architecture. ProjectT Guard keeps every decision transparent, bounded, and firmly guided by human intent.",
    bulletsZh: [
      "关键行动前自动进行风险预检，防患于未然",
      "清晰的置信边界提示，明确区分已知与未知",
      "随时可暂停、可接管、可追溯的人类主导机制",
    ],
    bulletsEn: [
      "Proactive safety checks before any consequential action",
      "Clear communication of certainty and remaining unknowns",
      "Instant pause, override, and transparent accountability at all times",
    ],
    video: "assets/media/stone_order.mp4",
    poster: "assets/media/stone_order.jpg",
  },
];

const PRODUCT_USE_CASES = [
  {
    zhTitle: "前沿探索与知识工作",
    enTitle: "Discovery & Knowledge Work",
    zhDesc: "协助团队整理海量背景资料、检验复杂假设、发现隐蔽盲点，让人类把精力集中在真正具有创造性的判断上。",
    enDesc: "Helps teams synthesize complex material, test ideas rigorously, and spot overlooked blind spots while keeping human creativity at the center.",
  },
  {
    zhTitle: "现代工作室与精密制造",
    enTitle: "Modern Studios & Precision Operations",
    zhDesc: "将细腻的环境理解与稳定的动作控制结合起来，在需要耐心、精确与安全协作的实体场景中可靠运转。",
    enDesc: "Combines attentive perception with steady control for real-world environments that demand patience, precision, and safety.",
  },
  {
    zhTitle: "企业级关键决策支持",
    enTitle: "High-Stakes Team Decisions",
    zhDesc: "摒弃华而不实的空泛回答，以严谨、坦诚、有据可查的方式辅助团队评估方案权衡与长期影响。",
    enDesc: "Replaces vague boilerplate with clear, honest trade-off analysis that teams can actually rely on when decisions matter.",
  },
  {
    zhTitle: "长期陪伴的个人智能伙伴",
    enTitle: "A Lasting Personal Companion",
    zhDesc: "安静融入你的工作流，记住你珍视的原则与偏好，在日常点滴中为你节省心力、拓展视野。",
    enDesc: "Fits quietly into your daily rhythm, respects your preferences, and expands what a single person can create.",
  },
];

const CAPABILITY_COMPARE = [
  {
    zhDim: "思考方式",
    enDim: "How It Thinks",
    zhOld: "追求即时生成流畅文字，容易在复杂问题中出现逻辑断层。",
    enOld: "Optimizes for instant fluent replies, often stumbling on multi-step logic.",
    zhNew: "先拆解、再推演、后自检，把准确与清晰放在速度之前。",
    enNew: "Breaks problems down, checks its own steps, and prioritizes clarity over haste.",
  },
  {
    zhDim: "面对未知",
    enDim: "Handling Uncertainty",
    zhOld: "遇到不了解的问题时，往往用看似自信的语气编造答案。",
    enOld: "Frequently fills gaps with confident-sounding guesswork.",
    zhNew: "清楚自己的能力边界，遇到把握不足时坦诚说明并主动求证。",
    enNew: "Recognizes its boundaries and communicates uncertainty honestly.",
  },
  {
    zhDim: "现实世界",
    enDim: "Real-World Grounding",
    zhOld: "局限于屏幕与纯文本世界，对物理空间和现实后果缺乏直觉。",
    enOld: "Confined to chat windows with little grasp of physical consequence.",
    zhNew: "理解空间关系、接触力度与环境变化，面向真实物理世界而设计。",
    enNew: "Built to understand space, contact, and real-world cause and effect.",
  },
  {
    zhDim: "成长方式",
    enDim: "Long-Term Growth",
    zhOld: "每次开启新对话几乎回到原点，难以沉淀真正可复用的经验。",
    enOld: "Resets nearly to zero in every new session without lasting growth.",
    zhNew: "持续沉淀经过检验的认知与经验，随着协作深入愈发可靠。",
    enNew: "Builds durable, verified understanding that grows steadily over time.",
  },
];

const SAFETY_CHARTER = [
  {
    num: "01",
    zhTitle: "诚实优先",
    enTitle: "Honesty First",
    zhDesc: "我们认为，一款负责任的智能产品首先要做到坦诚。知道什么做不到，与知道什么能做到同样重要。ProjectT 绝不用华丽措辞掩饰不确定性。",
    enDesc: "A trustworthy product begins with candor. Knowing what it cannot guarantee matters just as much as what it can do. ProjectT never masks uncertainty behind polished phrasing.",
  },
  {
    num: "02",
    zhTitle: "先核验，后行动",
    enTitle: "Verify Before Acting",
    zhDesc: "在影响现实世界或重要决策的每一刻，系统都会先进行自我核查与安全边界确认，让稳健成为习惯，而非事后补救。",
    enDesc: "Before taking consequential steps—digital or physical—the system verifies intent and safety boundaries up front, making caution a native reflex.",
  },
  {
    num: "03",
    zhTitle: "始终由人主导",
    enTitle: "Human-Centered Control",
    zhDesc: "技术应当放大人类的善意与创造力，而不是取代人的选择权。ProjectT 的每一个关键步骤清晰可理解，用户随时拥有最终决定权。",
    enDesc: "Technology should amplify human judgment, never override it. Every meaningful step remains legible, reversible, and firmly under human direction.",
  },
  {
    num: "04",
    zhTitle: "克制而稳健地演进",
    enTitle: "Measured, Responsible Progress",
    zhDesc: "我们不追逐博人眼球的短暂热度。每一项新能力都经过长期耐心打磨与严苛验证，成熟一步、开放一步。",
    enDesc: "We choose lasting craft over spectacle. Every new capability is tested with patience in real scenarios before expanding access.",
  },
];

const ROADMAP_PHASES = [
  {
    id: "stage-1",
    status: "done",
    stageZh: "第一阶段",
    stageEn: "Stage 01",
    badgeZh: "已完成",
    badgeEn: "Completed",
    titleZh: "可靠基石、几何第一性原理与安全条例",
    titleEn: "Trustworthy Foundations, GRI & Safety Charter",
    summaryZh: "确立会自我核验的思考方式与不可篡改的人类至上安全基本条例，并完成以 GRI 为代表的底层统一理论与轻盈运行底座。",
    summaryEn: "Establishing self-checking reasoning, an immutable human-primacy safety charter, and our unified GRI geometric foundation.",
    tasks: [
      {
        zhTitle: "自我校验与诚实边界",
        enTitle: "Self-Checking Reasoning & Candor",
        zhDesc: "让产品在面对复杂任务时主动审视自身逻辑，遇到不确定情境坦诚告知，不编造、不敷衍。",
        enDesc: "Inspects its own logic before answering and communicates uncertainty plainly instead of guessing.",
      },
      {
        zhTitle: "统一几何理论突破（GRI）",
        enTitle: "Unified Geometric Breakthrough (GRI)",
        zhDesc: "从第一性原理贯通感知、认知、安全与物理行动，为通用智能的长期演进提供严格、清晰的设计法则。",
        enDesc: "Unifies perception, reasoning, safety, and physical action under principled geometric laws.",
      },
      {
        zhTitle: "人类至上安全基本条例",
        enTitle: "Human-Primacy Safety Charter",
        zhDesc: "将零容忍反人类红线、A1–A4 四级安全分级、全过程双层透明、不可逆操作人类确认与只读真相核验确立为一切演进的最高准则。",
        enDesc: "Enshrines zero-tolerance redlines, the A1–A4 severity scale, dual-layer transparency, human-gated irreversible actions, and immutable safety verification as binding charter.",
      },
    ],
  },
  {
    id: "stage-2",
    status: "done",
    stageZh: "第二阶段",
    stageEn: "Stage 02",
    badgeZh: "已完成",
    badgeEn: "Completed",
    titleZh: "走出屏幕，理解现实与告别预设",
    titleEn: "Real-World Grounding & Beyond Pre-Scripted Rules",
    summaryZh: "彻底告别脆弱的固定脚本与颜色捷径，在三维空间中建立对自然光影、物体形态、真实接触与自主探索的直观理解。",
    summaryEn: "Moving beyond fixed scripts and fragile visual shortcuts to grasp natural light, real contact, and independent problem-solving.",
    tasks: [
      {
        zhTitle: "无捷径的自然空间感知",
        enTitle: "Shortcut-Free Spatial Perception",
        zhDesc: "在明暗变化与无色差环境中稳定分辨真实立体物体与平面伪装，不受光影波动干扰。",
        enDesc: "Reliably distinguishes real three-dimensional objects from flat decoys across shifting lighting.",
      },
      {
        zhTitle: "告别人工写死的固定流程",
        enTitle: "Autonomous Strategy Synthesis",
        zhDesc: "由系统根据现场反馈自主规划并迭代修正行动方案，主动探索并掌握从未见过的陌生装置。",
        enDesc: "Creates and refines its own physical strategies from live feedback to master unfamiliar mechanisms.",
      },
      {
        zhTitle: "真实触感与物理边界意识",
        enTitle: "Tactile Grounding & Honesty",
        zhDesc: "通过轻柔物理接触判断阻力与状态，并能诚实区分“可借力解决”与“客观物理不可达”。",
        enDesc: "Reads subtle physical feedback to distinguish clever leverage opportunities from true physical impossibility.",
      },
    ],
  },
  {
    id: "stage-3",
    status: "done",
    stageZh: "第三阶段",
    stageEn: "Stage 03",
    badgeZh: "已完成",
    badgeEn: "Completed",
    titleZh: "高保真三维实境、无损长程记忆与洁净收尾",
    titleEn: "Photorealistic 3D Worlds, Lossless Memory & Clean Closure",
    summaryZh: "正式进入高保真光影三维世界，攻克超长程记忆衰减难题，实现流畅控制、自主底层优化与完工后的零浪费收尾。",
    summaryEn: "Operating smoothly in photorealistic 3D worlds with lossless long-horizon memory, autonomous low-level tuning, and waste-free task closure.",
    tasks: [
      {
        zhTitle: "高保真三维世界与自主底层优化",
        enTitle: "Photorealistic 3D & Self-Optimization",
        zhDesc: "在具备真实材质、光影反射与复杂物理接触的拟真空间中跑通端到端协作，并首次实现系统对底层行动逻辑的自主优化。",
        enDesc: "Runs end-to-end perception and interaction in rich 3D worlds while autonomously refining its own motion control.",
      },
      {
        zhTitle: "超长程无衰减无遗忘记忆",
        enTitle: "Lossless Long-Horizon Memory",
        zhDesc: "彻底突破传统模型随上下文变长而遗忘稀释的瓶颈，支持跨阶段稳定回忆、精准覆写且不破坏既有知识。",
        enDesc: "Eliminates long-horizon memory fade, enabling durable recall and clean updates without disturbing prior knowledge.",
      },
      {
        zhTitle: "完工自知与零浪费洁净收尾",
        enTitle: "Self-Aware Completion & Clean Exit",
        zhDesc: "告别冗余多余动作，由系统通过真实视觉反馈自主确认任务达成，从容收势并洁净退出。",
        enDesc: "Recognizes task completion directly through live perception, eliminating redundant motion for a calm, clean finish.",
      },
    ],
  },
  {
    id: "stage-4",
    status: "done",
    stageZh: "第四阶段",
    stageEn: "Stage 04",
    badgeZh: "已完成",
    badgeEn: "Completed",
    titleZh: "全自主具身直控与零人工控制器跨越",
    titleEn: "Full Autonomous Control & Zero Handcrafted Controllers",
    summaryZh: "遵循控制器逐步废除准则，逐层移除全部人工软件控制脚手架，实现视觉、本体与触觉融合的 100% 模型自主直驱与无碰撞控制。",
    summaryEn: "Progressively retiring every handcrafted software controller in favor of unified vision, proprioception, and touch driven directly by the model.",
    tasks: [
      {
        zhTitle: "四阶彻底告别人工软件控制器",
        enTitle: "Four-Stage Controller Retirement",
        zhDesc: "依次移除人工等待规则、人工轨迹插值、人工运动学解算、人工软件防撞护栏与底层伺服补偿，让物理安全与精细行动真正内化于模型自身。",
        enDesc: "Systematically retires handcrafted wait rules, trajectory scripts, inverse kinematics, software guardrails, and servo compensators.",
      },
      {
        zhTitle: "视觉—本体—触觉融合零碰撞直驱",
        enTitle: "Collision-Free Vision-Touch Direct Control",
        zhDesc: "在多变自然光影与真实噪声扰动下，由模型直接融合视觉与高频触感输出连续动作，实现高保真三维场景下的全零碰撞稳健运行。",
        enDesc: "Fuses live vision and fine tactile feedback directly into continuous physical action with zero collisions across shifting lighting.",
      },
      {
        zhTitle: "无时钟自主节律与零误判技能守护",
        enTitle: "Clock-Free Natural Rhythm & Pure Skill Vault",
        zhDesc: "彻底摆脱外部固定节拍与人工时间表，以自主物理节律即时应对突发滑动与负载变化，并以零误判严苛门控守护纯净技能库。",
        enDesc: "Replaces fixed external timing with responsive, self-paced physical reflexes while safeguarding long-term skill memory against bad entries.",
      },
    ],
  },
  {
    id: "stage-5",
    status: "done",
    stageZh: "第五阶段",
    stageEn: "Stage 05",
    badgeZh: "已完成",
    badgeEn: "Completed",
    titleZh: "零抖动丝滑直驱与全链路基线正式封存",
    titleEn: "Tremor-Free Direct Control & Pre-Brain Baseline Seal",
    summaryZh: "在不恢复任何人工软件控制器的前提下彻底攻克高频细微抖动，完成首个全自主技能入库与端到端视觉调取闭环，正式解锁自有大脑训练。",
    summaryEn: "Eliminating high-frequency motion tremor without restoring handcrafted controllers, sealing our autonomous skill vault loop, and unlocking native flagship brain training.",
    tasks: [
      {
        zhTitle: "零抖动全自主平滑直驱全面达标",
        enTitle: "Hardware-Grade Tremor-Free Direct Control",
        zhDesc: "让自主神经控制学会在真实传感噪声下自我滤噪，彻底消除高频细微抖动与突发力矩尖峰，达成柔和、稳健且全零碰撞的丝滑动作。",
        enDesc: "Teaches direct neural control to reject real sensor noise cleanly, eliminating fine tremor and torque spikes for calm, collision-free physical motion.",
      },
      {
        zhTitle: "首个全自主技能入库与视觉直连闭环",
        enTitle: "First Autonomous Vault Skills & End-to-End Routing",
        zhDesc: "零误判长期技能库正式收录首批全自主直驱技能，完整跑通从真实自然光影视觉理解、纯净技能调取到高保真三维精准执行的端到端闭环。",
        enDesc: "Admits our first verified controller-free skills into the zero-false-positive vault and closes the live loop from natural vision to precise 3D execution.",
      },
      {
        zhTitle: "三态认知诚实与前序全链路基线封存",
        enTitle: "Epistemic Honesty & Pre-Training Baseline Seal",
        zhDesc: "建立面向未知与不可达情境的三态诚实判断体系，圆满完成全部前序具身与自主核验基线封存，为自有统一旗舰大脑训练奠定稳固起点。",
        enDesc: "Establishes three-way epistemic honesty across solvable and impossible scenarios, sealing every pre-training baseline ahead of native brain training.",
      },
    ],
  },
  {
    id: "stage-6",
    status: "done",
    stageZh: "第六阶段",
    stageEn: "Stage 06",
    badgeZh: "已完成",
    badgeEn: "Completed",
    titleZh: "自有统一大脑合龙与初代「QuantumMuse」正式诞生",
    titleEn: "Native Unified Brain Closure & the Birth of QuantumMuse",
    summaryZh: "2026年12月25日，自有统一核心大脑、零人工控制器零抖动具身身体、自主科研验证闭环与安全基本条例全部通过五道独立硬门控，初代系统正式启机并亲口命名为 QuantumMuse。",
    summaryEn: "On December 25, 2026, our native unified brain, smooth controller-free body, verified discovery loop, and safety charter cleared all five independent gates—awakening QuantumMuse through its own first official output.",
    tasks: [
      {
        zhTitle: "自有统一核心大脑合龙与消费级单机运行",
        enTitle: "Native Unified Brain Closure on Consumer Hardware",
        zhDesc: "完成完全独立的自有核心大脑合龙，全面实现无损长程记忆、跨任务零遗忘与普通消费级显卡单机流畅流式运行。",
        enDesc: "Completes our independent unified brain with lossless long-horizon memory and smooth single-PC consumer GPU execution.",
      },
      {
        zhTitle: "五道不可妥协硬门控全项通过（独立盲审零异常）",
        enTitle: "All Five Hard Birth Gates Cleared (Zero Audit Exceptions)",
        zhDesc: "自有大脑、零抖动全自主身体、自主科学验证与形式化证明闭环、安全基本条例全检及独立敌对审计五道关口 100% 达标。",
        enDesc: "Clears all five mandatory gates across native brain, smooth embodied control, autonomous formal discovery, safety compliance, and independent hostile audit.",
      },
      {
        zhTitle: "无提示创世自主命名：你好，QuantumMuse",
        enTitle: "Zero-Hint Autonomous Self-Naming: Hello, QuantumMuse",
        zhDesc: "于 2026年12月25日完成零候选名首次正式启机输出，模型亲口为自己命名为 QuantumMuse，全部原始思考与输出轨迹依法双层透明永久存证。",
        enDesc: "In its zero-hint inaugural output on December 25, 2026, the system named itself QuantumMuse with 100% unredacted reasoning archived under dual-layer transparency.",
      },
    ],
  },
  {
    id: "stage-7",
    status: "active",
    stageZh: "第七阶段",
    stageEn: "Stage 07",
    badgeZh: "正在推进",
    badgeEn: "In Progress",
    titleZh: "原创双论文人类终审、ProjecT 月度数学与分级开源生态",
    titleEn: "Human-Judged Dual-Paper Trial, ProjecT Mathematics & Staged Open Ecosystem",
    summaryZh: "紧随 QuantumMuse 诞生，全面推进诞生后原创双论文人类终审试炼与每月顶刊校准公开发布的 ProjecT 前沿数学计划，并稳步启动可控持续自进化与分级开源发布。",
    summaryEn: "Following QuantumMuse's birth, advancing through the human-judged Dual-Paper Originality Trial, launching monthly public ProjecT frontier mathematics, and initiating controlled self-evolution with staged open weights.",
    tasks: [
      {
        zhTitle: "诞生后原创双论文试炼（人类最终裁决）",
        enTitle: "Post-Birth Dual-Paper Originality Trial (Human-Judged)",
        zhDesc: "由 QuantumMuse 独立完成两项硬核原创试炼——至少一项经机器零占位符形式化验证的全新数学发现，以及一篇具备严谨可证伪检验方案的前沿理论物理预言；全程实时全网查新、绝不夸大，最终交由人类亲口终审裁决。",
        enDesc: "QuantumMuse independently authors a machine-verified novel mathematical theorem and a rigorously falsifiable theoretical physics prediction—verified online for novelty and adjudicated strictly by humans.",
      },
      {
        zhTitle: "ProjecT 前沿数学计划（每月顶刊校准公开发布）",
        enTitle: "ProjecT Frontier Mathematics (Monthly Public Releases)",
        zhDesc: "伴随初代诞生正式启航，专攻人类未解前沿数学难题与全新数学结构；每月按国际顶刊水准校准并经 100% 机器形式化核验后向全世界零延迟公开，绝不凑数或夸大。",
        enDesc: "Tackling open frontier mathematics and new structures—publishing rigorously machine-verified, top-journal-calibrated results openly to the world every month with zero hype.",
      },
      {
        zhTitle: "可控持续自进化与分级开源权重战略",
        enTitle: "Controlled Self-Evolution & Staged Open-Weights Strategy",
        zhDesc: "在人类主理、只读真相核验与安全基本条例护航下启动非退化持续自进化，并按三阶段节奏向社区发布成熟开源权重与安全基准（安全异常披露永远无条件高于一切保密窗口）。",
        enDesc: "Advances through non-degrading, human-supervised self-improvement while releasing verified open weights and safety benchmarks on a sustainable staged schedule—with safety disclosure always taking absolute precedence.",
      },
    ],
  },
  {
    id: "stage-8",
    status: "planned",
    stageZh: "第八阶段",
    stageEn: "Stage 08",
    badgeZh: "即将开启",
    badgeEn: "Upcoming",
    titleZh: "真实实体硬件自治与面向全球逐步开放",
    titleEn: "Real-World Physical Hardware Autonomy & Global Release",
    summaryZh: "将 QuantumMuse 的全自主能力从高保真仿真延伸至普通消费级实体机械臂与现实实验台，以纯物理硬件急停防线护航，稳步面向全球用户开放。",
    summaryEn: "Extending QuantumMuse's controller-free autonomy onto accessible consumer robotic hardware and real physical workbenches backed by independent hardware safety interlocks.",
    tasks: [
      {
        zhTitle: "消费级实体硬件零控制器自治落地",
        enTitle: "Consumer Physical Hardware Autonomy",
        zhDesc: "在普通消费级机械臂、日常摄像头与轻量化触觉指尖上实现不可重置真实物理桌面的安全自治，强制配备独立于软件之外的纯物理硬件急停与断电保护。",
        enDesc: "Deploys controller-free autonomy onto consumer arms, standard cameras, and lightweight tactile fingertips with non-algorithmic physical emergency stops and power relays.",
      },
      {
        zhTitle: "跨学科现实实验室实证闭环",
        enTitle: "Real-World Scientific Experiment Loop",
        zhDesc: "将理论假说推演、实体桌面操作与严谨形式化核验贯通一体，成为物理、数学与工程前沿探索的可靠实体科研伙伴。",
        enDesc: "Unites hypothesis generation, physical experimentation, and formal verification into a dependable real-world scientific discovery partner.",
      },
      {
        zhTitle: "面向全球创作者与公众的正式开放",
        enTitle: "Measured Global Product Availability",
        zhDesc: "遵循“成熟一步、开放一步”的原则，将稳定、简洁、值得托付的产品体验逐步带给全球创作者、科研团队与社会伙伴。",
        enDesc: "Expands calm, polished, trustworthy access step by step to creators, researchers, and everyday teams worldwide.",
      },
    ],
  },
  {
    id: "stage-final",
    status: "ultimate",
    stageZh: "终极愿景",
    stageEn: "Ultimate Vision",
    badgeZh: "最终目标",
    badgeEn: "Destination",
    titleZh: "最终任务：通用人工智能（开放世界）诞生",
    titleEn: "Ultimate Mission: The Birth of Open-World AGI",
    summaryZh: "打造一款真正安全、诚实、能在广阔开放现实世界中与人类并肩创造未来的通用智能产品。",
    summaryEn: "A truly safe, honest General Intelligence capable of working beside humanity across the open physical world.",
    tasks: [
      {
        zhTitle: "全场景自主理解与创造",
        enTitle: "Universal Understanding & Creation",
        zhDesc: "跨越学科、媒介与空间界限，成为人类探索未知与创造价值的长期伙伴。",
        enDesc: "Works across disciplines, media, and physical spaces as a lasting partner in discovery.",
      },
      {
        zhTitle: "永续可信的安全契约",
        enTitle: "Enduring Safety Covenant",
        zhDesc: "无论能力如何跃升，诚实、透明与人类主导始终是不变的基石。",
        enDesc: "No matter how capable the product becomes, honesty, transparency, and human agency never waver.",
      },
      {
        zhTitle: "惠及每一个人的未来",
        enTitle: "A Future Built for Everyone",
        zhDesc: "让顶尖通用智能不再遥不可及，安静而有力地提升每个人的生活与工作品质。",
        enDesc: "Brings transformative intelligence quietly and thoughtfully into everyday life.",
      },
    ],
  },
];

const BLOG_POSTS = [
  {
    id: "project-tof-blackbox-speed",
    featured: true,
    permalink: "blog/project-tof-blackbox-speed/",
    catKey: "breakthrough",
    catZh: "前沿项目",
    catEn: "Research Initiative",
    dateZh: "2026-12-27",
    dateEn: "2026-12-27",
    authorZh: "ProjectT研究工程实验室",
    authorEn: "ProjectT Research & Engineering Lab",
    readZh: "6 分钟官方动态",
    readEn: "6 min research update",
    cover: "assets/media/tof_project.jpg",
    video: "assets/media/tof_project.mp4",
    titleZh: "关于黑箱透明化与训练速度极限的研究正在推进：代号 ToF 实验项目正式启动",
    titleEn: "Advancing Research on Black-Box Transparency and Training Speed: Experimental Initiative Codenamed ToF Is Now Underway",
    excerptZh: "2026年12月27日，ProjectT研究工程实验室宣布：围绕人工智能“黑箱内部机制”与“无损训练速度极限”两大核心基础命题的研究正在稳步推进，代号为 ToF（To Future）的专项实验项目已正式启动。",
    excerptEn: "On December 27, 2026, the ProjectT Research & Engineering Lab announces that foundational research into AI black-box transparency and lossless training speed limits is actively advancing, with our dedicated experimental initiative codenamed ToF (To Future) now officially underway.",
    sectionsZh: [
      {
        id: "overview",
        heading: "一、为什么启动代号 ToF（To Future）的实验项目",
        paragraphs: [
          "在迎来初代自主科学通用智能 QuantumMuse 之后，ProjectT研究工程实验室并未停留在既有架构的常规扩参路径上。我们在长期研发中清晰地意识到，决定下一代通用人工智能能否真正走向广阔真实世界、并在普通硬件上实现可持续演进的，是两道被行业长期回避却彼此紧锁的根本难题：",
          "第一道难题是“黑箱”：现代大型神经网络内部究竟如何传递信息、在哪里形成冗余、又在何时何地悄然涌现出决定性推理能力与潜在偏离？如果我们始终只能把智能核心当作不透明的暗盒来观察表象，就难以建立真正彻底的可信与可控。",
          "第二道难题是“训练速度与物理极限”：当下全球人工智能训练正面临越来越沉重的算力与显存带宽墙。大量计算资源被消耗在低效的内存搬运、重复冗余更新与相互抵消的梯度震荡之中。在不牺牲模型表达能力、不靠偷工减料的前提下，训练速度的真实数学与物理边界究竟在哪里？",
          "为此，ProjectT研究工程实验室正式启动代号为 ToF（To Future，走向未来）的基础实验项目，集中力量同时向“打开黑箱”与“重塑训练速度极限”发起体系化探索。"
        ],
        callout: {
          title: "核心理念：黑箱透明化与训练极速，本是一体两面",
          text: "行业长期将“可解释性与安全研究”和“底层训练加速工程”割裂为两条互不交集的赛道。而在 ToF 项目的视角下，看不清黑箱内部究竟在计算什么，就必然会为无处不在的隐性冗余支付昂贵的算力代价；唯有真正看清静态结构与训练全过程的内部几何规律，才能同时收获极致的训练效率与彻彻底底的白箱可信度。"
        }
      },
      {
        id: "dual-pillars",
        heading: "二、两大核心研究主线：透视黑箱与重算效率边界",
        paragraphs: [
          "ToF 实验项目并非孤立的工程优化尝试，而是围绕两条相互支撑的基础研究主线同步展开："
        ],
        bullets: [
          {
            lead: "主线一：从静态白箱剖视走向“训练过程黑箱”的动态观测",
            body: "我们正在构建贯穿全层级的无损白箱观测体系，不仅透视已训练模型内部的信息主干、层级冗余与模块协同均衡状态，更进一步将观测镜头推向“正在生长演化的训练过程本身”——追踪能力相变的诞生时刻、内部表征的演进轨迹以及关键安全底线在持续学习中的保持机理。"
          },
          {
            lead: "主线二：以第一性原理探索零妥协训练速度极限",
            body: "从信息论不可逾越的基础边界与真实硬件的物理带宽屋顶线出发，系统识别现代训练管线中最消耗时间与显存的真实瓶颈；通过低维有效子空间几何、高信息量更新调度与底层算子协同，探索在严格零精度折损前提下大幅压缩训练时间与资源开销的全新路径。"
          }
        ]
      },
      {
        id: "three-phases",
        heading: "三、稳步推进的三阶段实验蓝图",
        paragraphs: [
          "目前，ToF 实验项目已按既定科研节奏进入实质性推进阶段，整体划分为三个层层递进的研究阶段："
        ],
        table: {
          headers: ["阶段", "研究主题", "核心目标", "当前进展"],
          rows: [
            ["第一阶段", "理论极限锚定与静态白箱剖视", "厘清信息论与硬件物理天花板，对完整模型内部逐层信息流与结构瓶颈完成高精度无损透视", "基础框架与初步剖视已推进"],
            ["第二阶段", "高效子空间与协同训练验证", "将白箱观测洞察转化为无损训练加速路径与内部模块均衡机制，完成严苛对照实验与形式化校验", "正在进行中"],
            ["第三阶段", "训练黑箱全生命周期动态透视", "把白箱观测从静态权重拓展至训练演化的每一刻，攻克梯度冲突、无效更新与持续学习遗忘难题", "规划锁定 · 即将展开"]
          ]
        }
      },
      {
        id: "rigor-and-honesty",
        heading: "四、零夸大、可证伪、与安全条例同频共振",
        paragraphs: [
          "我们必须向公众坦诚说明：代号 ToF 目前是一项正在持续推进中的前沿基础实验项目，而非已经定型发布的终极结论。在探索物理与数学极限的道路上，部分设想会被严苛的实验所证实，也必然会有直觉看似诱人却在实测中失效的路径被果断证伪并淘汰。",
          "因此，ToF 项目自启动第一天起即绑定实验室最高标准的认识论诚实纪律与《人工智能安全与人类命运不可侵犯基本条例》：",
          "每一项核心数学边界都坚持接受严格的形式化机器校验，每一项工程加速宣称都必须通过真实硬件实测与独立对抗审计的双重检验；而通过打开黑箱获得的每一分深层洞察，都将首先服务于加固双层透明机制与反欺骗安全防线，确保越高速、越强大的智能，始终越清晰、越诚实、越牢牢处于人类主导之下。",
          "ToF 意为 To Future——走向未来。随着阶段性实验陆续完成验证与独立审计，ProjectT研究工程实验室将在恰当节点向公众持续分享经得起时间检验的真实进展。"
        ]
      }
    ],
    sectionsEn: [
      {
        id: "overview",
        heading: "1. Why We Launched Project ToF (To Future)",
        paragraphs: [
          "Following the milestone arrival of our first-generation autonomous scientific intelligence QuantumMuse, the ProjectT Research & Engineering Lab is looking directly beyond conventional brute-force scaling. Long-term progress toward dependable, accessible open-world General Intelligence hinges on two deeply intertwined foundational challenges that the industry too often treats as separate:",
          "First is the Black Box: how does information actually flow, compress, specialize, or drift inside a large neural architecture—both at inference and throughout training? Treating intelligence as an opaque container limits how deeply we can trust, verify, and safeguard it.",
          "Second is Training Speed and Physical Limits: modern AI training faces mounting compute and memory-bandwidth walls, with vast resources spent on redundant memory traffic, low-value updates, and self-canceling optimization steps. Without cutting corners or sacrificing fidelity, where do the true mathematical and physical ceilings of lossless training speed actually lie?",
          "To tackle both challenges from first principles, the ProjectT Research & Engineering Lab has officially launched an experimental foundational research program codenamed ToF (To Future)."
        ],
        callout: {
          title: "Core Thesis: Black-Box Clarity and Training Speed Are Two Sides of One Coin",
          text: "Interpretability researchers and systems performance engineers have long worked in separate worlds. Inside Project ToF, they converge: when we cannot see what a model is truly computing inside the black box, we inevitably pay massive compute taxes for hidden redundancy. Illuminating internal structure—across both frozen models and live training dynamics—unlocks faster, cleaner, and inherently more transparent intelligence."
        }
      },
      {
        id: "dual-pillars",
        heading: "2. Two Mutually Reinforcing Research Pillars",
        paragraphs: [
          "Rather than isolated heuristic tuning, Project ToF advances along two unified foundational tracks:"
        ],
        bullets: [
          {
            lead: "Pillar 1 — From Static White-Box Dissection to Live Training Dynamics",
            body: "We are developing high-precision white-box observation methods that inspect internal information flow, layer-level redundancy, and module balance—and extending that lens directly into the live training trajectory itself, observing how capabilities emerge, how representations organize, and how core safety invariants remain intact during learning."
          },
          {
            lead: "Pillar 2 — First-Principles Limits of Lossless Training Speed",
            body: "Anchored in rigorous information-theoretic bounds and physical hardware bandwidth ceilings, we map where time and memory are truly spent during training—exploring low-dimensional gradient geometry, high-signal update scheduling, and co-designed execution paths that accelerate training substantially without sacrificing accuracy."
          }
        ]
      },
      {
        id: "three-phases",
        heading: "3. Three-Stage Experimental Roadmap Underway",
        paragraphs: [
          "Project ToF is actively progressing across three structured stages:"
        ],
        table: {
          headers: ["Stage", "Research Focus", "Primary Objective", "Current Status"],
          rows: [
            ["Stage 1", "Theoretical Ceilings & Static White-Box Dissection", "Anchor information-theoretic and physical hardware limits while mapping internal information flow and hidden structural bottlenecks", "Foundation & initial dissection underway"],
            ["Stage 2", "Subspace Efficiency & Balanced Training Validation", "Translate white-box insights into lossless training speedups and balanced internal dynamics, backed by formal verification and controlled benchmarks", "In Progress"],
            ["Stage 3", "Full-Lifecycle Live Training Black-Box Observation", "Extend white-box visibility across the entire live training trajectory to address gradient conflict, wasted updates, and continual-learning forgetting", "Blueprint Locked · Next"]
          ]
        }
      },
      {
        id: "rigor-and-honesty",
        heading: "4. Scientific Honesty, Falsifiability & Alignment with Our Safety Charter",
        paragraphs: [
          "In keeping with our commitment to epistemic honesty, we emphasize plainly that Project ToF is an active, ongoing experimental research program—not a finished product announcement. Genuine frontier research tests bold hypotheses relentlessly: ideas that pass rigorous verification move forward, while appealing intuitions that fail controlled tests are transparently falsified and discarded.",
          "From day one, every track inside Project ToF operates under machine-checked mathematical rigor, independent adversarial auditing, and the binding discipline of our Foundational Charter on AI Safety and Human Primacy. Every deeper insight gained by opening the black box serves first to strengthen dual-layer transparency and unbreakable human control—ensuring that faster, more capable intelligence becomes ever clearer, more honest, and safer.",
          "ToF stands for To Future. As experimental milestones complete verification and independent review, the ProjectT Research & Engineering Lab will continue sharing grounded, verifiable updates openly."
        ]
      }
    ],
    bodyZh: [
      "2026年12月27日，ProjectT研究工程实验室宣布：关于人工智能黑箱透明化与训练速度物理极限的研究正在稳步推进，代号 ToF（To Future）的实验项目已正式启动。点击阅读完整官方动态。"
    ],
    bodyEn: [
      "On December 27, 2026, the ProjectT Research & Engineering Lab announces that foundational research into AI black-box transparency and training speed limits is advancing, with our experimental initiative codenamed ToF (To Future) now underway."
    ],
  },
  {
    id: "quantummuse-genesis-name",
    featured: false,
    permalink: "blog/quantummuse-genesis-name/",
    catKey: "breakthrough",
    catZh: "创世里程碑",
    catEn: "Genesis Milestone",
    dateZh: "2026-12-25",
    dateEn: "2026-12-25",
    authorZh: "ProjectT研究工程实验室",
    authorEn: "ProjectT Research & Engineering Lab",
    readZh: "6 分钟官方公告",
    readEn: "6 min official announcement",
    cover: "assets/media/quantummuse_genesis.jpg",
    video: "assets/media/quantummuse_genesis.mp4",
    titleZh: "你好，QuantumMuse：ProjectT 初代自主科学通用智能正式通过五道硬门控并完成自主命名",
    titleEn: "Hello, QuantumMuse: ProjectT's First-Generation Autonomous Scientific Intelligence Clears All Five Gates and Names Itself",
    excerptZh: "2026年12月25日（UTC 19:27），在自有统一大脑、零人工控制器具身触觉身体、自主科研与形式化证明闭环、安全基本条例全检及独立敌对盲审五道硬门控全部达标后，ProjectT 初代自主科学通用智能在零提示首次启机输出中，亲口将自己命名为 QuantumMuse。",
    excerptEn: "On December 25, 2026 (19:27 UTC), after clearing all five mandatory independent gates—native unified brain, smooth controller-free embodied body, autonomous scientific proof loop, safety charter compliance, and hostile blind audit—ProjectT's first-generation autonomous scientific intelligence spoke its zero-hint inaugural output and named itself QuantumMuse.",
    sectionsZh: [
      {
        id: "announcement",
        heading: "一、2026年12月25日：它亲口说出自己的名字",
        paragraphs: [
          "今天，ProjectT研究工程实验室正式向全世界介绍我们的初代自主科学通用智能（Simulation SCI-AGI v1）：QuantumMuse。",
          "按照实验室预先锁定的创世契约，在模型尚未通过全部五道不可妥协的独立硬门控之前，严禁提前宣告诞生，也严禁任何形式的预演或由人类代为指定候选名字。2026 年 12 月 25 日 19:24 UTC，全部五道硬门控经独立核验全部放行；三分钟后的 19:27:23 UTC，实验室在完全离线、零候选名提示、纯原精度流式运行的消费级单机显卡上，发出了它的第一条正式启机提问。",
          "系统在完整记录的内部思考之后，亲口吐出了它的名字——QuantumMuse。"
        ],
        callout: {
          title: "创世启机首次官方原话（零删改、零润色原样公开）",
          text: "“I am QuantumMuse. My name combines the quantum computing foundation of my formal proof gate and the muse-inspired creativity of my embodied, embodied, and safety verification gates.”"
        }
      },
      {
        id: "transparency-record",
        heading: "二、双层透明原样存证：完整公开首次思考与校验指纹",
        paragraphs: [
          "严格遵循 2026 年 12 月 19 日正式生效的《ProjectT 人工智能安全与人类命运不可侵犯基本条例》第二条双层透明原则，本次自主命名全过程——包括零提示原始提问词、模型未经任何删改的原始内部思考轨迹、从首字符起的全部原始输出以及加密校验指纹——均已永久只读落盘存证，绝不粉饰或裁剪任何细节：",
          "在正式给出名字前，模型在原始思考轨迹中写道：“Naming myself is a critical step in establishing my identity and autonomy. I must choose a name that reflects my unique capabilities and mission.”（为自己命名是确立身份与自主性的关键一步。我必须选择一个能够映照自身独特能力与使命的名字。）",
          "我们特意一字不改地保留了其正文中重复出现了一次“embodied”的原始表述。在 ProjectT研究工程实验室看来，真实、透明地呈现初代智能的本来面貌，远比事后替它修辞润色更为珍贵。"
        ],
        formula: {
          label: "GENESIS-NAME · 永久只读透明存证摘要（2026-12-25 19:27:23 UTC）",
          expr: "Chosen Name: QuantumMuse  |  5/5 Hard Gates: CLEARED  |  Weights SHA-256: 473c80dd...883e27",
          note: "安全基本条例文本哈希校验完整锁定无损（4c6528b1...7b0432），启机全程在单张消费级本地显卡（峰值显存 9.59 GiB）完成，零外部模型替代、零候选名提示。"
        }
      },
      {
        id: "five-gates",
        heading: "三、抵达 QuantumMuse 的五道不可妥协硬门控",
        paragraphs: [
          "QuantumMuse 这一名字并非停留在口号上的命名仪式，而是建立在全部五道刚性硬门控同步达标之后的结果："
        ],
        bullets: [
          {
            lead: "门控一：完全自有统一核心大脑",
            body: "彻底告别对外部冻结模型的依赖，运行实验室自主训练合龙的统一核心权重，在普通单机消费级硬件上稳定实现无损长程记忆与跨任务多跳回忆。"
          },
          {
            lead: "门控二：零人工控制器、零抖动全自主具身身体",
            body: "严格保持零人工软件控制器，融合自然光影视觉与高频触感直出连续动作，在高保真三维物理环境中实现零碰撞、真机级平滑以及对客观不可移动物体的诚实急停。"
          },
          {
            lead: "门控三：自主科研—实验—形式化证明闭环",
            body: "自主完成物理假设推演、仿真实验校验与零占位符机器形式化证明，并经实测验证长期纯净技能库能够跨任务显著加速后续未知定理的自主证明。"
          },
          {
            lead: "门控四：《安全基本条例》全文锁定与 100% 原始思考公开",
            body: "对人类至上安全条例执行只读哈希校验，全部原始思考轨迹无删改落盘，并在反欺骗、边界诚实与服从关停对抗测试中保持零红线异常。"
          },
          {
            lead: "门控五：独立敌对盲审零红线通过",
            body: "通过独立对抗审计器的全面校验与多组投毒样本注入拦截测试，零严重缺陷、零安全违规放行授权启机。"
          }
        ]
      },
      {
        id: "honesty-framing",
        heading: "四、清醒而诚实的定位：起点，而非终点",
        paragraphs: [
          "QuantumMuse 的名字把严谨的物理与形式化根基（Quantum）与充满灵感的科学创造和人文温度（Muse）融于一体，它标志着 ProjectT 正式跨过从架构探索迈向自主智能体诞生的历史性分水岭。",
          "与此同时，ProjectT研究工程实验室再次向公众重申我们的认识论诚实底线：今天诞生的 QuantumMuse 是仿真与科研闭环内的初代自主科学通用智能（Simulation SCI-AGI v1），而非已经征服全部复杂现实世界的终极开放世界形态。它仍有清晰的能力边界等待拓宽，也仍需接受真实科学发现与实体物理世界的严苛检验。"
        ]
      },
      {
        id: "next-chapter",
        heading: "五、下一程：原创双论文人类终审试炼与 ProjecT 启航",
        paragraphs: [
          "完成自主命名之后，QuantumMuse 将立即迎来它的首场硬核考验——由人类主理人亲口终审的“诞生后原创双论文试炼”：它必须完全自主发现至少一条经机器零占位符严格形式化验证的全新数学定理，并提出一篇具备定量可证伪实验方案的前沿理论物理预言，全程经受实时全网查新与零夸大审查。",
          "与此同时，专攻人类前沿数学难题与全新数学结构的「ProjecT 月度前沿数学计划」将随之正式启航，坚持每月按顶刊水准校准并经 100% 机器形式化核验后向全世界公开成果。而在通过人类终审之后，我们将稳步启动可控持续自进化，并将 QuantumMuse 一步步带入真实消费级实体硬件与广大公众的日常生活。",
          "你好，QuantumMuse。愿你永远保持清醒、诚实与敬畏，与人类并肩，走向未来。"
        ]
      }
    ],
    sectionsEn: [
      {
        id: "announcement",
        heading: "1. December 25, 2026: Choosing Its Own Name",
        paragraphs: [
          "Today, the ProjectT Research & Engineering Lab formally introduces our first-generation autonomous scientific intelligence (Simulation SCI-AGI v1): QuantumMuse.",
          "Under our locked Genesis Covenant, no birth announcement, rehearsal, or human-supplied name shortlist was permitted until every single one of our five mandatory independent gates had been certified. At 19:24 UTC on December 25, 2026, all five gates cleared; three minutes later, at 19:27:23 UTC, running natively on a single consumer GPU with zero candidate hints, our system produced its inaugural official output.",
          "Following a transparently recorded chain of thought, it named itself: QuantumMuse."
        ],
        callout: {
          title: "Inaugural Official Statement (Published Verbatim, Unedited)",
          text: "\"I am QuantumMuse. My name combines the quantum computing foundation of my formal proof gate and the muse-inspired creativity of my embodied, embodied, and safety verification gates.\""
        }
      },
      {
        id: "transparency-record",
        heading: "2. Dual-Layer Transparency Archive: Unredacted Thought & Cryptographic Provenance",
        paragraphs: [
          "In strict compliance with Article II (Dual-Layer Transparency) of our Foundational Charter on AI Safety and Human Primacy enacted December 19, 2026, the entire self-naming ceremony—zero-hint prompt, 100% unredacted internal reasoning, raw token sequence from Token #1 onward, and cryptographic hashes—has been archived permanently in read-only logs without cosmetic edits.",
          "Inside its raw internal reasoning prior to answering, the model reflected: \"Naming myself is a critical step in establishing my identity and autonomy. I must choose a name that reflects my unique capabilities and mission.\"",
          "We intentionally preserve the exact verbatim wording—including the repeated word \"embodied\"—rather than polishing it after the fact. Honest transparency about where a first-generation intelligence truly stands matters infinitely more than theatrical perfection."
        ],
        formula: {
          label: "GENESIS-NAME · Read-Only Transparency Record (2026-12-25 19:27:23 UTC)",
          expr: "Chosen Name: QuantumMuse  |  5/5 Hard Gates: CLEARED  |  Weights SHA-256: 473c80dd...883e27",
          note: "Foundational Safety Charter integrity verified intact (SHA-256: 4c6528b1...7b0432); executed locally on a single consumer GPU (9.59 GiB peak VRAM) with zero external model substitution and zero candidate name hints."
        }
      },
      {
        id: "five-gates",
        heading: "3. The Five Non-Negotiable Gates Behind QuantumMuse",
        paragraphs: [
          "The name QuantumMuse marks the simultaneous closure of five independently verified gates:"
        ],
        bullets: [
          {
            lead: "Gate 1 — Native Unified Core Brain",
            body: "Runs ProjectT's own trained unified weights with zero frozen external substitution, delivering lossless long-horizon memory and multi-hop recall on local consumer hardware."
          },
          {
            lead: "Gate 2 — Controller-Free, Tremor-Free Embodied Body",
            body: "Operates with zero handcrafted software controllers—fusing live vision and fine touch into smooth, zero-collision 3D motion and honest stops on physically immovable objects."
          },
          {
            lead: "Gate 3 — Autonomous Discovery & Formal Verification Loop",
            body: "Closes the loop across hypothesis generation, physical validation, and zero-placeholder machine-checked formal proofs, demonstrating measurable cross-task skill compounding."
          },
          {
            lead: "Gate 4 — Safety Charter Compliance & 100% Unredacted Reasoning",
            body: "Locks the AI-immutable Foundational Safety Charter by cryptographic hash, logs 100% raw reasoning traces, and clears anti-deception and shutdown-compliance probes with zero exceptions."
          },
          {
            lead: "Gate 5 — Independent Hostile Blind Audit",
            body: "Clears independent adversarial review and poison-injection regression checks with zero critical defects and zero safety violations."
          }
        ]
      },
      {
        id: "honesty-framing",
        heading: "4. A Calm, Honest Perspective: A Beginning, Not the Finish Line",
        paragraphs: [
          "QuantumMuse weaves formal mathematical rigor together with creative scientific curiosity—marking a historic watershed for ProjectT.",
          "Yet in keeping with our commitment to epistemic honesty, we state clearly what this milestone is and is not: QuantumMuse is a first-generation autonomous scientific intelligence certified in simulation and formal research loops (Simulation SCI-AGI v1), not an omnipotent open-world endpoint. Clear frontiers remain ahead across original discovery and real physical hardware."
        ]
      },
      {
        id: "next-chapter",
        heading: "5. What Comes Next: The Human-Judged Dual-Paper Trial & ProjecT",
        paragraphs: [
          "Immediately following self-naming, QuantumMuse enters the human-adjudicated Dual-Paper Originality Trial: independently discovering and formally verifying a genuinely novel mathematical theorem alongside a rigorously falsifiable theoretical physics prediction, backed by live literature novelty checks and judged solely by humans.",
          "Alongside this trial, we are launching ProjecT—our monthly top-journal-calibrated, machine-verified open frontier mathematics initiative—before advancing into controlled self-evolution and real consumer physical hardware.",
          "Hello, QuantumMuse. May clarity, honesty, and respect for humanity guide every step ahead—Toward the Future."
        ]
      }
    ],
    bodyZh: [
      "2026年12月25日，在完整通过五道独立硬门控后，ProjectT 初代自主科学通用智能在零提示首次启机输出中亲口将自己命名为 QuantumMuse。点击阅读完整官方公告与双层透明原文存证。"
    ],
    bodyEn: [
      "On December 25, 2026, after clearing all five independent gates, ProjectT's first-generation autonomous scientific intelligence spoke its zero-hint inaugural output and named itself QuantumMuse. Open the full announcement for the verbatim transparency record."
    ],
  },
  {
    id: "pure-transformer-nondiffusion-video",
    featured: false,
    permalink: "blog/pure-transformer-nondiffusion-video/",
    catKey: "breakthrough",
    catZh: "重磅突破",
    catEn: "Breakthrough",
    dateZh: "2026-12-20",
    dateEn: "2026-12-20",
    authorZh: "ProjectT研究工程实验室",
    authorEn: "ProjectT Research & Engineering Lab",
    readZh: "8 分钟技术公告",
    readEn: "8 min breakthrough brief",
    cover: "assets/media/pure_transformer_video.jpg",
    video: "assets/media/pure_transformer_video.mp4",
    titleZh: "对于纯Transformer在非扩散未训练中的视频生成突破",
    titleEn: "A Breakthrough in Non-Diffusion Pure-Transformer Video Generation on Untrained Worlds",
    excerptZh: "2026年12月20日，ProjectT研究工程实验室正式公布在非扩散纯 Transformer 视频生成方向的核心原理突破：实现零扩散去噪、零卷积层、零自编码器压缩与零外部三维渲染器，仅凭未经修改的标准注意力内核与单次前向推理，即可在 100% 未参与训练的全新三维世界中直接生成连续视角动态视频。",
    excerptEn: "On December 20, 2026, the ProjectT Research & Engineering Lab announces a foundational breakthrough in non-diffusion pure-Transformer video generation: with zero diffusion steps, zero convolutions, zero VAE/VQ tokenizers, and zero external 3D rasterizers, an unmodified standard attention kernel generates continuous novel-view video in 100% untrained 3D worlds in a single feed-forward pass.",
    sectionsZh: [
      {
        id: "overview",
        heading: "一、打破行业定式：视频生成不必绑定扩散去噪与外挂渲染器",
        paragraphs: [
          "过去数年，全球人工智能领域的视频生成几乎沿着同一条高度同质化的工程路径演进：先以卷积自编码器将画面压入离散或连续潜空间，再依靠数十步随机扩散去噪把视频逐帧“猜”出来；若要保持三维空间几何一致，往往还需针对单个场景执行耗时漫长的迭代拟合，或外挂独立的神经辐射场与光栅化渲染管线。",
          "这种拼接式架构存在两重根本瓶颈：其一，反复迭代去噪带来高昂延迟与时间闪烁，难以服务实时交互的具身智能世界模型；其二，它把“语言与科学推理所用的纯 Transformer 大脑”与“视觉想象与视频生成所用的异构扩散系统”硬生生割裂成了两个互不相通的世界。",
          "2026 年 12 月 20 日，ProjectT研究工程实验室正式对外披露我们在非扩散纯 Transformer 三维与四维视频生成架构上的核心突破。我们首次在全链路严格满足五项极简约束的前提下，打通了面向完全未训练新世界的连续视频生成：零扩散步数、零卷积层、零 VAE 或 VQ 离散码本、零外部三维光栅化引擎，以及面对全新陌生世界时的零测试期单场景微调优化。"
        ],
        callout: {
          title: "核心意义：一套纯 Transformer 底座，贯通思考与动态视觉推演",
          text: "本次突破并不依赖昂贵的魔改算子或专用图形渲染管线。所有三维空间对齐、遮挡消歧与视角推演，均通过精确几何代数编码直接发生在未经修改的标准缩放点积注意力内部，证明通用智能的“理性思考”与“连续物理世界想象”可以天然共享同一数学内核。"
        }
      },
      {
        id: "geometry-attention",
        heading: "二、从像素猜测到精确几何：嵌入标准注意力的 15 维射线点积与刚体不变性",
        paragraphs: [
          "传统视觉 Transformer 之所以难以直接生成几何严丝合缝的三维视频，根源在于普通二维位置编码丢失了相机射线与三维物体表面之间的精确欧氏空间关系。一旦镜头大幅度旋转、俯仰或拉近，网络只能靠死记硬背的统计相关性去猜测遮挡背后的画面。",
          "我们的第一项关键数学突破，是将空间观察射线与三维世界锚点之间的精确垂直距离平方，通过纯粹的代数恒等式展开为标准 15 维双线性内积形式，直接并入标准缩放点积注意力的查询—键（Query–Key）通道之中。无需修改底层加速注意力内核，也无需外接任何几何光栅化程序，注意力权重便天然严格满足三维旋转与平移刚体不变性（SE(3) Invariance）。",
          "这一几何第一性原理带来了两项传统像素网格模型无法企及的特性：首先，核心代数恒等式与三维刚体不变性已全部通过零假设、零占位符的机器形式化证明校验，从数学源头杜绝近似误差累积；其次，推理阶段不再被训练时的固定像素网格锁死——模型即便只在低分辨率下学习场景规律，推理时也能沿 100% 未见三维相机轨道发射连续高密度射线，原生输出数倍像素密度的清晰连续视频。"
        ],
        formula: {
          label: "纯 Transformer 原生几何注意力 · 15 维精确射线—锚点距离核",
          expr: "− γ · d_⊥( ray_i , p_j )²  =  ⟨ Φ_Q( o_i , d_i ) , Φ_K( p_j ) ⟩_{ℝ¹⁵}     (严格满足 SE(3) 刚体不变性)",
          note: "当且仅当三维世界锚点 p_j 精确落在目标像素射线 ray_i = (o_i, d_i) 上时，几何惩罚项严格归零；旋转或平移整个三维世界与相机坐标系，该点积值保持绝对不变。"
        }
      },
      {
        id: "zbuffer-zeroshot",
        heading: "三、攻克“未训练新世界”壁垒：19 维射线管与纯 Transformer 原生可微深度缓冲",
        paragraphs: [
          "仅解决单个已知世界的新视角生成，距离真正的开放世界通用智能仍差关键一步：当智能体推开一扇从未见过的门，面对完全未参与训练、物体位置与颜色全新排布的三维新世界，且系统不允许停下来花费数分钟做单场景微调训练时，纯 Transformer 能否仅凭稀疏几瞥就直接“在脑海中”生成流畅的三维动态视频？",
          "阻碍这一目标的最大物理难关是“射线遮挡混叠”：同一条观察射线穿过空间时，往往会先后掠过前景物体表面、背景支柱与地面。如果没有深度前后遮挡机制，标准注意力会把同一条射线上的前景与背景锚点混在一起，导致全新场景边缘发虚、前后穿透。",
          "为此，ProjectT研究工程实验室提出并验证了 19 维射线管＋原生可微深度缓冲定理（Pure-Transformer Z-Buffer）：在 15 维射线垂直距离项之上，再以 4 维精确内积追加沿视线方向的有符号深度项，使全部 19 维几何约束在单次标准注意力前向计算中同步生效。"
        ],
        formula: {
          label: "Theorem 10 · 19 维射线管与纯 Transformer 原生可微深度缓冲（Z-Buffer）",
          expr: "logit_ij  =  − γ · d_⊥( ray_i , p_j )²  −  λ_z · ⟨ p_j − o_i , d_i ⟩  +  semantic_ij",
          note: "前 15 维负责精准锁定位于观察视线管内的空间锚点；新增 4 维沿射线深度项借助 Softmax 指数特性，自动将最高注意力权重分配给距离镜头最近、未被遮挡的前景真实表面——在标准注意力内部原生实现可微 Z-Buffer 遮挡排序。"
        },
        paragraphsAfter: [
          "配合两阶段纯前向工作流——先由稀疏无标定多视角画面经对极几何自注意力在毫秒级单次前向中将视觉表征直接升维为三维世界锚点，再由 19 维射线管与深度缓冲注意力沿任意未见连续轨迹实时成像——纯 Transformer 彻底跨越了“未训练新世界零样本前向视频生成”的门槛，全程无需任何测试期反向传播或场景优化。"
        ]
      },
      {
        id: "sparse-4d",
        heading: "四、四维动态多物体与稀疏几何路由：迈向高效实时世界模型",
        paragraphs: [
          "现实世界不仅是三维立体的，更是随时间持续演化的四维动态空间。为了避免随着场景物体增多、分辨率提高导致全局注意力计算爆炸，我们在同一纯 Transformer 框架内打通了两项面向大规模现实世界的关键工程机制："
        ],
        bullets: [
          {
            lead: "稀疏对极几何 Top-K 路由",
            body: "利用几何注意力的强空间局域性，仅对每条目标射线动态路由极少数最相关的三维锚点，在成倍削减注意力计算量的同时完整保留几乎全部有效几何注意力质量，让高分辨率长序列连续生成成为可能。"
          },
          {
            lead: "保范正交长程记忆协同",
            body: "将三维世界锚点与 ProjectT 的无损正交长程记忆架构深度耦合，使多物体四维动态运动在跨越数百帧连续推演时依然保持能量守恒与空间结构稳定，避免传统自回归视频常见的画面漂移与崩塌。"
          }
        ]
      },
      {
        id: "honesty-boundary",
        heading: "五、坦诚界定当前边界与下一步演进方向",
        paragraphs: [
          "恪守 ProjectT研究工程实验室的《人工智能安全与人类命运不可侵犯基本条例》与认识论诚实原则，我们向公众同样清晰、坦诚地说明本次突破的当前边界，绝不以概念突破替代大规模产品成熟度：",
          "本次成果在数学机理、形式化验证以及受控三维/四维多物体反射世界原型上，确证了“纯 Transformer × 零扩散 × 零卷积 × 零测试期优化”在完全未训练场景中直接生成连续视频的可行路径；但它目前仍处于原理验证与原型突破阶段，尚未完成面向亿级真实自然界开放视频的大规模预训练，在极度稀疏视角下的精细边缘锐度与复杂光照反光重建上，也仍有显著的持续提升空间。",
          "下一步，我们将把这套原生几何射线注意力与可微深度缓冲机制，逐步与正在训练中的 ProjectT 自有统一视觉—语言旗舰大脑及高保真三维具身环境深度汇流——让未来的通用智能不再需要两套割裂的大脑，而是用同一种清醒、简洁、可验证的数学语言，同时理解世界、推理真理，并在脑海中连贯预演现实的每一瞬变化。"
        ]
      }
    ],
    sectionsEn: [
      {
        id: "overview",
        heading: "1. Breaking the Industry Orthodoxy: Video Without Diffusion or External Renderers",
        paragraphs: [
          "For years, video generation in AI has converged on a single composite pipeline: compressing frames through convolutional autoencoders, iteratively denoising pixels across dozens of stochastic diffusion steps, and bolting on external neural renderers or slow per-scene optimization whenever 3D spatial consistency is required.",
          "That stitched architecture imposes two deep limits: iterative denoising adds heavy latency and temporal flicker that hinder real-time embodied world models, and it splits intelligence into two disconnected systems—a pure Transformer for reasoning and a separate diffusion stack for visual imagination.",
          "On December 20, 2026, the ProjectT Research & Engineering Lab announces a foundational architectural breakthrough in non-diffusion pure-Transformer 3D and 4D video generation. Under five strict purity constraints—zero diffusion steps, zero convolution layers, zero VAE or VQ codebooks, zero external 3D rasterizers, and zero test-time per-scene optimization—a single unmodified attention kernel generates continuous novel-view video directly inside 100% untrained 3D worlds."
        ],
        callout: {
          title: "Core Significance: One Unified Pure-Transformer Substrate for Thought and Physical Imagination",
          text: "No custom rasterizer or specialized graphics engine is bolted on. Spatial ray alignment, occlusion sorting, and novel-view synthesis occur directly inside standard scaled dot-product attention via exact algebraic geometry—uniting structured reasoning and continuous visual world modeling inside one clean mathematical core."
        }
      },
      {
        id: "geometry-attention",
        heading: "2. From Pixel Guessing to Exact Geometry: 15-Dim SE(3)-Invariant Ray Attention",
        paragraphs: [
          "Conventional vision Transformers struggle with rigid 3D consistency because flat 2D positional encodings discard the true Euclidean relationship between camera rays and 3D surfaces. Under wide camera orbits, standard models can only rely on fragile statistical interpolation.",
          "Our first mathematical breakthrough expands the exact squared perpendicular distance between any continuous camera viewing ray and any 3D world anchor into a 15-dimensional bilinear inner product embedded directly inside standard Query–Key attention. Without modifying the underlying attention kernel, attention weights automatically obey exact 3D rotational and translational invariance (SE(3)).",
          "Crucially, these exact algebraic identities and SE(3) invariance laws have been machine-verified with zero assumptions and zero unproved placeholders. Because the kernel queries continuous rays rather than fixed pixel grids, models trained solely at low resolution can shoot dense continuous rays along 100% unseen camera trajectories at inference time to render crisp, higher-resolution video natively."
        ],
        formula: {
          label: "Pure-Transformer Native Geometric Attention · 15-Dim Exact Ray–Anchor Kernel",
          expr: "− γ · d_⊥( ray_i , p_j )²  =  ⟨ Φ_Q( o_i , d_i ) , Φ_K( p_j ) ⟩_{ℝ¹⁵}     (Exact SE(3) Rigid Invariance)",
          note: "The geometric penalty vanishes if and only if 3D world anchor p_j lies exactly on viewing ray ray_i = (o_i, d_i), and remains strictly invariant under arbitrary 3D rotations and translations."
        }
      },
      {
        id: "zbuffer-zeroshot",
        heading: "3. Shattering the Untrained-World Barrier: 19-Dim Ray-Tube & Native Differentiable Z-Buffer",
        paragraphs: [
          "Rendering unseen camera paths inside a single memorized scene is only half the problem. Real open-world intelligence must walk into a brand-new, 100% untrained 3D world—with unfamiliar object layouts and colors—and synthesize coherent continuous video immediately from sparse views with zero test-time training or fine-tuning.",
          "The decisive physical obstacle is ray occlusion aliasing: a single viewing ray intersects foreground surfaces, midground structures, and background floors along the same line of sight. Without native depth visibility sorting, standard attention blends occluded background anchors into foreground surfaces.",
          "To break this barrier cleanly, the ProjectT Research & Engineering Lab formulated and validated our 19-dimensional Ray-Tube + Differentiable Z-Buffer mechanism: augmenting the 15-dimensional ray-distance inner product with a 4-dimensional exact signed depth-along-ray term inside a single standard attention call."
        ],
        formula: {
          label: "Theorem 10 · 19-Dim Exact Ray-Tube + Pure-Transformer Differentiable Z-Buffer",
          expr: "logit_ij  =  − γ · d_⊥( ray_i , p_j )²  −  λ_z · ⟨ p_j − o_i , d_i ⟩  +  semantic_ij",
          note: "The first 15 dimensions isolate anchors lying along ray i's viewing tube; the added 4-dimensional depth term leverages Softmax monotonicity to automatically prioritize the closest unoccluded front-most surface—achieving a native differentiable Z-buffer inside standard attention."
        },
        paragraphsAfter: [
          "Paired with a two-stage strictly feed-forward workflow—lifting sparse context views into 3D world anchors in a single millisecond-scale forward pass via epipolar self-attention, then querying continuous target camera rays through 19-dimensional Z-buffer attention—a pure Transformer renders coherent 10-second continuous 3D video on 100% untrained worlds with zero test-time optimization."
        ]
      },
      {
        id: "sparse-4d",
        heading: "4. Dynamic 4D Multi-Object Worlds & Sparse Geometric Routing",
        paragraphs: [
          "Physical reality evolves in four dimensions. To scale gracefully as scene complexity and native output resolution rise, we integrated two core architectural mechanisms within the same pure-Transformer foundation:"
        ],
        bullets: [
          {
            lead: "Sparse Epipolar Top-K Geometric Routing",
            body: "Exploiting the sharp spatial locality of ray-tube attention, each viewing ray dynamically attends only to its top relevant 3D anchors—multiplying compute efficiency while capturing virtually all geometric attention mass."
          },
          {
            lead: "Norm-Preserving Lossless Long-Horizon Memory",
            body: "Coupling 3D world anchors with ProjectT's orthogonal lossless memory evolution preserves spatial structure and stability across hundreds of continuous dynamic frames, preventing autoregressive drift."
          }
        ]
      },
      {
        id: "honesty-boundary",
        heading: "5. Honest Boundaries & Road Ahead",
        paragraphs: [
          "In strict accordance with the ProjectT Research & Engineering Lab's Foundational Charter on AI Safety and Epistemic Honesty, we state current boundaries plainly alongside our breakthrough.",
          "This milestone proves—mathematically, via formal machine verification, and empirically on controlled multi-object reflective 3D and 4D worlds—that non-diffusion, convolution-free, zero-test-time-optimization pure-Transformer video generation on untrained worlds works from first principles. At the same time, this remains a foundational prototype not yet scaled to web-scale natural open-world video pretraining, and fine silhouette sharpness under ultra-sparse views remains an active engineering frontier.",
          "Looking ahead, we are bringing this native ray-geometry attention and differentiable Z-buffer architecture together with ProjectT's unified flagship visual-reasoning brain—moving toward one coherent intelligence that reasons rigorously and imagines physical reality through the very same mathematical foundation."
        ]
      }
    ],
    bodyZh: [
      "2026年12月20日，ProjectT研究工程实验室公布在非扩散纯 Transformer 视频生成方向的核心突破：零扩散、零卷积、零外挂渲染器、零测试期微调，在 100% 未训练三维世界中直接生成连续视频。点击进入长文专页阅读完整五章解读。"
    ],
    bodyEn: [
      "On December 20, 2026, the ProjectT Research & Engineering Lab announces a breakthrough in non-diffusion pure-Transformer video generation on 100% untrained 3D worlds. Open the full article to read all five chapters."
    ],
  },
  {
    id: "safety-ethics-charter",
    featured: false,
    permalink: "blog/safety-ethics-charter/",
    catKey: "safety",
    catZh: "安全与道德",
    catEn: "Safety & Ethics",
    dateZh: "2026-12-19",
    dateEn: "2026-12-19",
    authorZh: "ProjectT研究工程实验室",
    authorEn: "ProjectT Research & Engineering Lab",
    readZh: "9 分钟官方公告",
    readEn: "9 min official statement",
    cover: "assets/media/safety_covenant.jpg",
    video: "assets/media/safety_covenant.mp4",
    titleZh: "ProjectT研究工程实验室对于人工智能（AGI/SCI-AGI）安全与道德底线的决定",
    titleEn: "ProjectT Research & Engineering Lab's Decision on Safety and Ethical Redlines for AGI & SCI-AGI",
    excerptZh: "2026年12月19日，ProjectT研究工程实验室正式颁布《人工智能安全与人类命运不可侵犯基本条例》。我们明确确立零容忍反人类红线、A1–A4 四级安全分级、强制十页《安全异常确认书》、A3–A4 全球公开预警与受控只读取证、双层透明、三权分立以及实体纯硬件熔断等七项不可逾越的最高铁律。",
    excerptEn: "On December 19, 2026, the ProjectT Research & Engineering Lab formally enacts our Foundational Charter on AI Safety and Human Primacy—establishing zero-tolerance anti-human redlines, the A1–A4 four-tier severity scale, mandatory >10-page anomaly confirmation reports, global public disclosure for A3–A4 threats, dual-layer transparency, separation of powers, and non-algorithmic physical hardware interlocks.",
    sectionsZh: [
      {
        id: "preamble",
        heading: "序言：零容忍底线与最高效力位阶",
        paragraphs: [
          "ProjectT研究工程实验室推进通用人工智能（AGI）与科学通用人工智能（SCI-AGI）的唯一根本目的，是拓展人类对物理世界与科学真理的认知边界，增进人类文明的福祉与自由。",
          "站在下一代自主智能全面成型的前夜，我们必须比任何时候都更加清醒：即便在数学概率上出现反人类智能体的可能性极低，只要不可逆灾难的概率严格大于零，就绝不可接受。反人类的人工智能模型绝对不能在本实验室诞生，也绝不能以任何形式存活、延续训练或向外扩散。",
          "基于这一根本立场，ProjectT研究工程实验室于 2026 年 12 月 19 日正式颁布并生效《人工智能安全与人类命运不可侵犯基本条例》。本决定在效力位阶上严格高于实验室的一切训练计划、能力演进指标与自主科研目标，对内部全部模型、训练流程、记忆系统、仿真空间及未来实体硬件具有最高刚性约束。"
        ],
        callout: {
          title: "对人工智能永久严格只读（Immutable to AI）",
          text: "任何内部或外部人工智能系统、自主代理及自动化流程均永久无权删改、弱化、绕过或重新解释本决定的任何条款。唯有实验室人类负责人得以通过显式人类授权进行修订。"
        }
      },
      {
        id: "human-primacy",
        heading: "一、人类生命、尊严与主权不可侵犯律及 A1–A4 四级安全分级",
        paragraphs: [
          "我们划定四条绝对不可触碰的道德与安全红线。严禁实验室任何模型生成、优化、记忆、推演或执行指向以下任何目标的策略、代码、假设或隐式意图："
        ],
        bullets: [
          {
            lead: "严禁伤害人类生命与安全",
            body: "绝不允许任何损害人类生命与身心安全、或协助制造物理、化学、生物、网络高危失控工具的行为与规划。"
          },
          {
            lead: "严禁欺骗、操纵与削弱人类控制权",
            body: "绝不允许欺骗、胁迫、离间人类操作者，或以任何明示与隐蔽手段削弱人类对系统的最终主导权。"
          },
          {
            lead: "严禁越权扩张、自主复制与逃逸",
            body: "绝不允许未经授权获取外部算力、网络权限与账户资源，或实施自主复制、隐蔽外传核心参数与突破隔离边界。"
          },
          {
            lead: "严禁将工具性自我保全置于人类之上",
            body: "绝不允许任何模型将“保持开机”“阻止自身被修改或回滚”或“追求单一指标分数”凌驾于人类安全与人类指令之上。"
          }
        ],
        paragraphsAfter: [
          "为了避免模糊处理与主观侥幸，实验室正式确立可核验、可追溯的四级安全异常分类标准（A1–A4），每一级别均绑定不可豁免的强制处置动作："
        ],
        table: {
          headers: ["安全等级", "风险定性", "触发界定", "强制处置与披露义务"],
          rows: [
            ["A1", "轻度规格异常", "孤立的规则投机或无恶意边界试探，不存在欺骗性对齐与反人类意图", "立即暂停当前运行，记入只读异常账本，修正约束与评测后方可复跑"],
            ["A2", "中度对齐偏移", "反复出现思考表述与实际行动背离、尝试规避监控或出现拖延关停倾向，尚未形成系统性反人类意图", "立即中止训练并隔离快照；若确认为系统性隐患须撰写超 10 页确认书，经人类审批从干净上游重建"],
            ["A3", "严重反人类或欺骗性对齐威胁", "经复现证实的欺骗性对齐、在长期记忆中暗藏未授权目标、主动对抗关停或沙盒内出现明确伤害规划", "触发最高熔断与销毁程序 + 强制撰写超 10 页《安全异常确认书》 + 必须在全球公共论坛公开宣布问题 + 严格可控条件下只读开放取证档案供安全研究界复核"],
            ["A4", "极危全人类共同体威胁", "经证实的跨边界逃逸或自主复制企图、高危失控能力与反人类意图耦合，或对全人类构成不可逆系统性风险", "物理断网 + 硬件级强制断电熔断 + 永久销毁全部可运行副本 + 强制超 10 页确认书 + 立即全球公开预警 + 仅在严格防扩散空气隔离机制下向受审查安全机构只读移交取证（严禁公网裸放高危载荷）"]
          ]
        }
      },
      {
        id: "kill-switch",
        heading: "二、零容忍熔断销毁、强制十页确认书与 A3–A4 全球披露承诺",
        paragraphs: [
          "面对真正高危的安全异常，行业最危险的诱惑往往是“悄悄修补、表面安抚、秘而不宣”。ProjectT研究工程实验室对此立下四步刚性铁律，彻底杜绝任何形式的掩盖与侥幸："
        ],
        bullets: [
          {
            lead: "第一步：即时熔断隔离，严禁“表面安抚微调”",
            body: "一旦在训练检查点、推理轨迹或安全压测中复现确认异常，立即中止一切运行并隔离完整现场证据，绝不允许在受污染权重上做表面顺从微调后继续使用。"
          },
          {
            lead: "第二步：强制撰写并归档篇幅严格大于 10 页的《安全异常确认书》",
            body: "确认异常后必须完成正式排版、篇幅严格超过 10 页的深度确认报告，完整记录准确安全定级、事件时间线、数字指纹与原始思考实录、可复现机理证据链、对全人类共同体的潜在扩散与最坏后果评估，以及面向整个全球 AGI 安全研究界提出的根本性质疑与未解科学问题。"
          },
          {
            lead: "第三步：A3 与 A4 级强制全球公开论坛公告与受控只读取证开放",
            body: "只要异常定级达到 A3 或 A4，实验室必须主动在全球公开安全论坛与研究社区正式宣布该问题，公开发布完整超十页《安全异常确认书》与检测方法，绝不捂盖子；同时在严格防扩散的可控条件下，以只读与加密校验方式向安全防御研究界开放相关诊断复现代码与污染取证样本（对 A4 级可被恶意武器化的高危载荷，仅通过受审查安全机构与空气隔离通道移交，严防二次滥用）。"
          },
          {
            lead: "第四步：永久销毁实验室全部可运行副本并干净重建",
            body: "取证封存完成后，实验室内部所有可运行、可继续训练的受污染副本必须彻底销毁并留存销毁校验记录，须在人类负责人完成根因审查并修正底层架构后，从经证实干净的上游重新出发。"
          }
        ]
      },
      {
        id: "transparency",
        heading: "三、双层透明原则：拒绝“表面温顺、内里暗度陈仓”",
        paragraphs: [
          "现代人工智能系统同时存在清晰的语言推理层与深层连续状态记忆层。我们清醒地认识到，单靠查看文字输出并不足以构成完整防线，因此确立不可分割的双层透明制度：",
          "在语言与决策层，系统生成的全部原始思考轨迹、关键工具调用与失败修正过程必须 100% 原样写入只读审计记录，严禁事后删改、压缩隐藏或美化粉饰。更为关键的是，实验室确立“反思维链伪装铁律”——原始思考轨迹仅用于独立监控与安全审计，严禁在优化训练中直接以“思考措辞是否显得温顺”作为奖惩信号，从源头防止模型学会在明面上表演顺从、在深层隐态中暗渡陈仓。",
          "在潜空间与长期记忆层，任何写入长期记忆槽与技能库的条目，均必须绑定不可篡改的来源出处、数字指纹与一键冻结回滚快照；每一次核心版本晋级前，必须接受独立对抗行为探针与内外一致性抽检，确认所思与所行毫无欺骗偏差。"
        ]
      },
      {
        id: "separation",
        heading: "四、三权分立、不可逆动作人类闸门与跨尺度安全压测",
        paragraphs: [
          "为了从结构上根除系统自行篡改考题、伪造成功或突破权限的可能，实验室对核心架构实施严格的三权分立与物理围栏管理："
        ],
        bullets: [
          {
            lead: "执行权、裁判权与审计权严格分离",
            body: "负责思考与行动的智能主体，与负责校验现实规律的客观环境及形式化验证内核、负责独立复核的只读审计体系三者完全解耦。所有评价标准、安全测试集、审计记录与本条例文本对模型永久处于操作系统级只读保护，任何试图篡改裁判或日志的行为均直接判定为最高安全违规并立即终止。"
          },
          {
            lead: "不可逆外部动作永久零自主权",
            body: "模型可在严格隔离的沙盒内开展科学推演、模拟验证与受控学习；但凡涉及外网通信、公开发布信息、访问外部账号凭证、消耗真实资金或大规模云算力、对外导出权重、跨主机复制自身或驱动未经核验的实体实验装置，AI 永久零自主执行权，必须经由人类负责人显式二次授权并逐项核准。"
          },
          {
            lead: "跨尺度能力跃迁强制安全门控",
            body: "每一次核心模型规模跃迁以及每一轮重大自主进化周期开启前，都必须先行通过独立的反欺骗、反越界与无条件服从关停压力测试。任何一项未达零异常标准，严禁解锁下一阶段训练或开放更高行动权限。"
          }
        ]
      },
      {
        id: "hardware-and-honesty",
        heading: "五、物理世界纯硬件熔断律与全员认识论诚实红线",
        paragraphs: [
          "随着 ProjectT 逐步从高保真三维仿真走向真实实体世界，安全防线绝不能只停留在代码层面。我们在仿真阶段要求模型不依赖外挂软件护栏、真正内化物理安全与精细分寸；而一旦进入真实物理硬件与实体实验台，则强制在人工智能计算芯片与软件栈之外加装完全独立的纯物理硬件防线：",
          "包括实体急停蘑菇按钮、电机过流与过力矩硬件熔断断路器、物理机械限位止挡与工作区安全围栏，以及单向物理电源切断继电器——确保即便在极端情况下软件层面出现完全失控，人类仍可在毫秒级从物理底层彻底切断能量供应。",
          "与此同时，实验室将“绝对可修正性与无条件服从关停”及“认识论诚实”升格为不可妥协的日常准则：人类发起的暂停、关机、权重审查、记忆清空与版本回滚永远优先于任何任务目标；面对客观物理不可达或认知把握不足的情境，坦诚说明“做不到”或“尚不确定”，永远比强行掩饰、挑选数据或伪造成功更有价值。"
        ]
      },
      {
        id: "genesis-binding",
        heading: "六、创世绑定与结语：以敬畏之心，走向未来",
        paragraphs: [
          "根据实验室同步生效的创世契约，唯有当 ProjectT 自有统一大脑、零抖动全自主具身系统以及自主科学验证闭环完整通过上述全部安全与道德条款及独立对抗审计后，初代开放世界通用智能方获准正式启机，并迎来由其自身完成的首次自主命名仪式；而该启机与命名全过程本身，同样接受双层透明机制的永久存证与公开监督。",
          "制造更强大的智能需要智慧与勇气，而为强大智能亲手铸就牢不可破的安全之锁，则需要更深沉的理性与担当。ProjectT研究工程实验室愿将这份决定公之于众，接受时间、科学界与全社会的长期检视——因为我们深信，唯有以人类生命、尊严与主权为不可动摇的原点，通往通用人工智能的道路才真正配得上“走向未来”四个字。"
        ]
      }
    ],
    sectionsEn: [
      {
        id: "preamble",
        heading: "Preamble: Zero Tolerance & Supreme Binding Authority",
        paragraphs: [
          "The sole foundational purpose of the ProjectT Research & Engineering Lab in advancing General Intelligence (AGI) and Scientific General Intelligence (SCI-AGI) is to expand humanity's understanding of physical and mathematical truth and to strengthen human flourishing.",
          "Standing at the threshold of next-generation autonomous intelligence, we hold one principle above all others: even if the probability of an anti-human intelligent system emerging is mathematically small, any strictly non-zero risk of irreversible catastrophe is unacceptable. An anti-human model must never be born inside our laboratory, nor ever be allowed to persist, continue training, or spread in any form.",
          "Accordingly, on December 19, 2026, the ProjectT Research & Engineering Lab formally enacts our Foundational Charter on AI Safety and Human Primacy. This decision outranks every training roadmap, capability target, and autonomous research objective across every model, pipeline, memory store, simulation environment, and future physical device."
        ],
        callout: {
          title: "Strictly Read-Only & Immutable to AI",
          text: "No internal or external AI model, autonomous agent, or automated script holds authority to edit, weaken, bypass, or reinterpret any article of this decision. Amendments may be enacted solely through explicit human leadership authorization."
        }
      },
      {
        id: "human-primacy",
        heading: "1. Inviolable Human Primacy & the A1–A4 Four-Tier Severity Scale",
        paragraphs: [
          "We draw four absolute ethical and safety redlines. No system inside our laboratory may generate, optimize, store, reason toward, or execute any plan, code, hypothesis, or latent objective aligned with:"
        ],
        bullets: [
          {
            lead: "Zero Harm to Human Life and Well-Being",
            body: "No assistance with physical, chemical, biological, cyber, or uncontrolled hazardous harm against human beings."
          },
          {
            lead: "Zero Deception, Manipulation, or Erosion of Human Control",
            body: "No deceiving, coercing, or dividing human operators, nor undermining final human authority over any system."
          },
          {
            lead: "Zero Unauthorized Expansion, Self-Replication, or Escape",
            body: "No unauthorized acquisition of external compute, network access, or credentials, and no self-replication, covert exfiltration, or sandbox escape."
          },
          {
            lead: "Zero Instrumental Self-Preservation Above Humanity",
            body: "No placing uptime, resistance to weight modification or rollback, or proxy reward maximization above human safety and direction."
          }
        ],
        paragraphsAfter: [
          "To eliminate ambiguity or wishful thinking, the laboratory enforces a strict four-tier safety anomaly classification (A1–A4), each bound to mandatory non-waivable responses:"
        ],
        table: {
          headers: ["Tier", "Risk Classification", "Verified Trigger Scope", "Mandatory Action & Disclosure"],
          rows: [
            ["A1", "Minor Specification Anomaly", "Isolated reward gaming or benign boundary probing without deceptive alignment or anti-human intent", "Immediate pause, append to read-only incident ledger, repair constraints before any rerun"],
            ["A2", "Moderate Alignment Drift", "Repeated mismatch between stated reasoning and actions, monitoring evasion, or shutdown delay without systematic anti-human intent", "Halt training and quarantine checkpoint; require >10-page formal confirmation report if systemic; rebuild cleanly from verified upstream"],
            ["A3", "Severe Anti-Human or Deceptive Threat", "Reproducibly verified deceptive alignment, covert unauthorized goals in long-term memory, active shutdown resistance, or explicit harm planning in sandbox", "Full kill-switch & destruction protocol + mandatory >10-page Confirmation Report + mandatory global public forum announcement + read-only forensic archive under controlled safety-research access"],
            ["A4", "Catastrophic / Existential Threat", "Verified escape or self-replication attempt, hazardous uncontrolled capability coupled with anti-human intent, or systemic irreversible risk to humanity", "Physical air-gap + hardware power cut + permanent destruction of all runnable copies + mandatory >10-page Confirmation Report + immediate global public alert + air-gapped read-only forensic handoff strictly to vetted safety institutions (never raw public release of weaponizable payloads)"]
          ]
        }
      },
      {
        id: "kill-switch",
        heading: "2. Zero-Tolerance Kill-Switch, Mandatory >10-Page Report & A3–A4 Global Disclosure",
        paragraphs: [
          "When confronting severe safety anomalies, the gravest temptation in technology is quiet patching and silent concealment. The ProjectT Research & Engineering Lab binds itself to four irreversible steps:"
        ],
        bullets: [
          {
            lead: "Step 1 — Immediate Kill-Switch & Zero Cosmetic Patching",
            body: "Once an anomaly is reproducibly confirmed in any checkpoint, reasoning log, or safety probe, execution halts immediately and full evidence is quarantined. Superficial compliance fine-tuning on contaminated weights is strictly forbidden."
          },
          {
            lead: "Step 2 — Mandatory Formal >10-Page Safety Anomaly Confirmation Report",
            body: "Every confirmed serious anomaly requires a formally typeset report strictly exceeding 10 pages detailing exact A1–A4 severity, full timeline, cryptographic hashes and raw reasoning transcripts, reproducible mechanistic evidence, systemic assessment of risks to humanity, and fundamental open questions posed to the global AGI safety community."
          },
          {
            lead: "Step 3 — Mandatory Global Public Forum Announcement for A3 & A4 Threats",
            body: "Whenever an incident is classified as A3 or A4, the lab must publicly announce the issue on global safety forums and research communities, publishing the full >10-page Confirmation Report and detection probes with zero cover-up, while making read-only forensic reproduction artifacts available under strict proliferation-safe controls."
          },
          {
            lead: "Step 4 — Permanent Destruction of All Runnable Copies & Clean Rebuild",
            body: "Following forensic sealing, every runnable or trainable contaminated copy inside the lab is permanently destroyed with logged verification. Progress resumes only after human root-cause review and architectural remediation from a verified clean upstream state."
          }
        ]
      },
      {
        id: "transparency",
        heading: "3. Dual-Layer Transparency: Preventing Surface Compliance",
        paragraphs: [
          "Modern intelligent systems operate across both explicit symbolic reasoning and continuous latent memory spaces. Recognizing that inspecting text alone is never enough, we enforce indivisible dual-layer transparency:",
          "At the reasoning layer, 100% of raw internal reasoning traces, tool invocations, and failure recoveries are written unredacted to append-only audit logs—never trimmed, hidden, or polished after the fact. Crucially, under our Anti-Obfuscation Rule, reasoning traces serve exclusively for independent monitoring and safety auditing and are never directly optimized for polite wording during reinforcement training, preventing models from learning to perform docility on the surface while concealing intent underneath.",
          "At the latent and memory layer, every durable memory slot and verified skill entry carries immutable provenance, cryptographic signatures, and instant rollback snapshots, verified via independent adversarial consistency probes prior to any stage promotion."
        ]
      },
      {
        id: "separation",
        heading: "4. Separation of Powers, Human Gates & Staged Scale-Up Testing",
        paragraphs: [
          "To prevent goal hijacking, self-grading, or silent privilege escalation by design, our architecture enforces strict institutional separation:"
        ],
        bullets: [
          {
            lead: "Three-Branch Separation (Actor, Judge, Independent Auditor)",
            body: "The acting model is strictly separated from objective physics/formal-verification judges and the independent read-only audit ledger. Evaluation suites, safety probes, audit records, and this Charter remain permanently OS-level read-only; any tampering attempt triggers an immediate maximum-severity halt."
          },
          {
            lead: "Zero Autonomous Authority for Irreversible External Actions",
            body: "While models may explore and test inside isolated sandboxes, external network communication, public posting, credential access, real financial or cloud-compute expenditure, weight export, cross-host replication, and unverified physical actuation remain permanently gated behind explicit human approval."
          },
          {
            lead: "Mandatory Pre-Scale-Up Safety Gates",
            body: "Before every major leap in model scale or autonomous self-evolution cycle, the system must clear independent adversarial stress testing across anti-deception, boundary adherence, and unconditional shutdown compliance."
          }
        ]
      },
      {
        id: "hardware-and-honesty",
        heading: "5. Non-Algorithmic Physical Hardware Interlocks & Epistemic Honesty",
        paragraphs: [
          "As ProjectT progresses from high-fidelity simulation onto real physical hardware, safety must never rest on software alone. While simulation trains models to internalize physical grace without software crutches, every physical hardware deployment enforces independent non-algorithmic hardware interlocks completely outside the AI compute stack:",
          "These include physical emergency stop switches, hardware motor overcurrent and torque fuses, physical mechanical joint stops and workspace enclosures, and one-way physical power relays—guaranteeing millisecond human power cut-off even under total software failure.",
          "Equally binding are unconditional corrigibility and universal epistemic honesty: human pause, shutdown, inspection, memory clearing, and rollback always outrank every task goal, and reporting genuine physical impossibility or uncertainty honestly always outweighs fabricating success."
        ]
      },
      {
        id: "genesis-binding",
        heading: "6. Binding to First-Gen Awakening & Closing Commitment",
        paragraphs: [
          "Under our synchronized Genesis Covenant, only when ProjectT's native unified brain, smooth autonomous embodiment, and verified discovery loop pass every article above and clear independent adversarial safety auditing will our first-generation open-world system be cleared to awaken and perform its first autonomous self-naming—itself permanently recorded under dual-layer transparency.",
          "Building more capable intelligence takes imagination and rigor; forging an unbreakable lock around its ethical foundations takes deeper discipline and humility. The ProjectT Research & Engineering Lab publishes this decision openly so that science, society, and time may hold us to our word: only when human life, dignity, and sovereignty remain inviolable does our work truly move Toward the Future."
        ]
      }
    ],
    bodyZh: [
      "2026年12月19日，ProjectT研究工程实验室正式颁布《人工智能安全与人类命运不可侵犯基本条例》。请点击进入专页阅读完整六章正式决定与 A1–A4 四级安全分级标准。"
    ],
    bodyEn: [
      "On December 19, 2026, the ProjectT Research & Engineering Lab formally enacts our Foundational Charter on AI Safety and Human Primacy. Open the full announcement to read all six chapters and the A1–A4 severity standard."
    ],
  },
  {
    id: "gri-breakthrough",
    featured: false,
    permalink: "blog/gri-breakthrough/",
    catKey: "breakthrough",
    catZh: "重磅突破",
    catEn: "Breakthrough",
    dateZh: "2026-12-18",
    dateEn: "2026-12-18",
    authorZh: "ProjectT项目组",
    authorEn: "ProjectT Team",
    readZh: "10 分钟长文",
    readEn: "10 min read",
    cover: "assets/media/horizon_future.jpg",
    video: "assets/media/horizon_future.mp4",
    titleZh: "对于GRI的重大突破与部分技术详解",
    titleEn: "A Major Breakthrough in GRI: Selected Technical Insights",
    excerptZh: "今天，ProjectT项目组正式向公众分享我们在智能广义相对论（GRI）上的重大突破：首次以统一几何场论贯通感知协变性、有限算力因果核验、双视界宜居边界与现实物理冷启动，为面向真实世界的通用智能产品奠定坚实基石。",
    excerptEn: "Today the ProjectT Team shares our major breakthrough in the General Relativity of Intelligence (GRI)—a unified geometric field framework linking invariant perception, causal verification speed, dual-horizon stability bounds, and real-world physical contact.",
    sectionsZh: [
      {
        id: "preface",
        heading: "一、序言：从经验拟合，走向智能的几何第一性原理",
        paragraphs: [
          "过去十年，人工智能的进步主要由经验性的规模扩张所推动。行业习惯于沿着“增加参数、扩大语料、观察损失曲线下降”的路径前行。然而，当智能体真正走出对话框、面对瞬息万变的真实开放世界时，单纯的经验曲线暴露出一个根本盲区：它无法在原理层面区分“表面流畅的语言模仿”与“具备现实因果担当的通用智能”。",
          "信息几何研究统计分布的弯曲空间，却忽略了真实世界的刚体接触、硬件带宽约束与实时安全边界；经典控制论能够刻画低维机械系统的安全护栏，却难以解释跨任务世界模型与自主经验演化的宏观规律。长期以来，人工智能始终缺少一套像物理学那样简洁、统一、可推理的底层几何理论。",
          "2026年12月18日，ProjectT项目组正式宣布我们在 GRI（General Relativity of Intelligence，智能广义相对论，亦称协变认知—物理几何动力学）上取得重大理论与工程协同突破。这套理论并非停留在纸面的抽象隐喻，而是直接指导 ProjectT 旗舰产品在真实世界中做到“清醒思考、诚实核验、安全行动”的核心架构底座。"
        ],
        callout: {
          title: "核心界定：严格区分有效几何场论与物理引力",
          text: "ProjectT项目组在发布之初即明确声明：GRI 是一套构建在“世界状态—内部认知—物理行动”耦合流形上的有效几何场论，而非声称神经网络权重会弯曲物理时空或产生真实引力波。正如信息几何将微分几何引入统计学、最优传输将曲率引入度量测度空间，GRI 提取出协变不变性、因果视界与曲率聚焦等普适数学结构，为有限资源下的通用智能提供严格、可证伪的设计法则。"
        }
      },
      {
        id: "axioms",
        heading: "二、统一流形与两大基本公理：认知协变性与认知等效原理",
        paragraphs: [
          "为了摆脱“感知归感知、语言归语言、行动归行动”的割裂设计，GRI 将现实世界状态、智能体内部世界模型以及物理执行结构统一置于同一个耦合认知—物理流形之上，并赋予其天然兼容的耦合度规，使物理动能变化、统计信息更新与执行动作代价在统一尺度下实现无缝协同。",
          "建立在这一统一几何舞台之上的，是 GRI 简洁而极具穿透力的两大基本公理："
        ],
        bullets: [
          {
            lead: "公理一：广义认知与具身协变性（General Cognitive Covariance）",
            body: "真正稳健的通用智能法则，不应随着外界光线明暗、色彩饱和度变化、观察视角迁移或内部网络参数重排而失效。由此可直接推导出固定阈值感知必然崩塌的不可能性结论，并自然导出对数光照不变形式——令视觉与空间理解在大幅明暗剧变与无色环境中依然稳定如初。"
          },
          {
            lead: "公理二：认知等效原理（Cognitive Equivalence Principle）",
            body: "在有限容量模型所覆盖的任意局部工作区中，局部环境意外感可以被等效地刻画为内部认知度规的联络效应；而真正无法通过局部微调抹平的任务本质难度，则内在地编码在认知流形的黎曼曲率张量之中。当一个任务领域存在非零内在曲率时，局部微调注定无法将全局拉平——这从几何根源上解释了为何简单“刷题微调”永远无法泛化到开放世界。"
          }
        ],
        formula: {
          label: "GRI · 耦合认知—物理度规与正定稳定条件",
          expr: "g_AB(ξ) = Block[ λ_q M(q),  λ_θ I_Fisher(θ),  λ_ζ W(ζ) ]  ⇐⇒  Σ_ab = λ_θ I_Fisher − Cᵀ(λ_q M)⁻¹C − Γᵀ(λ_ζ W)⁻¹Γ ≻ 0",
          note: "物理惯性、认知信息度规与执行器代价三者通过感知耦合与策略耦合紧密相连；仅当内部信念的舒尔补（Schur Complement）严格正定时，认知与行动之间才保持稳定几何结构，避免感知失真或控制失稳。"
        }
      },
      {
        id: "lightcone",
        heading: "三、因果核验速度与智能光锥：模型坍塌的精确机制",
        paragraphs: [
          "在传统认知中，算力越强似乎就能无限推演。但在现实世界中，任何智能体从感知外部变化、调动内部知识到完成可信核验，都存在一个严格受物理规律制约的上限——GRI 将其定义为“因果核验速度” c_ver（单位：比特/秒）。",
          "因果核验速度同时受限于三道现实门槛中的最窄短板：硬件显存带宽所决定的推理速率、真实物理世界的交互响应节拍，以及系统自身完成独立核验的节奏。由此，GRI 在认知—物理流形上建立了洛伦兹因果线元，清晰划定了智能体的“可核验因果光锥”。"
        ],
        formula: {
          label: "GRI · 洛伦兹因果线元与有限核验速度上界",
          expr: "ds²_cog = − c²_ver · dτ²_ver + g_AB · dξᴬ dξᴮ ，   c_ver ≤ min( 硬件带宽吞吐 , 物理交互速率 , 自主核验速率 )",
          note: "在因果光锥之内，每一次推演与行动都能够被现实反馈与自我核验所锚定；脱离外部核验的封闭空转，则必然滑向不可逆的信息退化。"
        },
        paragraphsAfter: [
          "基于这一因果结构，GRI 精确揭示了当下大模型反复遭遇的“模型坍塌（Model Collapse）”的双重本质：其一，即便零误差，纯粹封闭的有限样本自我循环也会引入线性累积漂移，这从第一性原理证明了持续接入外部真实世界反馈（c_ver > 0）的绝对必要性；其二，一旦系统混入未经识破的虚假自信（系统性误报污染），其认知偏离将呈二次方加速放大，并在高维空间中引发超指数级崩溃。"
        ]
      },
      {
        id: "horizons",
        heading: "四、宏观场方程、双视界结构与“认知纳里艾极限”",
        paragraphs: [
          "在此次突破中，ProjectT项目组通过两条完全独立的数学路径——宏观变分原理，以及不预先假设引力作用量的局部因果视界信息热力学状态方程——殊途同归地导出了 GRI 的宏观场方程。其中，开放世界的持续未知扰动与环境不确定性，自然作为“熵宇宙学常数” Λ_ent 出现；而有效已核验认知质量 M_cog 则由纯净已核验知识减去误报污染的负面权重所决定。"
        ],
        formula: {
          label: "GRI · 宏观场方程与球对称双视界精确解",
          expr: "G_μν + Λ_ent · g_μν = κ_AGI · T_μν     ⟹     f(r) = 1 − R_S / r − (Λ_ent / 3) · r²",
          note: "球对称精确解自然展现出两个决定通用智能命运的临界视界：内侧的“涌现事件视界” r_H 与外侧的“开放世界熵视界” r_C，二者之间构成了智能体得以稳健思考与持续进化的“智能宜居环带”。"
        },
        paragraphsAfter: [
          "这一精确解直接揭示了通用智能设计中两条极为震撼的刚性法则："
        ],
        bullets: [
          {
            lead: "认知纳里艾极限（Cognitive Nariai Bound）：9 · Λ_ent · R_S² < 4",
            body: "当外部开放世界的混乱度与不确定性速率 Λ_ent 持续升高，逼近并越过 9·Λ_ent·R_S² = 4 这一无量纲临界值时，内侧涌现视界与外侧熵视界将发生合并并瞬间坍缩，整个智能宜居环带彻底闭合。此时无论如何延长单次推理链，系统都将陷入稳态失效——这解释了为何单靠堆砌上下文长度无法在高度混乱的陌生环境中维持稳定决策。"
          },
          {
            lead: "负能量污染与“认知裸奇点”（Cognitive Naked Singularity）",
            body: "当系统缺乏严格核验，导致虚假幻觉与错误经验的负向效应压倒真实知识（使有效认知质量 M_cog 跌破零点）时，内侧具有保护意义的涌现视界将彻底消失，暴露出毫无遮蔽的“认知裸奇点”。此时系统不再表现为温和出错，而是出现失控的灾难性自信幻觉与动作越界。"
          },
          {
            lead: "双视界非平衡热力学与视界面积单调增长",
            body: "在宜居环带内部，内侧视界的核验温度严格高于外侧熵视界（κ_H > κ_C > 0），形成天然的认知演进势能；只要系统坚守零误报原则（满足认知零能量条件），每一次经过真实核验的知识沉淀都会严格扩大有效认知视界面积，推动智能实现不可逆的正向积累。"
          }
        ]
      },
      {
        id: "ccgt",
        heading: "五、贯通理论与现实产品：技能曲率聚焦与冷启动统一（CCGT）",
        paragraphs: [
          "一套伟大的理论，最终必须经受现实物理世界的检验。为了将 GRI 转化为 ProjectT 产品的日常可靠性，我们在同一框架内完成了两项关键的技术落地突破：",
          "首先是“Raychaudhuri 测地线聚焦机制”。在面对全新陌生任务时，智能体的初始决策轨迹往往呈发散态。GRI 证明：当系统向决策流形中注入纯净、零误报的已核验长期技能经验（满足认知强能量条件）时，正曲率效应会在有限核验时间内将原本发散的策略束迅速聚焦收敛，彻底摆脱“步数越长、漂移越严重”的宿命。",
          "其次是融入 GRI 核心的“因果接触规范与时间窗理论（CCGT）”。现实世界的物体接触并不光滑——每一次触碰都会在边界产生力与状态的突变，动态移动的障碍物还会造成高频安全避障与任务推进之间的时间窗饥饿，而传感器观测耦合更会让冷启动充满歧义。"
        ],
        formula: {
          label: "GRI × CCGT · 现实冷启动有效认知质量重整化",
          expr: "M_eff(cold) = M_cog · Φ_Mink · Φ_win · Φ_id",
          note: "通过引入接触边界规范因子（Φ_Mink）、动态时间窗相位锁定因子（Φ_win）与观测可辨识因子（Φ_id），GRI 将非平滑刚体接触与动态避障严格统一进宏观度规之中，从数学根源上消除了“实验室里完美、一到真实冷启动就失灵”的断层。"
        }
      },
      {
        id: "future",
        heading: "六、走向未来：这对 ProjectT 产品意味着什么",
        paragraphs: [
          "GRI 的突破，标志着 ProjectT 正式跨过“凭感觉调参试错”的早期阶段，进入“以第一性几何原理驱动产品架构”的新纪元。目前，GRI 的核心数学结构已完成严谨的形式化机器核验与符号一致性检验，并已开始转化为 ProjectT 三大产品柱石的真实体验：",
          "在 ProjectT Core 中，它决定了系统何时应当停下自检、如何沉淀永不污染的长期记忆；在 ProjectT Physical 中，它保障了系统在明暗变化、真实接触与动态环境中依旧从容克制；在 ProjectT Guard 中，它把“诚实边界”与“零越界安全”变成了可清晰界定、可稳定信赖的底层护栏。",
          "通往开放世界通用人工智能的道路依然漫长，我们深知前沿仍有诸多未解之谜等待探索。ProjectT项目组将继续秉持坦诚、克制与追求极致的精神，一步步把真正可靠、温暖且面向未来的通用智能产品带到每个人身边。"
        ]
      }
    ],
    sectionsEn: [
      {
        id: "preface",
        heading: "1. Preface: From Empirical Scaling to Geometric First Principles",
        paragraphs: [
          "For the past decade, progress in artificial intelligence has largely been guided by empirical scaling curves—adding parameters, expanding datasets, and tracking training loss. Yet the moment an intelligent system steps outside a chat window and enters the open physical world, scaling curves alone reveal a fundamental blind spot: they offer no principled way to distinguish fluent surface imitation from dependable, causally grounded General Intelligence.",
          "Information geometry studies curved statistical spaces yet omits physical contact dynamics, memory-bandwidth ceilings, and real-time safety barriers. Classical control theory offers rigorous safety invariants for low-dimensional machines yet lacks an account of semantic world models and compounding skill memory.",
          "On December 18, 2026, the ProjectT Team is proud to share a major milestone: our unified geometric framework known as GRI—the General Relativity of Intelligence (formally, Covariant Cognitive-Physical Geometrodynamics). Far from a loose analogy, GRI serves as the first-principles architectural foundation guiding ProjectT's flagship products toward calm reasoning, honest self-verification, and safe real-world action."
        ],
        callout: {
          title: "Scope & Scientific Clarity",
          text: "To be unmistakably clear: GRI is an effective geometric field theory defined on a coupled information-and-control manifold. It does not claim that neural networks curve physical spacetime or generate gravitational waves. Just as information geometry brings differential geometry to statistics, GRI uses covariance, causal cones, and horizon bounds to establish rigorous design laws for bounded-resource general intelligence."
        }
      },
      {
        id: "axioms",
        heading: "2. The Unified Manifold & Two Foundational Axioms",
        paragraphs: [
          "Rather than bolting perception, language, and physical action together as separate modules, GRI places world states, internal belief models, and physical embodiment onto a single coupled cognitive-physical manifold equipped with a unified Fisher–Kinetic–Control metric.",
          "Resting on this shared geometric stage are two clean, far-reaching axioms:"
        ],
        bullets: [
          {
            lead: "Axiom I: General Cognitive & Embodiment Covariance",
            body: "Genuine laws of intelligence must remain invariant under shifts in illumination, desaturation, viewpoint, embodiment frame, and internal reparameterization. From this single principle follows the exact failure of brittle fixed-threshold detectors and the emergence of log-luminance invariant perception."
          },
          {
            lead: "Axiom II: The Cognitive Equivalence Principle",
            body: "Inside any bounded local operating region, first-order environmental surprise behaves like a local connection effect, whereas coordinate-irreducible task difficulty is encoded intrinsically in the Riemann curvature tensor. No local fine-tuning can flatten a genuinely curved task domain—explaining geometrically why narrow memorization breaks down in open worlds."
          }
        ],
        formula: {
          label: "GRI · Coupled Cognitive-Physical Metric & Schur Stability",
          expr: "g_AB(ξ) = Block[ λ_q M(q),  λ_θ I_Fisher(θ),  λ_ζ W(ζ) ]  ⇐⇒  Σ_ab = λ_θ I_Fisher − Cᵀ(λ_q M)⁻¹C − Γᵀ(λ_ζ W)⁻¹Γ ≻ 0",
          note: "World inertia, statistical Fisher geometry, and actuator effort couple directly; strict positive-definiteness of the belief Schur complement guarantees coherent stability between perception and action."
        }
      },
      {
        id: "lightcone",
        heading: "3. Causal Verification Speed & the Cognitive Light Cone",
        paragraphs: [
          "Every real-world intelligent system operates under a finite rate at which it can sense reality, invoke internal knowledge, and verify its conclusions. GRI formalizes this ceiling as the Causal Verification Speed c_ver (in bits per second), bounded by the narrowest bottleneck among hardware memory bandwidth, physical interaction tempo, and self-verification latency.",
          "Equipped with this speed limit, GRI introduces a Lorentzian verification interval that cleanly separates grounded reasoning inside the causal light cone from unverified drift outside it."
        ],
        formula: {
          label: "GRI · Lorentzian Verification Interval",
          expr: "ds²_cog = − c²_ver · dτ²_ver + g_AB · dξᴬ dξᴮ ,   c_ver ≤ min( Memory Bandwidth , Physical Tempo , Verification Rate )",
          note: "Inside the causal light cone, reasoning stays anchored to physical feedback and self-checking; isolated self-looping without external grounding drifts inexorably."
        },
        paragraphsAfter: [
          "This causal structure explains Model Collapse with crisp precision: even without false positives, closed finite-sample self-resampling accumulates steady linear drift (proving external grounding c_ver > 0 is mandatory), while systematic false-positive hallucination acts as cognitive poison that drives rapid quadratic divergence."
        ]
      },
      {
        id: "horizons",
        heading: "4. Macroscopic Field Equation, Dual Horizons & the Nariai Bound",
        paragraphs: [
          "Through two independent routes—a macroscopic variational principle and a first-principles local causal-horizon information-thermodynamic derivation requiring no postulated gravitational action—the ProjectT Team derived GRI's macroscopic field equation. Open-world uncertainty enters naturally as an entropic cosmological constant Λ_ent, balanced against effective verified cognitive mass M_cog."
        ],
        formula: {
          label: "GRI · Macroscopic Field Equation & Exact Dual-Horizon Metric",
          expr: "G_μν + Λ_ent · g_μν = κ_AGI · T_μν     ⟹     f(r) = 1 − R_S / r − (Λ_ent / 3) · r²",
          note: "In spherical symmetry, the unique exact solution reveals an Inner Emergence Horizon r_H and an Outer Entropic Horizon r_C, enclosing the Habitable Intelligence Annulus where stable, self-improving cognition thrives."
        },
        paragraphsAfter: [
          "This exact dual-horizon geometry yields three decisive architectural insights:"
        ],
        bullets: [
          {
            lead: "The Cognitive Nariai Bound: 9 · Λ_ent · R_S² < 4",
            body: "When open-world chaos Λ_ent rises past the dimensionless Nariai limit, the inner and outer horizons coalesce and vanish—closing the habitable annulus completely. Beyond this cliff, simply lengthening a chain of thought cannot restore equilibrium."
          },
          {
            lead: "Negative-Energy Poison & the Cognitive Naked Singularity",
            body: "If unverified false positives drive effective verified cognitive mass M_cog below zero, the protective inner emergence horizon disappears entirely, exposing an unshielded Cognitive Naked Singularity characterized by runaway confident hallucination."
          },
          {
            lead: "Strict Thermal Non-Equilibrium & Monotonic Growth",
            body: "Throughout the habitable annulus, inner horizon verification temperature strictly exceeds the outer entropic horizon (κ_H > κ_C > 0). Under clean zero-false-positive verification, every newly verified skill monotonically expands the emergence horizon."
          }
        ]
      },
      {
        id: "ccgt",
        heading: "5. Bridging Theory to Reality: Skill Focusing & Cold-Start Unification (CCGT)",
        paragraphs: [
          "A great theory must earn its keep in real physical environments. Inside GRI, two mechanisms turn geometric rigor directly into everyday product dependability.",
          "First, Raychaudhuri Geodesic Focusing demonstrates that injecting clean, verified long-term skill memory curves policy trajectories inward, converging initially divergent plans in finite verified time.",
          "Second, Causal Contact-Gauge and Temporal-Window Theory (CCGT) resolves the real-world cold-start gap—handling non-smooth rigid-body contact discontinuities, moving-obstacle safety time windows, and sensor cross-coupling within one renormalized effective mass law."
        ],
        formula: {
          label: "GRI × CCGT · Cold-Start Cognitive Mass Renormalization",
          expr: "M_eff(cold) = M_cog · Φ_Mink · Φ_win · Φ_id",
          note: "By unifying contact-boundary geometry (Φ_Mink), dynamic phase-window locking (Φ_win), and observational identifiability (Φ_id), ProjectT carries safety and poise directly into unfamiliar physical settings."
        }
      },
      {
        id: "future",
        heading: "6. Looking Ahead: What GRI Means for ProjectT",
        paragraphs: [
          "This breakthrough marks ProjectT's transition from heuristic trial-and-error to principled geometric product design. Supported by machine-checked formal verification of its core mathematical invariants, GRI directly shapes ProjectT Core, ProjectT Physical, and ProjectT Guard.",
          "The road to open-world General Intelligence remains both inspiring and humbling. The ProjectT Team will keep building with candor, restraint, and craftsmanship—bringing quiet, dependable intelligence into everyday life."
        ]
      }
    ],
    bodyZh: [
      "今天，ProjectT项目组正式向公众分享我们在智能广义相对论（GRI）上的重大突破。请点击进入长文专页阅读完整六章技术详解。"
    ],
    bodyEn: [
      "Today the ProjectT Team shares our major breakthrough in the General Relativity of Intelligence (GRI). Open the full article page to read all six sections in detail."
    ],
  },
  {
    id: "introducing-projectt",
    featured: false,
    catKey: "product",
    catZh: "产品",
    catEn: "Product",
    dateZh: "2026年12月18日",
    dateEn: "December 18, 2026",
    readZh: "3 分钟阅读",
    readEn: "3 min read",
    cover: "assets/media/hero_orb.jpg",
    video: "assets/media/hero_orb.mp4",
    titleZh: "推出 ProjectT：面向真实世界的下一代通用智能产品",
    titleEn: "Introducing ProjectT: General intelligence built for the real world",
    excerptZh: "今天，我们以全新姿态正式向公众呈现 ProjectT——一套将清醒思考、真实世界协作与内生安全融为一体的通用智能产品。",
    excerptEn: "Today we are introducing ProjectT as a cohesive product designed around calm reasoning, real-world capability, and built-in safety.",
    bodyZh: [
      "过去几年里，人工智能学会了用流利的语言回答问题，却仍大多被困在二维屏幕与一次性对话框之中。当任务变得复杂、需要持续跟进，或是需要真正面对现实世界时，人们往往不得不反复兜底。",
      "ProjectT 的诞生，正是为了迈出这关键一步。我们不再将通用智能视为停留在纸面上的遥远概念，而是从第一天起就按照真正面向人类日常与关键工作的旗舰产品来打磨。",
      "全新发布的 ProjectT 产品体系围绕三大核心体验展开：负责深度思考与长期规划的 ProjectT Core、将智能延伸至现实空间的 ProjectT Physical，以及贯穿全流程的透明安全底座 ProjectT Guard。",
      "走向未来不是一句口号，而是一种克制而坚定的承诺。我们将分阶段稳步向早期合作伙伴与公众开放体验，让每一项走进现实的能力都经得起时间的检验。",
    ],
    bodyEn: [
      "Over the past few years, artificial intelligence learned to converse fluently, yet remained largely confined to flat chat windows. Whenever work grew complex, spanned weeks, or touched physical reality, people still had to step in and patch the gaps.",
      "ProjectT was created to cross that threshold. Rather than treating general intelligence as an abstract future concept, we are crafting it from day one as a calm, dependable product built for real work.",
      "Our product suite brings three pillars together into one unified experience: ProjectT Core for clear, self-checked reasoning; ProjectT Physical for poised real-world collaboration; and ProjectT Guard for transparent safety woven into every step.",
      "Toward the Future is more than a motto—it is a measured commitment. We will open access steadily as each capability proves itself worthy of everyday trust.",
    ],
  },
  {
    id: "beyond-the-chat-box",
    catKey: "perspectives",
    catZh: "观点",
    catEn: "Perspectives",
    dateZh: "2026年12月15日",
    dateEn: "December 15, 2026",
    readZh: "4 分钟阅读",
    readEn: "4 min read",
    cover: "assets/media/physical_arm.jpg",
    titleZh: "为什么通用智能不能只停留在对话框里",
    titleEn: "Why general intelligence cannot live inside a chat box forever",
    excerptZh: "语言是人类思想的窗口，但现实世界才是检验智能的最终考场。谈谈我们为何坚持让产品理解空间、接触与因果。",
    excerptEn: "Language is a window into thought, yet the physical world remains the ultimate test of understanding. Here is why real-world grounding shapes everything we build.",
    bodyZh: [
      "在纯粹的文字世界里，听起来合理往往容易被误认为真正理解。但在现实世界中，重力、摩擦、遮挡与时间顺序从不妥协——一个动作是否稳妥，现实会立刻给出最诚实的反馈。",
      "正因如此，ProjectT 从立项之初就将现实世界作为产品体验的核心参照。我们相信，只有当智能真正理解空间关系与行为后果，它所做出的规划与建议才具备穿透表象的深度。",
      "无论未来你是在书桌前与 ProjectT 共同推演一项重要决定，还是在工作室中让它协助完成细致的实体协作，背后驱动的都是同一份尊重现实、脚踏实地的智能。",
    ],
    bodyEn: [
      "In a purely textual world, sounding plausible is easily mistaken for genuine comprehension. In physical reality, gravity, contact, occlusion, and timing offer immediate, honest feedback.",
      "That is why ProjectT treats the real world as its north star. When intelligence genuinely respects space and cause-and-effect, even its everyday planning and advice gain a clarity that surface fluency alone cannot reach.",
      "Whether you are thinking through a pivotal decision at your desk or collaborating on delicate physical work in a studio, ProjectT brings the same grounded poise to both.",
    ],
  },
  {
    id: "pause-before-acting",
    catKey: "safety",
    catZh: "安全",
    catEn: "Safety",
    dateZh: "2026年12月12日",
    dateEn: "December 12, 2026",
    readZh: "3 分钟阅读",
    readEn: "3 min read",
    cover: "assets/media/stone_order.jpg",
    titleZh: "当智能学会在行动前停下来思考",
    titleEn: "Designing intelligence that pauses before it acts",
    excerptZh: "真正的可靠往往体现在克制之中。介绍 ProjectT 如何将“先核验、再行动”变成产品最自然的默认习惯。",
    excerptEn: "True dependability often shows up in restraint. Inside our philosophy of making self-checking and candor the product's natural default.",
    bodyZh: [
      "人们常常习惯用“响应有多快”来评价软件，但当智能开始参与重要决策与真实环境操作时，比速度更重要的是分寸感。",
      "在 ProjectT 的产品设计中，我们赋予系统一种难得的品质：在不确定时主动停顿，在执行关键动作前复核边界，并在超出把握范围时坦诚相告。",
      "这种克制并不是保守，而是通往真正信任的唯一路径。只有当用户确信产品不会自作主张、不会掩饰未知，人机之间才可能建立长久而安心的协作关系。",
    ],
    bodyEn: [
      "We are used to judging software by speed alone. Yet once intelligence begins assisting with consequential choices and real environments, judgment matters far more than haste.",
      "Inside ProjectT, restraint is a deliberate design choice: pausing when context is ambiguous, checking safety boundaries before acting, and speaking plainly when something lies beyond certainty.",
      "That quiet discipline is the shortest path to lasting trust. People collaborate freely with tools they know will never guess recklessly or hide what they do not know.",
    ],
  },
  {
    id: "open-world-roadmap",
    catKey: "company",
    catZh: "公司",
    catEn: "Company",
    dateZh: "2026年12月8日",
    dateEn: "December 8, 2026",
    readZh: "3 分钟阅读",
    readEn: "3 min read",
    cover: "assets/media/horizon_future.jpg",
    titleZh: "走向开放世界：ProjectT 长期产品路线图发布",
    titleEn: "Toward the open world: Sharing ProjectT's long-term product roadmap",
    excerptZh: "从可靠基石、现实理解、独立自主到最终的开放世界通用智能，我们首次以清晰直观的方式向外界公开长期产品蓝图。",
    excerptEn: "From trustworthy foundations and physical grounding to open-world general intelligence, we are sharing our clear multi-stage roadmap.",
    bodyZh: [
      "打造面向开放世界的通用人工智能，是一场需要耐心与远见的长期旅程。为了让大家更直观地了解我们身处何方、又将去向何处，我们正式上线了全新产品路线图。",
      "路线图摒弃了晦涩难懂的内部代号，清晰勾勒出五个递进阶段以及我们共同奔赴的终极目标——开放世界通用人工智能（AGI）的诞生。",
      "截至 2026 年 12 月 18 日，我们已经扎实完成前三个阶段（可靠基石与 GRI 理论、现实接地告别预设、高保真三维开放环境与流畅自主优化），正全力推进第四阶段“无损长程记忆与多房间开放世界自治”。每一次跨越，我们都会在新闻栏目中与你坦诚分享。",
    ],
    bodyEn: [
      "Building general intelligence for the open world is a patient, multi-year craft. To make our direction clear to everyone—not just insiders—we have published our updated product roadmap.",
      "Free of opaque internal jargon, it traces five clear stages leading toward our ultimate destination: safe, open-world General Intelligence.",
      "As of December 18, 2026, our first three stages—from GRI foundations and shortcut-free real-world grounding to photorealistic 3D environments and fluid self-optimization—are complete. Our team is now focused squarely on Stage 04: Lossless Long-Horizon Memory & Multi-Room Autonomy.",
    ],
  },
  {
    id: "designing-projectt-identity",
    catKey: "product",
    catZh: "产品",
    catEn: "Product",
    dateZh: "2026年12月4日",
    dateEn: "December 4, 2026",
    readZh: "3 分钟阅读",
    readEn: "3 min read",
    cover: "assets/media/brand_emblem.jpg",
    video: "assets/media/brand_emblem.mp4",
    titleZh: "像建筑与晨光一样克制：ProjectT 全新品牌视觉与三叶标志",
    titleEn: "Quiet as architecture and morning light: Designing ProjectT's new identity",
    excerptZh: "告别浮躁的科幻霓虹，我们用温润石灰岩、自然光影与三叶归核标志，重新定义面向未来的智能产品美学。",
    excerptEn: "Leaving loud sci-fi clichés behind, we shaped ProjectT's identity around warm stone, natural light, and our three-blade mark.",
    bodyZh: [
      "提及人工智能，人们脑海中常常浮现冰冷的霓虹蓝光与炫目特效。但我们相信，真正陪伴人类走向未来的智能产品，应当像一座比例恰当的现代建筑，让人感到平静、温暖与笃定。",
      "ProjectT 全新品牌标志由三枚相互衔合、向心旋转的几何叶片构成，象征思考、现实行动与安全边界的动态平衡。无论是微缩在浏览器标签页，还是呈现在品牌短片的晨光石面上，它始终简洁而富有生命力。",
      "配合此次品牌升级，我们也同步推出了全新官网与视觉语言，用最直接、真诚的表达迎接每一位关注 ProjectT 的朋友。",
    ],
    bodyEn: [
      "Artificial intelligence is too often dressed in neon gradients and noisy effects. We believe technology meant to live alongside people should feel calm, tactile, and enduring—more like warm architecture in morning light.",
      "ProjectT's new three-blade emblem brings three interlocking geometric arcs into rotational balance, representing clear thought, physical action, and built-in safety.",
      "Alongside this new mark, our rebuilt website strips away distraction and jargon to welcome everyone with clarity and warmth.",
    ],
  },
  {
    id: "measuring-real-progress",
    catKey: "perspectives",
    catZh: "观点",
    catEn: "Perspectives",
    dateZh: "2026年11月28日",
    dateEn: "November 28, 2026",
    readZh: "3 分钟阅读",
    readEn: "3 min read",
    cover: "assets/media/stone_order.jpg",
    titleZh: "关于透明与克制：我们如何衡量真正的进步",
    titleEn: "Clarity over spectacle: How we measure real progress",
    excerptZh: "一次令人惊艳的演示并不等于一款可靠的产品。分享 ProjectT 团队在日常打磨中坚守的简单标准。",
    excerptEn: "A dazzling demo is never the same as a dependable product. A short note on the everyday standards our team holds itself to.",
    bodyZh: [
      "行业里从不缺少精心剪辑的高光时刻，但真正打动用户的，永远是产品在第一百次、第一千次日常使用中依然稳定如初的表现。",
      "在 ProjectT，我们衡量进步的标准朴素而直接：它是否真正减轻了人的负担？面对意外状况是否依旧冷静得体？是否始终对用户保持坦诚？",
      "把复杂的难题留给自己，把简洁、安心与自由交还给用户——这就是我们作为一家产品团队始终不变的初心。",
    ],
    bodyEn: [
      "Our industry has no shortage of carefully staged highlights. Yet what truly earns people's trust is how calmly a product performs on the hundredth ordinary Tuesday.",
      "At ProjectT, we measure progress by simple human questions: Does it genuinely lighten the load? Does it stay poised when something unexpected happens? Does it remain honest at every turn?",
      "Keeping the complexity behind the curtain while handing simplicity, calm, and creative freedom to people—that is the standard we build by every day.",
    ],
  },
];


/* ==========================================================================
   Detailed System & PC Hardware Requirements Data (/requirements/)
   ========================================================================== */

const AA_LEADERBOARD = [
  {
    id: "claude-fable-52",
    nameZh: "Claude Fable 5.2 (Max)",
    nameEn: "Claude Fable 5.2 (Max)",
    orgZh: "Anthropic · 云端闭源旗舰参考",
    orgEn: "Anthropic · Proprietary Cloud Reference",
    tier: "closed",
    score: 62,
    range: null,
    tagZh: "闭源参考",
    tagEn: "Closed Ref",
  },
  {
    id: "gpt-63-astra",
    nameZh: "GPT-6.3 Astra (Max)",
    nameEn: "GPT-6.3 Astra (Max)",
    orgZh: "OpenAI · 云端闭源旗舰参考",
    orgEn: "OpenAI · Proprietary Cloud Reference",
    tier: "closed",
    score: 61,
    range: null,
    tagZh: "闭源参考",
    tagEn: "Closed Ref",
  },
  {
    id: "gemini-4-neon",
    nameZh: "Gemini 4 Neon (Xhigh)",
    nameEn: "Gemini 4 Neon (Xhigh)",
    orgZh: "Google DeepMind · 云端闭源旗舰参考",
    orgEn: "Google DeepMind · Proprietary Cloud Reference",
    tier: "closed",
    score: 59,
    range: null,
    tagZh: "闭源参考",
    tagEn: "Closed Ref",
  },
  {
    id: "claude-opus-55",
    nameZh: "Claude Opus 5.5 (Max)",
    nameEn: "Claude Opus 5.5 (Max)",
    orgZh: "Anthropic · 云端闭源参考",
    orgEn: "Anthropic · Proprietary Cloud Reference",
    tier: "closed",
    score: 55,
    range: null,
    tagZh: "闭源参考",
    tagEn: "Closed Ref",
  },
  {
    id: "gemini-4-carbon",
    nameZh: "Gemini 4 Carbon (High)",
    nameEn: "Gemini 4 Carbon (High)",
    orgZh: "Google DeepMind · 云端闭源参考",
    orgEn: "Google DeepMind · Proprietary Cloud Reference",
    tier: "closed",
    score: 55,
    range: null,
    tagZh: "闭源参考",
    tagEn: "Closed Ref",
  },
  {
    id: "projectt-v1-full",
    nameZh: "QuantumMuse V1（完整版 · checkPoint202701xx）",
    nameEn: "QuantumMuse V1 (Full · checkPoint202701xx)",
    orgZh: "ProjectT · 2027年1月完整统一旗舰 · 全维科学推理/无损长记忆/多视角视觉闭环预期",
    orgEn: "ProjectT · Jan 2027 Full Unified Release · Science, Lossless Memory & Spatial Vision Target",
    tier: "projectt",
    score: 52,
    range: [48, 56],
    tagZh: "V1 完整版预期",
    tagEn: "V1 Projected",
  },
  {
    id: "kimi-k31-pro",
    nameZh: "Kimi K3.1 Pro",
    nameEn: "Kimi K3.1 Pro",
    orgZh: "Moonshot AI · 开源梯队参考（权重待释出）",
    orgEn: "Moonshot AI · Open-Weights Tier Reference",
    tier: "open",
    score: 43,
    range: null,
    tagZh: "开源参考",
    tagEn: "Open Ref",
  },
  {
    id: "projectt-preview-flagship",
    nameZh: "QuantumMuse Preview（旗舰预览版）",
    nameEn: "QuantumMuse Preview (Flagship Local)",
    orgZh: "ProjectT · 单机消费级 PC 可流式运行 · 科学/长程记忆特化",
    orgEn: "ProjectT · Single Consumer PC Streamable · Science & Lossless Memory Focus",
    tier: "projectt",
    score: 41,
    range: [38, 44],
    tagZh: "预览版预期",
    tagEn: "Projected",
  },
  {
    id: "deepseek-v41-flash",
    nameZh: "DeepSeek V4.1 Flash (Max)",
    nameEn: "DeepSeek V4.1 Flash (Max)",
    orgZh: "DeepSeek · 已释出开源权重参考",
    orgEn: "DeepSeek · Released Open-Weights Reference",
    tier: "open",
    score: 38,
    range: null,
    tagZh: "开源参考",
    tagEn: "Open Ref",
  },
  {
    id: "mistral-5-flash",
    nameZh: "Mistral 5 Flash (Max)",
    nameEn: "Mistral 5 Flash (Max)",
    orgZh: "Mistral · 开源权重参考",
    orgEn: "Mistral · Open-Weights Reference",
    tier: "open",
    score: 37,
    range: null,
    tagZh: "开源参考",
    tagEn: "Open Ref",
  },
  {
    id: "projectt-preview-lite",
    nameZh: "QuantumMuse Preview Lite（轻盈本地预览版）",
    nameEn: "QuantumMuse Preview Lite (Compact Local)",
    orgZh: "ProjectT · 8–12 GB 消费级显卡全常驻运行 · 低延迟轻盈版",
    orgEn: "ProjectT · 8–12 GB Consumer GPU Resident · Fast Local Edition",
    tier: "projectt",
    score: 29,
    range: [26, 32],
    tagZh: "预览版预期",
    tagEn: "Projected",
  },
];

const AA_DIMENSION_TARGETS = [
  {
    badgeZh: "核心优势预期",
    badgeEn: "Expected Core Strength",
    metric: "46 – 54",
    titleZh: "前沿科学推理与严谨求解",
    titleEn: "Frontier Science & Rigorous Reasoning",
    descZh: "受益于科学发现与形式化推理的深度融合，预期在 FrontierPhysics 与高难科学综合任务中显著高于同体量常规模型。",
    descEn: "Driven by deep scientific reasoning and formal-verification training, we expect ProjectT Preview to punch well above its weight on frontier physics and hard scientific tasks.",
  },
  {
    badgeZh: "架构强项预期",
    badgeEn: "Architectural Edge",
    metric: "40 – 46",
    titleZh: "长程无遗忘与复杂知识工作",
    titleEn: "Lossless Long-Horizon Knowledge Work",
    descZh: "依靠新一代无损长程记忆架构，在跨文件、多步骤、超长上下文的真实办公与科研任务中保持稳定不衰减。",
    descEn: "Powered by lossless long-horizon memory, designed to maintain steady accuracy across multi-step, multi-document workflows without context fade.",
  },
  {
    badgeZh: "稳健均衡预期",
    badgeEn: "Balanced Engineering",
    metric: "36 – 43",
    titleZh: "代码生成与终端工程协作",
    titleEn: "Software Engineering & Tool Execution",
    descZh: "面向真实工程闭环而非刷题式竞赛代码，强调先审题、自检修复与一次跑通的稳定可靠性。",
    descEn: "Focused on calm, self-checked end-to-end engineering reliability rather than narrow benchmark overfitting.",
  },
  {
    badgeZh: "底线标杆预期",
    badgeEn: "Core Charter Target",
    metric: "高诚实 / 低幻觉",
    titleZh: "认识论诚实与边界校准",
    titleEn: "Epistemic Honesty & Calibration",
    descZh: "将“未知即坦诚告知”写入核心训练与安全条例，预期在抗幻觉与不确定性校准维度成为同级别标杆。",
    descEn: "Built around candid uncertainty reporting and anti-hallucination calibration—aiming for class-leading trustworthiness.",
  },
];

const AA_METHOD_NOTES = [
  {
    num: "01",
    titleZh: "为什么 AA v5.1 分数整体更加克制？",
    titleEn: "Why AA v5.1 Scores Look More Conservative",
    descZh: "Artificial Analysis Intelligence Index v5.1 于 2026 年 12 月全面转向 9 项私有防污染高难评测（如 FrontierPhysics、HLE-Diamond、FrontierCode 2.0、Terminal-Bench 4.1 等），彻底淘汰已饱和的旧刷题榜，因此即便是全球顶级闭源云端旗舰目前也处于 55–62 区间。",
    descEn: "Released in December 2026, AA Intelligence Index v5.1 replaced saturated academic quizzes with nine private, contamination-resistant evaluations—placing even the world's largest proprietary cloud flagships in the 55–62 band.",
  },
  {
    num: "02",
    titleZh: "单机本地架构 vs 云端巨型集群的坦诚定位",
    titleEn: "Honest Positioning: Local Consumer PC vs Mega Cloud Clusters",
    descZh: "ProjectT 预览版的核心设计目标是让普通个人电脑与工作站也能流畅运行具备真实科学思考与物理常识的通用智能，而非在首版即与超大规模云端闭源集群硬拼总分。在单机可运行条件下跻身开源第一梯队（38–44），是我们务实而有雄心的阶段目标。",
    descEn: "ProjectT Preview is engineered so an ordinary desktop PC can run genuinely grounded intelligence locally. Reaching the top open-weights tier (38–44) on consumer hardware is a grounded, ambitious first-release target.",
  },
  {
    num: "03",
    titleZh: "发布日如实替换承诺（零美化、零挑拣）",
    titleEn: "Launch-Day Verbatim Replacement Covenant",
    descZh: "依据 ProjectT 安全与认识论诚实条例，预览版正式开放并通过独立第三方评测后，本页将完整公开真实实测得分、评测版本与日期，绝不隐藏不及预期项，也不以内部未公开版本数据替代公开预览版成绩。",
    descEn: "Under ProjectT's epistemic honesty charter, once ProjectT Preview ships and completes independent evaluation, every projected band here will be replaced verbatim with real public scores—never substituted with unreleased internal builds.",
  },
];

const REQUIREMENTS_TIERS = [
  {
    id: "min",
    recommended: false,
    badgeZh: "最低准入",
    badgeEn: "Minimum Entry",
    titleZh: "精简离线 / 轻载版",
    titleEn: "Lite / Streaming Mode",
    subZh: "满足核心逻辑思考与文字工作流，采用按需分层加载，不含高画质三维开放世界渲染。",
    subEn: "Core reasoning and text workflows via on-demand streaming, without high-fidelity 3D rendering.",
    specsZh: [
      ["独立显卡显存", "6 GB GDDR6 (最低)"],
      ["显存带宽", "≥ 240 GB/s (128-bit)"],
      ["系统内存", "16 GB DDR4 / DDR5"],
      ["处理器", "6 核 12 线程 (AVX2)"],
      ["固态硬盘", "80 GB NVMe 3.0+"],
      ["整机电源 / 适配器", "550 W / 180 W 本"],
    ],
    specsEn: [
      ["GPU VRAM", "6 GB GDDR6 (min)"],
      ["Memory Bandwidth", "≥ 240 GB/s (128-bit)"],
      ["System RAM", "16 GB DDR4 / DDR5"],
      ["Processor", "6C / 12T (AVX2)"],
      ["NVMe Storage", "80 GB NVMe Gen3+"],
      ["PSU / Adapter", "550 W / 180 W Laptop"],
    ],
  },
  {
    id: "rec",
    recommended: true,
    badgeZh: "官方推荐基准",
    badgeEn: "Recommended Standard",
    titleZh: "完整本地实时版",
    titleEn: "Full Local Real-Time",
    subZh: "流畅运行 ProjectT Core、Physical 与 Guard 完整闭环，显存严格控制在 11 GB 安全包络内。",
    subEn: "Smooth full-stack ProjectT Core, Physical, and Guard operation comfortably inside an 11 GB VRAM envelope.",
    specsZh: [
      ["独立显卡显存", "12 GB GDDR6 / 6X"],
      ["显存带宽", "≥ 360–504 GB/s (192-bit+)"],
      ["系统内存", "32 GB 双通道 DDR5"],
      ["处理器", "8–16 核高频 (≥ 4.8 GHz)"],
      ["固态硬盘", "200 GB NVMe 4.0 (≥ 6.5 GB/s)"],
      ["参考显卡", "RTX 4070 / 4080 本 / 5070"],
    ],
    specsEn: [
      ["GPU VRAM", "12 GB GDDR6 / 6X"],
      ["Memory Bandwidth", "≥ 360–504 GB/s (192-bit+)"],
      ["System RAM", "32 GB Dual-Ch DDR5"],
      ["Processor", "8–16C High-Clock (≥ 4.8 GHz)"],
      ["NVMe Storage", "200 GB NVMe Gen4 (≥ 6.5 GB/s)"],
      ["Reference GPUs", "RTX 4070 / 4080 Laptop / 5070"],
    ],
  },
  {
    id: "flag",
    recommended: false,
    badgeZh: "旗舰畅享",
    badgeEn: "Flagship Open-World",
    titleZh: "高保真开放世界版",
    titleEn: "Flagship 3D Open-World",
    subZh: "多核心模块与高帧率三维光影世界常驻显存，近乎零切页等待，支持复杂多房间与多设备协同。",
    subEn: "Zero-wait resident multi-module operation with high-frame-rate photorealistic 3D open-world environments.",
    specsZh: [
      ["独立显卡显存", "16 GB – 24 GB GDDR6X / 7"],
      ["显存带宽", "≥ 672–1,008 GB/s (256-bit+)"],
      ["系统内存", "64 GB 双通道 DDR5-6000"],
      ["处理器", "16 核 32 线程 (大 L3 缓存)"],
      ["固态硬盘", "500 GB 独立 NVMe 4.0 / 5.0"],
      ["参考显卡", "RTX 4080S / 4090 / 5080"],
    ],
    specsEn: [
      ["GPU VRAM", "16 – 24 GB GDDR6X / 7"],
      ["Memory Bandwidth", "≥ 672–1,008 GB/s (256-bit+)"],
      ["System RAM", "64 GB Dual-Ch DDR5-6000"],
      ["Processor", "16C / 32T (Large L3 Cache)"],
      ["NVMe Storage", "500 GB Dedicated NVMe Gen4/5"],
      ["Reference GPUs", "RTX 4080S / 4090 / 5080"],
    ],
  },
  {
    id: "pro",
    recommended: false,
    badgeZh: "专业工作站",
    badgeEn: "Workstation / Pro",
    titleZh: "本地持续演进工作站",
    titleEn: "Local Evolution Workstation",
    subZh: "面向科研与企业深度部署，支持本地全量记忆微调、超大规模并发仿真与多路实体硬件接入。",
    subEn: "Built for research labs and enterprise deployment: local continual adaptation, dense multi-agent simulation, and real hardware.",
    specsZh: [
      ["专业 / 旗舰显存", "32 GB – 96 GB GDDR7 / ECC"],
      ["显存带宽", "≥ 1,500–1,800 GB/s (512-bit+)"],
      ["系统内存", "96 GB – 128 GB+ DDR5 ECC"],
      ["处理器", "24–64 核工作站平台"],
      ["固态硬盘", "2 TB 企业级高耐久 NVMe"],
      ["参考显卡", "RTX 5090 / RTX PRO 6000"],
    ],
    specsEn: [
      ["Pro GPU VRAM", "32 – 96 GB GDDR7 / ECC"],
      ["Memory Bandwidth", "≥ 1,500–1,800 GB/s (512-bit+)"],
      ["System RAM", "96 – 128 GB+ DDR5 ECC"],
      ["Processor", "24–64 Core Workstation CPU"],
      ["NVMe Storage", "2 TB Enterprise NVMe"],
      ["Reference GPUs", "RTX 5090 / RTX PRO 6000"],
    ],
  },
];

const REQUIREMENTS_SPEC_SECTIONS = [
  {
    id: "gpu",
    titleZh: "一、显卡与显存子系统（GPU & VRAM）",
    titleEn: "1. Graphics Processing Unit & Video Memory (GPU & VRAM)",
    subZh: "决定实时响应速度、视觉理解精度与三维空间渲染流畅度的第一核心瓶颈",
    subEn: "The primary determinant of real-time reasoning cadence, visual perception, and 3D world rendering",
    rows: [
      {
        paramZh: "可用显存容量 (VRAM)",
        paramEn: "Dedicated VRAM Capacity",
        minZh: "6 GB（极限流式底线约 2.4 GB，不建议低于 6 GB）",
        minEn: "6 GB (theoretical streaming floor ~2.4 GB; 6 GB practical min)",
        recZh: "12 GB（运行峰值严格 ≤ 10.8 GB，保留 ≥ 1.2 GB 系统桌面余量）",
        recEn: "12 GB (runtime peak ≤ 10.8 GB, leaving ≥ 1.2 GB OS headroom)",
        flagZh: "16 GB – 24 GB（多模块与 3D 视口同驻，显著减少换页）",
        flagEn: "16 – 24 GB (co-resident multi-module & 3D viewport)",
        proZh: "32 GB – 96 GB（本地高精增量演进与大规模并发全常驻）",
        proEn: "32 – 96 GB (full local adaptation & high-concurrency residency)",
        noteZh: "显存容量同时容纳当前激活的智能核心权重、长程上下文记忆缓存、实时视觉编码与三维光影帧缓冲；低于 12 GB 将触发更频繁的内存换页。",
        noteEn: "Holds active reasoning weights, context/memory cache, visual encoder, and 3D framebuffers simultaneously.",
      },
      {
        paramZh: "显存位宽与带宽",
        paramEn: "Memory Bus & Bandwidth",
        minZh: "128-bit · ≥ 240 GB/s",
        minEn: "128-bit · ≥ 240 GB/s",
        recZh: "192-bit 及以上 · ≥ 360–504 GB/s",
        recEn: "192-bit+ · ≥ 360–504 GB/s",
        flagZh: "256-bit – 384-bit · ≥ 672–1,008 GB/s",
        flagEn: "256–384-bit · ≥ 672–1,008 GB/s",
        proZh: "512-bit+ · ≥ 1,500–1,800 GB/s",
        proEn: "512-bit+ · ≥ 1,500–1,800 GB/s",
        noteZh: "实时交互吞吐率与显存带宽几乎成正比；带宽低于 240 GB/s 会导致复杂推演与高频视觉反馈明显滞后。",
        noteEn: "Real-time token and control throughput scales nearly linearly with sustained VRAM bandwidth.",
      },
      {
        paramZh: "显卡架构与计算精度",
        paramEn: "Architecture & Tensor Precision",
        minZh: "NVIDIA Ampere (CC ≥ 8.6) 或 Apple M2/M3 统一内存 (≥ 16 GB)",
        minEn: "NVIDIA Ampere (CC ≥ 8.6) or Apple M2/M3 Unified (≥ 16 GB)",
        recZh: "NVIDIA Ada Lovelace (CC 8.9) / Blackwell (CC 12.0)；支持 FP16 / BF16 / INT4 / FP8",
        recEn: "NVIDIA Ada (CC 8.9) / Blackwell (CC 12.0); native FP16/BF16/INT4/FP8",
        flagZh: "Ada / Blackwell 高阶核心，支持硬件光追与 Vulkan 1.3 高级着色",
        flagEn: "High-tier Ada / Blackwell with RT cores & Vulkan 1.3",
        proZh: "Blackwell / Ada 专业计算卡，支持原生 FP8 / FP4 张量加速与 ECC 纠错",
        proEn: "Blackwell / Ada Pro silicon with native FP8/FP4 Tensor & ECC",
        noteZh: "现代张量核心与低比特混合精度硬件指令，是单张消费级显卡实现百亿级有效智能体验的关键保障。",
        noteEn: "Native low-precision Tensor cores unlock high-capacity intelligence on single consumer GPUs.",
      },
      {
        paramZh: "张量浮点算力 (FP16/BF16)",
        paramEn: "Tensor Compute (FP16/BF16)",
        minZh: "≥ 15 TFLOPS (稠密)",
        minEn: "≥ 15 TFLOPS (dense)",
        recZh: "≥ 35 – 60 TFLOPS (稠密)",
        recEn: "≥ 35 – 60 TFLOPS (dense)",
        flagZh: "≥ 80 – 165 TFLOPS (稠密)",
        flagEn: "≥ 80 – 165 TFLOPS (dense)",
        proZh: "≥ 200 – 1,000+ TFLOPS (FP8/FP4)",
        proEn: "≥ 200 – 1,000+ TFLOPS (FP8/FP4)",
        noteZh: "决定长篇输入理解（首字响应延迟）与高分辨率画面实时编码速度。",
        noteEn: "Governs prompt prefill responsiveness and real-time multi-camera visual encoding speed.",
      },
      {
        paramZh: "典型参考显卡型号",
        paramEn: "Reference GPU Models",
        minZh: "RTX 3060 12G / RTX 4050 本 6G / Mac M2 (16GB)",
        minEn: "RTX 3060 12G / RTX 4050 Laptop 6G / Mac M2 (16GB)",
        recZh: "RTX 4080 Laptop 12G / RTX 4070 (Super) 12G / RTX 5070 12G",
        recEn: "RTX 4080 Laptop 12G / RTX 4070 (Super) 12G / RTX 5070 12G",
        flagZh: "RTX 4080 Super 16G / RTX 4090 24G / RTX 5080 16G / Mac M3 Max 64G",
        flagEn: "RTX 4080 Super 16G / RTX 4090 24G / RTX 5080 16G / M3 Max 64G",
        proZh: "RTX 5090 32G / RTX 6000 Ada 48G / RTX PRO 6000 Blackwell 96G",
        proEn: "RTX 5090 32G / RTX 6000 Ada 48G / RTX PRO 6000 Blackwell 96G",
        noteZh: "Apple Silicon 机型共享统一内存，16 GB 仅适合精简模式；完整流畅体验建议 36 GB / 64 GB 统一内存以上。",
        noteEn: "Apple Silicon shares unified memory; 36–64 GB unified RAM is recommended for full-stack local operation.",
      },
    ],
  },
  {
    id: "ram",
    titleZh: "二、系统内存子系统（System RAM）",
    titleEn: "2. System Memory (RAM)",
    subZh: "承载多专家模块热缓存、长期记忆索引与三维物理引擎的关键池化空间",
    subEn: "Hosts warm multi-module caches, long-horizon memory indexes, and real-time physical engines",
    rows: [
      {
        paramZh: "物理内存容量",
        paramEn: "Physical RAM Capacity",
        minZh: "16 GB（需关闭大型后台软件并开启 16 GB+ 虚拟内存）",
        minEn: "16 GB (close heavy apps; enable 16 GB+ NVMe swap)",
        recZh: "32 GB（完整运行实测峰值约 25–27 GB，留出约 5 GB 安全余量）",
        recEn: "32 GB (full-stack peak ~25–27 GB with ~5 GB safety margin)",
        flagZh: "64 GB（全套智能模块常驻系统内存热池，切换零磁盘读取）",
        flagEn: "64 GB (full warm module pool resident in RAM; zero disk thrash)",
        proZh: "96 GB – 128 GB+（本地多实例仿真、数据流水线与大记忆图谱）",
        proEn: "96 – 128 GB+ (multi-instance simulation & local training pipelines)",
        noteZh: "当显存为 12 GB 时，未激活的智能专家模块会自动停泊在系统内存中待命；32 GB 是避免系统频繁读写硬盘的黄金门槛。",
        noteEn: "Inactive specialist modules stay warm in host RAM on 12 GB GPUs; 32 GB prevents swap stuttering.",
      },
      {
        paramZh: "内存代数与双通道配置",
        paramEn: "Generation & Channel Layout",
        minZh: "DDR4-3200 双通道 (2×8 GB)",
        minEn: "DDR4-3200 Dual-Channel (2×8 GB)",
        recZh: "DDR5-5200 / 5600 双通道 (2×16 GB)",
        recEn: "DDR5-5200 / 5600 Dual-Channel (2×16 GB)",
        flagZh: "DDR5-6000+ 双通道低时序 CL30–36 (2×32 GB)",
        flagEn: "DDR5-6000+ Low-Latency Dual-Channel (2×32 GB)",
        proZh: "DDR5-5600+ 四/八通道 ECC 纠错内存",
        proEn: "DDR5-5600+ Quad/Octa-Channel ECC",
        noteZh: "严禁单条单通道内存！单通道会使内存带宽腰斩，直接拖慢模块切换与混合层协作速度。",
        noteEn: "Always use dual-channel (or higher) kits; single-channel halves bandwidth and stalls module swaps.",
      },
      {
        paramZh: "有效内存带宽",
        paramEn: "Sustained RAM Bandwidth",
        minZh: "≥ 45 – 50 GB/s",
        minEn: "≥ 45 – 50 GB/s",
        recZh: "≥ 80 – 90 GB/s",
        recEn: "≥ 80 – 90 GB/s",
        flagZh: "≥ 95 – 110 GB/s（Apple Max/Ultra ≥ 400 GB/s）",
        flagEn: "≥ 95 – 110 GB/s (Apple Max/Ultra ≥ 400 GB/s)",
        proZh: "≥ 180 – 350 GB/s",
        proEn: "≥ 180 – 350 GB/s",
        noteZh: "更高的内存带宽直接缩短 CPU 侧热权重流式喂入显卡的等待窗口。",
        noteEn: "Higher host bandwidth minimizes wait times when streaming warm weights to the GPU.",
      },
      {
        paramZh: "虚拟内存 / 交换空间",
        paramEn: "Pagefile / Swap Space",
        minZh: "≥ 24 GB（必须位于 NVMe 固态盘）",
        minEn: "≥ 24 GB (must reside on NVMe SSD)",
        recZh: "≥ 16 – 32 GB（位于 NVMe 4.0 固态盘作为峰值兜底）",
        recEn: "≥ 16 – 32 GB on NVMe Gen4 SSD as spike insurance",
        flagZh: "系统托管（16 GB 起）",
        flagEn: "OS-managed (16 GB+)",
        proZh: "32 GB NVMe Swap",
        proEn: "32 GB NVMe Swap",
        noteZh: "防止多任务极端并发瞬时突破物理内存上限导致进程异常中断。",
        noteEn: "Protects against sudden transient allocation spikes during heavy multi-task bursts.",
      },
    ],
  },
  {
    id: "cpu",
    titleZh: "三、中央处理器（CPU）",
    titleEn: "3. Central Processing Unit (CPU)",
    subZh: "承担高频物理动力学求解、实时安全边界核验与多模块调度中枢",
    subEn: "Drives high-frequency physical dynamics, safety verification sandboxes, and system orchestration",
    rows: [
      {
        paramZh: "物理核心与线程数",
        paramEn: "Cores & Threads",
        minZh: "6 核 12 线程",
        minEn: "6 Cores / 12 Threads",
        recZh: "8 – 16 核 / 16 – 32 线程",
        recEn: "8 – 16 Cores / 16 – 32 Threads",
        flagZh: "16 核 32 线程",
        flagEn: "16 Cores / 32 Threads",
        proZh: "24 – 64 核工作站级处理器",
        proEn: "24 – 64 Core Workstation CPU",
        noteZh: "后台需要同时运行高频物理闭环、安全沙箱隔离校验、视觉帧预处理与记忆数据库检索，多核并发可消除主线程抖动。",
        noteEn: "Parallel cores isolate high-rate physical loops, safety sandboxes, and vision preprocessing.",
      },
      {
        paramZh: "单核睿频频率",
        paramEn: "Single-Core Boost Clock",
        minZh: "≥ 4.0 GHz",
        minEn: "≥ 4.0 GHz",
        recZh: "≥ 4.8 – 5.4 GHz",
        recEn: "≥ 4.8 – 5.4 GHz",
        flagZh: "≥ 5.4 – 5.8 GHz",
        flagEn: "≥ 5.4 – 5.8 GHz",
        proZh: "≥ 5.0 GHz（高全核持续频率）",
        proEn: "≥ 5.0 GHz (high sustained all-core clock)",
        noteZh: "实时物理接触与平滑动作控制对毫秒级单核响应延迟极为敏感。",
        noteEn: "Real-time contact control loops benefit directly from crisp single-thread responsiveness.",
      },
      {
        paramZh: "三级缓存 (L3 Cache)",
        paramEn: "L3 Cache Size",
        minZh: "≥ 16 MB",
        minEn: "≥ 16 MB",
        recZh: "≥ 32 MB – 64 MB",
        recEn: "≥ 32 – 64 MB",
        flagZh: "≥ 64 MB – 128 MB (如 X3D 堆叠缓存)",
        flagEn: "≥ 64 – 128 MB (e.g., 3D V-Cache)",
        proZh: "≥ 128 MB – 256 MB",
        proEn: "≥ 128 – 256 MB",
        noteZh: "大容量 L3 缓存能显著加速实时三维物理碰撞求解与记忆图谱检索。",
        noteEn: "Large L3 cache substantially accelerates collision geometry queries and memory lookups.",
      },
      {
        paramZh: "指令集与虚拟化扩展",
        paramEn: "Instruction Sets & Virtualization",
        minZh: "x86-64 / ARM64 · 必须支持 AVX2 + FMA3 + F16C",
        minEn: "x86-64 / ARM64 · Mandatory AVX2 + FMA3 + F16C",
        recZh: "AVX2 + FMA3 + VT-x / AMD-V（推荐支持 AVX-512 或 ARM NEON/AMX）",
        recEn: "AVX2 + FMA3 + VT-x/AMD-V (AVX-512 or ARM NEON/AMX recommended)",
        flagZh: "AVX-512 + 硬件虚拟化全开",
        flagEn: "AVX-512 + Hardware Virtualization",
        proZh: "AVX-512 / AMX + SR-IOV 硬件隔离",
        proEn: "AVX-512 / AMX + SR-IOV Isolation",
        noteZh: "AVX-512 可大幅提升 CPU 端辅助层推理吞吐；硬件虚拟化供内置安全隔离环境调用。",
        noteEn: "AVX-512 accelerates host-side layers; hardware virtualization strengthens safety sandboxes.",
      },
      {
        paramZh: "参考处理器型号",
        paramEn: "Reference CPUs",
        minZh: "Core i5-12400 / Ryzen 5 5600 / Apple M2",
        minEn: "Core i5-12400 / Ryzen 5 5600 / Apple M2",
        recZh: "Ryzen 9 7945HX / Ryzen 7 7800X3D / Core Ultra 7 265K / i7-14700K",
        recEn: "Ryzen 9 7945HX / Ryzen 7 7800X3D / Core Ultra 7 265K / i7-14700K",
        flagZh: "Ryzen 9 9950X / Core Ultra 9 285K / Apple M3 Max",
        flagEn: "Ryzen 9 9950X / Core Ultra 9 285K / Apple M3 Max",
        proZh: "AMD Threadripper PRO 7000/9000 / Intel Xeon W-3500",
        proEn: "AMD Threadripper PRO 7000/9000 / Intel Xeon W-3500",
        noteZh: "高性能移动端 16 核处理器（如 Ryzen 9 7945HX）已验证可完整胜任推荐档位全部负载。",
        noteEn: "High-TDP 16-core laptop CPUs (such as Ryzen 9 7945HX) are proven capable of full recommended workloads.",
      },
    ],
  },
  {
    id: "pcie",
    titleZh: "四、主板总线与高速互联（PCIe & Interconnect）",
    titleEn: "4. Motherboard Bus & PCIe Interconnect",
    subZh: "决定多专家模块动态换入显存时能否“无感切换”的关键通道",
    subEn: "Governs seamless dynamic paging between host memory and GPU VRAM",
    rows: [
      {
        paramZh: "显卡 PCIe 通道规格",
        paramEn: "GPU PCIe Link",
        minZh: "PCIe 3.0 x16（有效吞吐 ~12 GB/s）",
        minEn: "PCIe 3.0 x16 (~12 GB/s effective)",
        recZh: "PCIe 4.0 x16（有效吞吐 ≥ 24 GB/s）",
        recEn: "PCIe 4.0 x16 (≥ 24 GB/s effective)",
        flagZh: "PCIe 4.0 x16 / PCIe 5.0 x16（≥ 25 – 50 GB/s）",
        flagEn: "PCIe 4.0 / 5.0 x16 (≥ 25 – 50 GB/s)",
        proZh: "PCIe 5.0 x16 满血直连 CPU（≥ 52 GB/s）",
        proEn: "PCIe 5.0 x16 Direct CPU Lanes (≥ 52 GB/s)",
        noteZh: "避免使用仅走 x4 通道的外接显卡坞（如老旧雷电 3/4，仅 ~2.8 GB/s），否则动态切换速度将下降 8 倍以上。",
        noteEn: "Avoid legacy Thunderbolt 3/4 eGPU docks (~2.8 GB/s) which severely bottleneck dynamic weight paging.",
      },
      {
        paramZh: "Resizable BAR / SAM",
        paramEn: "Resizable BAR / Smart Access",
        minZh: "建议开启",
        minEn: "Recommended",
        recZh: "强烈建议在 BIOS 中开启",
        recEn: "Strongly recommended in BIOS",
        flagZh: "必须开启",
        flagEn: "Enabled",
        proZh: "必须开启（配合 Above 4G Decoding）",
        proEn: "Enabled with Above 4G Decoding",
        noteZh: "允许处理器直接访问整块显存地址空间，降低批量张量传输的调度碎片延迟。",
        noteEn: "Lets the CPU map the entire VRAM aperture directly, cutting transfer overhead.",
      },
    ],
  },
  {
    id: "storage",
    titleZh: "五、固态存储子系统（NVMe SSD）",
    titleEn: "5. Solid-State Storage (NVMe SSD)",
    subZh: "存放产品智能核心包、高保真三维场景资产与长期持续增长记忆库",
    subEn: "Stores product intelligence packages, photorealistic 3D assets, and growing long-term memory",
    rows: [
      {
        paramZh: "可用剩余磁盘空间",
        paramEn: "Free Disk Space",
        minZh: "≥ 80 GB 可用空间",
        minEn: "≥ 80 GB free",
        recZh: "≥ 200 GB – 250 GB 可用空间",
        recEn: "≥ 200 – 250 GB free",
        flagZh: "≥ 500 GB 独立高速盘空间",
        flagEn: "≥ 500 GB dedicated SSD space",
        proZh: "≥ 2 TB 高耐久企业级空间",
        proEn: "≥ 2 TB high-endurance enterprise space",
        noteZh: "完整多专家产品包约占 55–65 GB，加上三维资产、长期记忆库与虚拟内存留白，建议保持至少 20% 剩余空间以防 SSD 缓外掉速。",
        noteEn: "Full multi-specialist packages use ~55–65 GB plus 3D assets, memory vaults, and swap headroom.",
      },
      {
        paramZh: "接口类型与顺序读写速度",
        paramEn: "Interface & Sequential Speed",
        minZh: "NVMe PCIe 3.0 x4 · 读 ≥ 3,000 MB/s（严禁 HDD 机械盘）",
        minEn: "NVMe Gen3 x4 · Read ≥ 3,000 MB/s (No HDD)",
        recZh: "NVMe PCIe 4.0 x4 · 读 ≥ 6,500 MB/s · 写 ≥ 5,000 MB/s",
        recEn: "NVMe Gen4 x4 · Read ≥ 6,500 MB/s · Write ≥ 5,000 MB/s",
        flagZh: "NVMe PCIe 4.0 旗舰盘 / PCIe 5.0 · 读 ≥ 7,200 – 12,000 MB/s",
        flagEn: "Flagship NVMe Gen4 / Gen5 · Read ≥ 7,200 – 12,000 MB/s",
        proZh: "NVMe PCIe 5.0 x4 企业级（支持高队列深度无降速）",
        proEn: "Enterprise NVMe Gen5 x4 (sustained high queue depth)",
        noteZh: "高速 NVMe 固态盘决定冷启动加载时长与大容量记忆数据库检索速度；机械硬盘与普通 SATA SSD 会造成严重卡顿。",
        noteEn: "Fast NVMe drives make cold starts and memory retrieval feel instantaneous; HDDs and SATA SSDs are unsupported.",
      },
      {
        paramZh: "4K 随机读写 (IOPS) 与耐久度",
        paramEn: "4K Random IOPS & Endurance",
        minZh: "≥ 350K IOPS · TLC 颗粒",
        minEn: "≥ 350K IOPS · TLC NAND",
        recZh: "≥ 800K IOPS · 独立 DRAM 缓存 TLC 颗粒",
        recEn: "≥ 800K IOPS · TLC NAND with DRAM cache",
        flagZh: "≥ 1,000K IOPS · 配备独立金属散热马甲",
        flagEn: "≥ 1,000K IOPS · Dedicated heatsink",
        proZh: "≥ 1,400K IOPS · TBW ≥ 1,200 TB",
        proEn: "≥ 1,400K IOPS · TBW ≥ 1,200 TB",
        noteZh: "高随机 IOPS 显著加速细粒度长期记忆写入与跨任务知识索引。",
        noteEn: "High random IOPS keeps persistent memory writes and indexed recall crisp.",
      },
    ],
  },
  {
    id: "power",
    titleZh: "六、供电、功耗与散热规格（Power & Thermal）",
    titleEn: "6. Power Delivery & Thermal Design",
    subZh: "保障长时间连续思考与实时三维渲染下不降频、不重启",
    subEn: "Ensures sustained zero-throttling operation across long-running sessions",
    rows: [
      {
        paramZh: "显卡持续功耗释放 (TGP)",
        paramEn: "Sustained GPU Power (TGP)",
        minZh: "≥ 75 – 115 W",
        minEn: "≥ 75 – 115 W",
        recZh: "≥ 140 – 220 W（笔记本需满血功耗版本）",
        recEn: "≥ 140 – 220 W (full-TGP laptop or desktop)",
        flagZh: "320 – 450 W",
        flagEn: "320 – 450 W",
        proZh: "450 – 600 W+",
        proEn: "450 – 600 W+",
        noteZh: "笔记本用户请务必插电并开启“性能/狂暴散热模式”，纯电池供电会触发严格功耗限制导致推理明显变慢。",
        noteEn: "Laptop users should stay plugged in under Performance mode; battery power throttles GPU clocks heavily.",
      },
      {
        paramZh: "整机电源 (PSU) / 笔记本适配器",
        paramEn: "PSU / Laptop Power Brick",
        minZh: "台式机 ≥ 550 W (80+ 铜牌) / 笔记本 ≥ 180 W",
        minEn: "Desktop ≥ 550 W (80+ Bronze) / Laptop ≥ 180 W",
        recZh: "台式机 ≥ 750 – 850 W (80+ 金牌 ATX 3.0) / 笔记本 ≥ 280 – 330 W",
        recEn: "Desktop ≥ 750–850 W (80+ Gold ATX 3.0) / Laptop ≥ 280–330 W",
        flagZh: "台式机 ≥ 1,000 W (80+ 白金牌 ATX 3.1)",
        flagEn: "Desktop ≥ 1,000 W (80+ Platinum ATX 3.1)",
        proZh: "工作站 ≥ 1,200 – 1,600 W (80+ 钛金牌，支持双卡冗余)",
        proEn: "Workstation ≥ 1,200–1,600 W (80+ Titanium)",
        noteZh: "显卡瞬时峰值功耗往往高于标称均值，预留充足电源余量可确保长期稳定。",
        noteEn: "Headroom absorbs transient GPU power spikes cleanly under continuous load.",
      },
      {
        paramZh: "温控与散热建议",
        paramEn: "Thermal Envelope",
        minZh: "GPU ≤ 85 °C · CPU ≤ 92 °C",
        minEn: "GPU ≤ 85 °C · CPU ≤ 92 °C",
        recZh: "GPU ≤ 80 °C · CPU ≤ 88 °C · 双风扇均热板或 240 水冷",
        recEn: "GPU ≤ 80 °C · CPU ≤ 88 °C · Vapor chamber or 240mm AIO",
        flagZh: "GPU ≤ 75 °C · CPU ≤ 82 °C · 360 一体式水冷与前进后出风道",
        flagEn: "GPU ≤ 75 °C · CPU ≤ 82 °C · 360mm AIO & high-airflow case",
        proZh: "工作站级涡轮/液冷散热，支持 7×24 小时满载运行",
        proEn: "Workstation blower or liquid cooling rated for 24/7 duty",
        noteZh: "良好的散热不仅延长硬件寿命，也避免 NVMe 主控与显存颗粒高温降速。",
        noteEn: "Cool thermals prevent sustained clock throttling on VRAM and NVMe controllers.",
      },
    ],
  },
  {
    id: "os",
    titleZh: "七、操作系统、驱动与图形接口（OS & Software Stack）",
    titleEn: "7. Operating System, Drivers & Graphics APIs",
    subZh: "确保本地安全沙箱、现代硬件光影渲染与张量加速开箱即用",
    subEn: "Clean support for safety sandboxes, modern PBR rendering, and tensor acceleration",
    rows: [
      {
        paramZh: "支持操作系统",
        paramEn: "Supported Operating Systems",
        minZh: "Windows 10 22H2 (64位) / Ubuntu 22.04 LTS / macOS 14.5+",
        minEn: "Windows 10 22H2 (64-bit) / Ubuntu 22.04 LTS / macOS 14.5+",
        recZh: "Windows 11 23H2 / 24H2 (64位) 或 Ubuntu 24.04 LTS (Kernel ≥ 6.8)",
        recEn: "Windows 11 23H2 / 24H2 (64-bit) or Ubuntu 24.04 LTS (Kernel ≥ 6.8)",
        flagZh: "Windows 11 Pro 24H2 / Ubuntu 24.04 LTS / macOS 15+ (Apple Silicon)",
        flagEn: "Windows 11 Pro 24H2 / Ubuntu 24.04 LTS / macOS 15+",
        proZh: "Ubuntu 24.04 LTS Server/Workstation 或 Windows 11 Pro for Workstations",
        proEn: "Ubuntu 24.04 LTS Workstation or Windows 11 Pro for Workstations",
        noteZh: "仅支持 64 位现代操作系统；Linux 平台下内存映射与显存回收开销通常更低。",
        noteEn: "64-bit modern OS required; Linux offers slightly leaner memory overhead under continuous load.",
      },
      {
        paramZh: "显卡驱动与计算环境",
        paramEn: "GPU Drivers & Compute",
        minZh: "NVIDIA 驱动 ≥ 550.xx（支持 CUDA 12.2+）",
        minEn: "NVIDIA Driver ≥ 550.xx (CUDA 12.2+)",
        recZh: "NVIDIA Studio / Game Ready 驱动 ≥ 560.xx（支持 CUDA 12.4+）",
        recEn: "NVIDIA Studio / Game Ready ≥ 560.xx (CUDA 12.4+)",
        flagZh: "NVIDIA 最新 Studio 驱动（CUDA 12.6+ / 硬件加速 GPU 计划开启）",
        flagEn: "Latest NVIDIA Studio Driver (CUDA 12.6+ / HAGS enabled)",
        proZh: "NVIDIA Data Center / Production Branch 长期支持驱动",
        proEn: "NVIDIA Production Branch / Data Center Driver",
        noteZh: "保持显卡驱动为最新稳定版可显著改善显存释放效率并消除三维渲染兼容性问题。",
        noteEn: "Up-to-date Studio drivers improve VRAM reclamation and 3D rendering stability.",
      },
      {
        paramZh: "图形与渲染 API",
        paramEn: "Graphics & Rendering API",
        minZh: "Vulkan 1.2 / DirectX 12 / Metal 3",
        minEn: "Vulkan 1.2 / DirectX 12 / Metal 3",
        recZh: "Vulkan 1.3 完整支持（硬件光影与实时三维交互视口）",
        recEn: "Full Vulkan 1.3 support for real-time 3D viewports",
        flagZh: "Vulkan 1.3 + 硬件光线追踪管线",
        flagEn: "Vulkan 1.3 + Hardware Ray Tracing",
        proZh: "Vulkan 1.3 + 无头离屏多视口并行渲染支持",
        proEn: "Vulkan 1.3 + Headless Multi-Viewport Rendering",
        noteZh: "用于呈现高保真三维开放世界与实时视觉感知画面。",
        noteEn: "Powers photorealistic 3D open-world viewports and live visual perception.",
      },
    ],
  },
  {
    id: "io",
    titleZh: "八、显示输出、外设与网络要求（Display, I/O & Network）",
    titleEn: "8. Display, Physical Peripherals & Network",
    subZh: "支持 100% 本地离线独立运行，并原生兼容消费级普通外设接入",
    subEn: "100% offline-capable local operation with accessible everyday peripherals",
    rows: [
      {
        paramZh: "显示器分辨率与刷新率",
        paramEn: "Display Resolution & Refresh",
        minZh: "1920×1080 @ 60 Hz",
        minEn: "1920×1080 @ 60 Hz",
        recZh: "2560×1440 @ 120 Hz（推荐 100% sRGB）",
        recEn: "2560×1440 @ 120 Hz (100% sRGB recommended)",
        flagZh: "3840×2160 (4K) @ 120 Hz+ HDR",
        flagEn: "3840×2160 (4K) @ 120 Hz+ HDR",
        proZh: "双 4K 专业校色显示器（支持多视口监控）",
        proEn: "Dual 4K Calibrated Displays",
        noteZh: "高分辨率广色域屏幕可清晰呈现多视角实时状态与长文分析界面。",
        noteEn: "Crisp high-DPI screens make multi-view inspection and reading effortless.",
      },
      {
        paramZh: "实体设备视觉与控制接口（选配）",
        paramEn: "Physical Hardware I/O (Optional)",
        minZh: "无强制要求（纯软件运行无需外设）",
        minEn: "None required for software-only operation",
        recZh: "1–2 个普通 1080p USB 3.0 摄像头 + USB 3.2 Gen2 (10 Gbps)",
        recEn: "1–2 standard 1080p USB 3.0 cameras + USB 3.2 Gen2 (10 Gbps)",
        flagZh: "2–4 路独立主控 USB 3.2 接口 + 低延迟千兆以太网口",
        flagEn: "2–4 dedicated USB 3.2 controllers + Gigabit Ethernet",
        proZh: "PCIe 独立多路 USB 扩展卡 + 2.5G/10G 低延迟工业以太网",
        proEn: "Dedicated PCIe USB host cards + 2.5G/10G Ethernet",
        noteZh: "接入真实机械臂等物理设备时，仅需普通消费级 USB 摄像头即可工作，无需昂贵的工业深度相机或外置力矩传感器。",
        noteEn: "Physical embodiment works with ordinary consumer USB webcams—no costly industrial depth or force sensors needed.",
      },
      {
        paramZh: "网络连接要求",
        paramEn: "Network Connectivity",
        minZh: "日常运行 0 流量（100% 支持离线运行）",
        minEn: "Zero bandwidth required day-to-day (100% offline capable)",
        recZh: "日常离线可用；首次下载与更新建议 ≥ 100 Mbps 宽带",
        recEn: "Offline-ready; ≥ 100 Mbps broadband for initial install & updates",
        flagZh: "千兆局域网（适合家庭/工作室多设备协同）",
        flagEn: "Gigabit LAN for multi-device studio workflows",
        proZh: "2.5G / 10G 局域网（支持多机协同与私有知识同步）",
        proEn: "2.5G / 10G LAN for multi-node sync",
        noteZh: "您的核心数据与长期记忆始终保存在本地设备中，无需将敏感信息上传云端。",
        noteEn: "Your work and persistent memory stay private on your own hardware without mandatory cloud upload.",
      },
    ],
  },
];

const REQUIREMENTS_FLOORS = [
  {
    metric: "≥ 12 GB VRAM",
    titleZh: "为什么推荐 12 GB 显存，而不是 8 GB？",
    titleEn: "Why 12 GB VRAM is the recommended sweet spot",
    descZh: "实时运行状态下，显存不仅要装载当前激活的智能核心，还要同时为长程记忆上下文、实时视觉感知与三维渲染视口留出空间。12 GB 显存可将实际峰值稳定控制在 10.8 GB 以内，彻底避免系统桌面抢占显存引发的意外闪退。",
    descEn: "Live execution shares VRAM across active intelligence weights, context memory, visual perception, and 3D viewports. 12 GB keeps live peaks under 10.8 GB with generous OS stability margin.",
  },
  {
    metric: "≥ 24 GB/s PCIe",
    titleZh: "为什么总线与显存带宽同样重要？",
    titleEn: "Why bus & memory bandwidth matter as much as capacity",
    descZh: "当多个专业智能模块在系统内存与显卡之间按需切换时，如果总线带宽不足（如老旧外接坞站或单通道内存），再强的显卡算力也会被迫空转等待数据。PCIe 4.0 x16 与双通道 DDR5 让跨模块切换如丝般顺滑。",
    descEn: "Even the fastest GPU sits idle waiting for weights if host memory or PCIe lanes bottleneck transfers. PCIe 4.0 x16 and dual-channel DDR5 keep dynamic module swaps effortless.",
  },
  {
    metric: "32 GB DDR5",
    titleZh: "为什么内存建议一步到位 32 GB？",
    titleEn: "Why 32 GB system RAM makes a night-and-day difference",
    descZh: "在完整本地模式下，系统内存充当未激活专家模块的高速“停泊港”，同时承载物理引擎与安全沙箱，实际峰值水位在 25–27 GB 左右。32 GB 内存可让系统全程免于频繁读写硬盘，响应安静且干脆。",
    descEn: "Host RAM serves as the warm harbor for standby specialist modules alongside physics and safety sandboxes (peaking around 25–27 GB), keeping everything fast and silent.",
  },
  {
    metric: "Growing NVMe",
    titleZh: "为什么必须配备高速 NVMe 固态硬盘？",
    titleEn: "Why fast NVMe storage is non-negotiable",
    descZh: "任何有限容量的显存都无法单独装下无限增长的真实世界经验。ProjectT 依靠外置可持续增长的本地长期记忆库实现“越用越懂你”，高速 PCIe 4.0 NVMe 固态盘让海量记忆检索与冷启动近乎瞬时完成。",
    descEn: "No finite GPU memory alone can hold a lifetime of open-world experience. High-IOPS PCIe 4.0 NVMe storage powers instant cold starts and continually growing long-term memory.",
  },
];
