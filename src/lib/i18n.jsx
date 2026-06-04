import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      tagline1: '(01) Digital Transformation',
      tagline2: '(02) Product Development',
      tagline3: '(03) System Automation',
      founded: 'Founded in',
      year: '2025',
      location: 'Hong Kong',
      subtitle: 'Local Digital Transformation Consultancy',
      company: 'TRIO LAB',
      ltd: 'Ltd',
      desc1: 'Young. Local. Tech-driven.',
      desc2: 'We use AI to turn your manual work into automated systems.',
      cta: 'Book a Free Consultation',
    },
    aiEra: {
      prefix: '2026 — The AI era is here',
      line1: "It's not a future thing — it's happening every single day.",
      line2: 'Your competitors are already using these tools.',
      line3: "Every day you don't act, the gap widens a little more.",
    },
    services: {
      prefix: 'Our Services',
      title1: "You know you need to go digital,",
      title2: "but you don't know where to start?",
      title3: "We're the team that helps local businesses implement AI solutions.",
      items: [
        {
          num: '01',
          title: 'Workflow Automation',
          desc: 'Repetitive tasks are consuming your team\'s most valuable time. We use AI tools and process restructuring to transform manual operations into automated systems — from data integration and content scheduling to customer follow-ups, improving operational efficiency across the board.',
          tags: ['AI Process Design', 'Workflow Restructuring', 'System Automation', 'Efficiency Boost'],
        },
        {
          num: '02',
          title: 'Custom Digital Infrastructure',
          desc: "We don't use off-the-shelf templates. Based on your business IP and brand positioning, we build bespoke digital infrastructure from scratch — including corporate websites, backend management systems, CMS content platforms, and brand digital asset systems. Every detail is designed for your specific business scenario.",
          tags: ['Brand Digital Assets', 'CMS Systems', 'Web Development', 'Business Integration'],
        },
        {
          num: '03',
          title: 'Digital Transformation Strategy',
          desc: "Not sure how your existing business can enter the AI era? We provide comprehensive digital transformation roadmaps — diagnosing current process pain points, evaluating AI tool compatibility, and developing phased implementation strategies. Your transformation will have direction, cost control, and a clear timeline.",
          tags: ['Transformation Roadmap', 'AI Assessment', 'Process Diagnosis', 'Strategic Planning'],
        },
        {
          num: '04',
          title: 'AI Tool Integration',
          desc: "ChatGPT, Claude, Make, Notion AI — the AI tool ecosystem is rapidly evolving. We help you select the right combination of tools for your business, complete system integration and team training, making AI a real part of your workflow, not just decoration.",
          tags: ['AI Tool Selection', 'API Integration', 'Team Enablement', 'Ecosystem Building'],
        },
        {
          num: '05',
          title: 'Brand IP Digitization',
          desc: "A brand is more than a logo. We help businesses transform brand IP into a complete digital asset system — from visual identity, digital content frameworks to cross-platform brand presentation. Building long-term brand digital presence.",
          tags: ['Brand IP Development', 'IP Promotion', 'Content Framework', 'Visual Identity'],
        },
      ],
    },
    process: {
      title: 'Our Process',
      subtitle: 'We guide you through every step with clarity, so you always know what\'s happening.',
      steps: [
        { title: 'Understand Your Business', desc: "First, let's talk about your business and pain points before deciding what to build." },
        { title: 'Design the Solution', desc: "We design based on reality — practical and effective is the standard, not over-engineered." },
        { title: 'Execute & Deliver', desc: "We work alongside you, ensuring the solution actually solves business problems. We don't disappear after delivery." },
      ],
    },
    whyUs: {
      prefix: 'Why Choose Us',
      title: "We're not here to sell you a package — we're here to truly understand your business.",
      subtitle1: 'Traditional custom solutions are expensive, slow, and hard to communicate.',
      subtitle2: 'Trio Lab uses AI to dramatically compress time and costs, making bespoke digital solutions accessible to local SMEs.',
      points: [
        { num: '01', title: 'Rapid Delivery', desc: 'AI-accelerated development cycles. See results in weeks, not months.' },
        { num: '02', title: 'Clear Communication', desc: 'No jargon. Every decision explained in language you understand.' },
        { num: '03', title: 'Ongoing Support', desc: "From understanding the problem to execution and delivery — we're still here after handoff." },
        { num: '04', title: '100% Custom', desc: 'No templates. No pre-built packages. Every project starts from understanding your challenges.' },
      ],
    },
    projects: {
      prefix: 'Past Projects',
      title: 'Behind every project, we solved a real business problem.',
      items: [
        { name: 'OnSum Mortgage', desc: "Hong Kong's first AI mortgage advisory system", year: '2025' },
        { name: 'HOST LIVING', desc: "Hong Kong's first zero-commission rental platform", year: '2025' },
        { name: 'SilkFlow', desc: 'Web3 liquidity infrastructure & crypto project building', year: '2025' },
        { name: 'FindPets.app', desc: 'Using technology to bring pets home', year: '2025' },
        { name: 'Atlantis Echoes', desc: 'AI high-quality MV production & cover channel', year: '2025' },
        { name: 'Soccer Insight Pro', desc: 'Fully AI-automated football podcast channel', year: '2025' },
      ],
    },
    pricing: {
      prefix: 'Pricing Plans',
      title: "Digital transformation shouldn't be just for big corporations.",
      subtitle1: 'Traditional custom solutions are expensive, slow, and hard to communicate.',
      subtitle2: 'Trio Lab is built for local SMEs — affordable, fast, with dedicated support throughout.',
      starter: {
        label: 'Starter Plan',
        type: 'Per Project',
        desc: 'Perfect for businesses that need to get started quickly. Single project, clear pricing, no hidden fees.',
        cta: 'Get Started',
        features: [
          '100% custom solution designed for your business',
          'Rapid delivery — see results within weeks',
          'Transparent communication throughout',
          'Unlimited revisions during design phase',
          '30-day post-delivery support',
          'All files and systems fully owned by you',
          'System training included',
        ],
      },
      retainer: {
        label: 'Retainer Plan',
        type: 'Custom Quote',
        desc: 'Need ongoing optimization and long-term support? We become your dedicated digital partner, always ready to respond.',
        cta: 'Inquire Now',
        features: [
          'Dedicated team covering design, development, strategy',
          'Priority response — usually within 24 hours',
          'Unlimited request submissions',
          'Most tasks completed within 48 hours',
          'Weekly project progress updates',
          'Flexible — pause or adjust anytime',
        ],
      },
    },
    beliefs: {
      prefix: 'What We Believe',
      title1: '"Digital transformation" sounds like a big concept,',
      title2: "but it's really about one concrete thing —",
      title3: 'letting you spend time on what truly matters.',
      desc1: "We're not here to make decisions for you. We're here to make what you want to do actually achievable.",
      desc2: 'Our team comes from diverse backgrounds — design, development, and business analysis. We go deep into every project, no outsourcing, no cutting corners.',
      links: [
        { label: 'Meet our team', href: '#about' },
        { label: 'View past projects', href: '#projects' },
        { label: "Let's talk", href: '#contact' },
      ],
    },
    faq: {
      prefix: 'FAQ',
      title: 'Before you start, you might want to know these.',
      subtitle: 'Feel free to ask us anything — we\'re happy to chat before any formal engagement.',
      sideTitle: 'Got questions?',
      sideDesc: 'Your business challenges deserve to be taken seriously. Let\'s chat first.',
      sideCta: 'Book a Free Consultation',
      items: [
        { q: 'What services do you offer?', a: 'We offer four core services: workflow diagnosis & automation, custom systems & web development, digital transformation consulting, and AI tool integration. Every solution is tailored to your business.' },
        { q: 'Who are your ideal clients?', a: 'Primarily Hong Kong-based SMEs — especially those with repetitive workflows, looking to improve efficiency, or needing custom digital solutions on a budget. No industry restrictions.' },
        { q: 'What does the collaboration process look like?', a: "It starts with a free initial consultation. We understand your business and needs first, then propose a specific plan and quote. Work only begins after your confirmation, with transparent communication throughout." },
        { q: 'How much does it cost?', a: 'Costs vary by project scope. Our goal is to save approximately 50% compared to traditional solutions. Specific quotes require understanding your needs — the initial consultation is completely free.' },
        { q: 'Do I need a long-term contract?', a: "No. We work on a per-project basis. You can choose a single project or ongoing consulting. We believe in letting results speak, not contracts." },
        { q: "I don't understand technology at all — can we still work together?", a: "Absolutely. Our services are designed for business owners who aren't tech-savvy. Just tell us your business problem — we'll communicate in language you understand and handle all the technical parts." },
      ],
    },
    contact: {
      prefix: 'Contact Us',
      title1: 'Tell us about your challenges.',
      title2: "We'll tell you if we can help.",
      desc1: "No preparation needed. Just tell us what's giving you the biggest headache right now.",
      desc2: 'Usually respond within 24 hours. Initial consultation is completely free.',
      nameLabel: 'Your Name *',
      emailLabel: 'Your Email *',
      messageLabel: 'What problem do you most want to solve? *',
      submit: 'Book a Free Consultation',
      namePlaceholder: 'John Doe',
      emailPlaceholder: 'john@example.com',
      messagePlaceholder: 'Tell us about your business challenges...',
    },
    footer: {
      copyright: '© 2026 TRIO LAB Ltd. All rights reserved.',
    },
    stats: {
      custom: '100%',
      customLabel: 'Fully Customized',
      customDesc: 'No templates — only bespoke solutions for your business',
      fast: '10×',
      fastLabel: 'Faster Delivery',
      fastDesc: 'AI-powered development dramatically cuts timelines',
    },
  },
  zh: {
    nav: {
      home: '主頁',
      about: '關於我們',
      projects: '過往項目',
      services: '服務',
      contact: '聯絡我們',
    },
    hero: {
      tagline1: '(01) 數碼轉型顧問',
      tagline2: '(02) 產品技術開發',
      tagline3: '(03) 系統自動化',
      founded: '我們成立於',
      year: '2025',
      location: '香港',
      subtitle: '本地數碼轉型顧問',
      company: 'TRIO LAB',
      ltd: 'Ltd',
      desc1: '我們是一支本地年輕技術顧問團隊。',
      desc2: '深入了解你的業務，用 AI 協助你將繁瑣的工作變成自動運作的系統。',
      cta: '立即預約資訊',
    },
    aiEra: {
      prefix: '2026 已經步入 AI 新時代',
      line1: '不是未來的事，是現在每天都在發生，',
      line2: '你的競爭對手，已經在用這些工具了，',
      line3: '每一天不行動，差距就多拉開一點。',
    },
    services: {
      prefix: '我們的服務',
      title1: '你知道要數碼化，但不知從哪裡開始？',
      title2: '我們就是幫本地企業落地',
      title3: 'AI 解決方案的團隊。',
      items: [
        {
          num: '01',
          title: '工作流程自動化',
          desc: '重複性工作正在消耗你團隊最寶貴的時間。我們透過 AI 工具與流程重整，將人操作轉化為自動化系統——從資料整合、內容排程到客戶跟進，全面提升運營效率。',
          tags: ['AI 流程設計', '工作流重整', '系統自動化', '效率提升'],
        },
        {
          num: '02',
          title: '客製化數碼基建系統',
          desc: '我們不套用現成模板。根據你的業務 IP 與品牌定位，從零打造專屬的數碼基建——包括企業網站、後台管理系統、CMS 內容平台，以及品牌數碼資產體系。每一個細節都為你的業務場景而設計。',
          tags: ['品牌數碼資產', 'CMS 系統', '網頁開發', '業務流程整合'],
        },
        {
          num: '03',
          title: '數碼轉型策略諮詢',
          desc: '不確定現有業務如何切入 AI 時代？我們提供全面的數碼轉型路線圖——診斷現有流程痛點、評估 AI 工具適配性、制定分階段落地策略，讓你的轉型有方向、有成本控制、有清晰時間表。',
          tags: ['轉型路線圖', 'AI 適配評估', '流程診斷', '策略規劃'],
        },
        {
          num: '04',
          title: 'AI 工具導入與生態整合',
          desc: 'ChatGPT、Claude、Make、Notion AI——AI 工具生態正快速演進。我們幫你篩選真正適合你業務的工具組合，完成系統串接與團隊培訓，讓 AI 真正成為你工作流的一部分，而不只是裝飾品。',
          tags: ['AI 工具選型', '系統 API 整合', '團隊賦能', '工具生態建立'],
        },
        {
          num: '05',
          title: '品牌 IP 數碼化建設',
          desc: '品牌不只是 Logo。我們協助企業將品牌 IP 轉化為完整的數碼資產體系——從視覺識別系統、數碼內容框架到跨平台品牌呈現，建立具備長期價值的品牌數碼存在感。',
          tags: ['品牌 IP 建設', 'IP 宣傳部署', '內容框架', '視覺識別內容'],
        },
      ],
    },
    process: {
      title: '合作流程',
      subtitle: '我們用清晰的步驟帶你走完整個過程，讓你每一步都清楚發生了什麼。',
      steps: [
        { title: '了解商業模型', desc: '先聊業務、聊痛點，再決定要做什麼。' },
        { title: '設計方案', desc: '根據實際情況設計，不過度複雜——夠用好用就是標準。' },
        { title: '落地執行', desc: '陪你一起跑，確保真的能夠協助商業解決問題，不是交完就不見人。' },
      ],
    },
    whyUs: {
      prefix: '為什麼選我們',
      title: '我們不是來賣方案的，是真正坐下來了解你業務的人。',
      subtitle1: '傳統客製化方案貴、慢、難溝通。',
      subtitle2: 'Trio Lab 用 AI 大幅壓縮時間和成本，讓本地中小企也能擁有屬於自己的數碼方案。',
      points: [
        { num: '01', title: '快速落地', desc: '用 AI 縮短開發週期，幾週內見成果，不是等幾個月。' },
        { num: '02', title: '方案提供', desc: '我們不講術語，每個決定都用你聽得懂的語言解釋清楚。' },
        { num: '03', title: '技術支援', desc: '從了解問題到落地執行，交付後我們繼續在，不是做完就消失。' },
        { num: '04', title: '100% 客製', desc: '沒有模板，沒有現成方案，每個項目都從了解你的困境開始。' },
      ],
    },
    projects: {
      prefix: '過往項目',
      title: '每個項目背後，我們都解決一個真實的業務問題。',
      items: [
        { name: '安心按揭 OnSum', desc: '全港首創 AI 按揭顧問系統', year: '2025' },
        { name: 'HOST LIVING', desc: '香港首個零佣金租屋平台', year: '2025' },
        { name: 'SilkFlow', desc: 'Web3 流動性基建與加密項目打造', year: '2025' },
        { name: 'FindPets.app', desc: '用科技幫毛孩回家', year: '2025' },
        { name: 'Atlantis Echoes', desc: 'AI 高質量 MV 製作與翻唱頻道', year: '2025' },
        { name: 'Soccer Insight Pro', desc: '全 AI 自動化足球資訊 Podcast 頻道', year: '2025' },
      ],
    },
    pricing: {
      prefix: '合作方案',
      title: '數碼轉型不應該只是大企業的事。',
      subtitle1: '傳統客製方案貴、慢、難溝通。',
      subtitle2: 'Trio Lab 專為本地中小企業而設 —— 平價、快速、有人全程跟進。',
      starter: {
        label: '入門方案',
        type: '單次項目',
        desc: '適合需要快速啟動的企業。單次項目，清晰報價，沒有隱藏費用。',
        cta: 'Get Started',
        features: [
          '100% 客製方案，根據你的業務設計',
          '快速落地，幾週內見成果',
          '全程透明溝通，你清楚每一個步驟',
          '設計階段無限修改',
          '交付後 30 天支援',
          '所有檔案和系統完全歸你',
          '系統使用培訓包含在內',
        ],
      },
      retainer: {
        label: '長期顧問方案',
        type: '按需求報價',
        desc: '需要持續優化和長期支援？我們作為你的長期數碼夥伴，隨時回應你的需要。',
        cta: '立即查詢',
        features: [
          '專屬顧問團隊，涵蓋設計、開發、策略',
          '優先回應，通常 24 小時內處理',
          '無限次需求提交',
          '大部分任務 48 小時內完成',
          '每週項目進度更新',
          '靈活彈性，可隨時暫停或調整',
        ],
      },
    },
    beliefs: {
      prefix: '我們相信的事',
      title1: '數碼轉型這四個字聽起來很大',
      title2: '說的其實是一件很具體的事——',
      title3: '讓你把時間花在真正重要的地方。',
      desc1: '我們不是來替你做決定的，是來幫你把想做的事，變成真的可以做到的事。',
      desc2: '成員來自設計、開發、商業分析不同背景，每個項目都深入參與，不外包、不走數。',
      links: [
        { label: '了解我們的團隊', href: '#about' },
        { label: '查看過往項目', href: '#projects' },
        { label: '立即傾談', href: '#contact' },
      ],
    },
    faq: {
      prefix: '常見問題',
      title: '開始之前，你可能想知道這些。',
      subtitle: '有任何問題都可以找我們，我們在正式合作前很樂意先聊清楚。',
      sideTitle: '馬上聯絡？',
      sideDesc: '你的業務問題值得被認真對待。我們先聊聊吧。',
      sideCta: '預約免費諮詢',
      items: [
        { q: '你們提供什麼服務？', a: '我們主要提供四大服務：工作流程診斷與自動化、客製化系統與網頁開發、數碼轉型顧問諮詢，以及 AI 工具導入與整合。每個方案都根據你的業務量身設計。' },
        { q: '你們適合哪類企業？', a: '主要服務香港本地中小企業，特別是有重複性工作流程、希望提升效率、或需要客製化數碼方案但預算有限的公司。行業不限。' },
        { q: '合作流程是怎樣的？', a: '由一次免費的初步諮詢開始。我們先了解你的業務和需求，再提出具體方案和報價。確認後才正式開始，全程透明溝通，你清楚每一個步驟。' },
        { q: '費用大概是多少？', a: '費用因項目規模而異。我們的目標是比傳統方案節省約 50% 的成本。具體報價需在了解你的需求後提供，初步諮詢完全免費。' },
        { q: '需要簽長期合約嗎？', a: '不需要。我們以項目為單位合作，你可以選擇單次項目或持續顧問服務。我們相信用成果說話，而不是靠合約留住客戶。' },
        { q: '我完全不懂技術，可以合作嗎？', a: '完全可以。我們的服務就是為不懂技術的業主而設。你只需要告訴我們你的業務問題，我們負責用你聽得懂的語言溝通，並把技術的部分解決掉。' },
      ],
    },
    contact: {
      prefix: '聯絡我們',
      title1: '說說你的問題？',
      title2: '我們來告訴你能不能幫到你。',
      desc1: '不需要準備什麼，就跟我們說說你現在最頭痛的事。',
      desc2: '通常 24 小時內回覆，初步諮詢完全免費。',
      nameLabel: '你的名字 *',
      emailLabel: '聯絡電郵 *',
      messageLabel: '你最想解決的問題是什麼？ *',
      submit: '預約免費顧問傾談',
      namePlaceholder: '陳大文',
      emailPlaceholder: 'example@email.com',
      messagePlaceholder: '告訴我們你的業務挑戰...',
    },
    footer: {
      copyright: '© 2026 TRIO LAB Ltd. 版權所有。',
    },
    stats: {
      custom: '100%',
      customLabel: '全程客製化',
      customDesc: '沒有模板，只有屬於你商業應用的專屬方案',
      fast: '10×',
      fastLabel: '更快落地',
      fastDesc: '我們利用 AI 驅動，大幅縮短開發時間',
    },
  },
};

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');

  const t = (path) => {
    const keys = path.split('.');
    let val = translations[lang];
    for (const k of keys) {
      val = val?.[k];
    }
    return val || path;
  };

  const toggleLang = () => setLang(lang === 'en' ? 'zh' : 'en');

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}