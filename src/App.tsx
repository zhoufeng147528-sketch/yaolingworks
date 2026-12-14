import { useEffect, useState } from 'react'

const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`

const copy = {
  en: {
    nav: ['Services', 'Expertise', 'About', 'Contact'],
    cta: 'Start a Project',
    eyebrow: 'Design studio · Ji’an, China',
    title: 'We design brands that move people.',
    intro: 'Ji’an Jizhou District Yaoling Design Studio creates clear visual identities, expressive digital experiences and practical brand systems for ambitious businesses.',
    explore: 'Explore our work',
    talk: 'Let’s talk',
    stats: [['08+', 'Years of craft'], ['120+', 'Projects delivered'], ['16', 'Industry sectors']],
    servicesEyebrow: 'What we do',
    servicesTitle: 'Strategy and design, working as one.',
    services: [
      ['01', 'Brand Strategy', 'Positioning, naming, visual direction and complete identity systems built for lasting recognition.'],
      ['02', 'Digital Experience', 'Responsive websites and digital products that combine a distinct point of view with effortless usability.'],
      ['03', 'Design Systems', 'Scalable guidelines and practical toolkits that keep your brand consistent across every touchpoint.'],
    ],
    workEyebrow: 'Selected approach',
    workTitle: 'From first thought to finished form.',
    workText: 'We work closely with founders and teams to turn complex ideas into simple, memorable brand experiences.',
    process: [['Discover', 'Research, insight and a shared brief.'], ['Define', 'A focused strategy and visual direction.'], ['Create', 'Ideas made real across every medium.'], ['Deliver', 'A flexible system ready to grow.']],
    aboutEyebrow: 'About us',
    aboutTitle: 'Small studio. Serious craft.',
    aboutText: 'Based in Jizhou District, Ji’an, we partner with clients across industries to build brands with purpose and visual energy. Our process is thoughtful, collaborative and refreshingly direct.',
    contactEyebrow: 'Have a project?',
    contactTitle: 'Let’s create something remarkable.',
    emailLabel: 'Email us',
    locationLabel: 'Studio',
    location: 'Jizhou District, Ji’an, Jiangxi, China',
    footer: '© 2026 Ji’an Jizhou District Yaoling Design Studio. All rights reserved.',
    privacy: 'Privacy Policy', terms: 'Application Terms',
  },
  zh: {
    nav: ['服务', '专业领域', '关于我们', '联系我们'],
    cta: '开启项目',
    eyebrow: '品牌设计工作室 · 吉安',
    title: '为品牌打造，真正打动人的设计。',
    intro: '吉安市吉州区曜灵设计工作室，专注品牌视觉、数字体验与品牌体系设计，为有远见的企业创造清晰、鲜明且实用的视觉表达。',
    explore: '了解我们的业务', talk: '立即沟通',
    stats: [['08+', '年匠心经验'], ['120+', '项目交付'], ['16', '行业领域']],
    servicesEyebrow: '我们能做什么',
    servicesTitle: '策略与设计，从思考到呈现。',
    services: [
      ['01', '品牌策略', '品牌定位、命名、视觉方向及完整识别系统，为长期辨识度建立坚实基础。'],
      ['02', '数字体验', '响应式网站与数字产品，将独特品牌观点和顺畅的使用体验结合在一起。'],
      ['03', '设计系统', '可持续扩展的视觉规范与实用工具包，确保品牌在各触点保持一致。'],
    ],
    workEyebrow: '合作方式', workTitle: '从最初的想法，到完整的形象。',
    workText: '我们与创始人及团队紧密合作，将复杂概念转化为简单、清晰且令人难忘的品牌体验。',
    process: [['洞察', '研究市场，梳理洞察并确认项目目标。'], ['定义', '建立清晰策略与具有辨识度的视觉方向。'], ['创造', '将创意落地到品牌和多媒体应用中。'], ['交付', '提供灵活可持续的完整品牌体系。']],
    aboutEyebrow: '关于我们', aboutTitle: '小型工作室，认真设计。',
    aboutText: '工作室位于吉州区吉安市，与来自不同行业的客户合作，以目的性与视觉活力打造品牌。我们的流程细致、开放，并始终保持高效直接。',
    contactEyebrow: '有项目想法？', contactTitle: '让我们一起创造有价值的作品。',
    emailLabel: '邮箱联系', locationLabel: '工作室地址', location: '江西省吉安市吉州区',
    footer: '© 2026 吉安市吉州区曜灵设计工作室。保留所有权利。', privacy: '隐私政策', terms: '应用服务条款',
  },
} as const

function Arrow({ direction = 'right' }: { direction?: 'right' | 'down' }) {
  return <svg className={`arrow ${direction}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

function Header({ lang, setLang, c }: { lang: 'en' | 'zh'; setLang: (l: 'en' | 'zh') => void; c: typeof copy.en | typeof copy.zh }) {
  return <header className="nav-shell">
    <a className="brand" href="#top" aria-label="Yaoling Works home">
      <img src={lang === 'en' ? asset('logo-en.svg') : asset('logo-cn.svg')} alt="Yaoling Works" />
    </a>
    <nav aria-label="Primary navigation">
      <a href="#services">{c.nav[0]}</a>
      <a href="#expertise">{c.nav[1]}</a>
      <a href="#about">{c.nav[2]}</a>
      <a href="#contact">{c.nav[3]}</a>
    </nav>
    <div className="nav-actions">
      <div className="lang-switch" aria-label="Language">
        <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        <span>/</span>
        <button className={lang === 'zh' ? 'active' : ''} onClick={() => setLang('zh')}>中文</button>
      </div>
      <a className="nav-cta" href="#contact">{c.cta}<Arrow /></a>
    </div>
  </header>
}

function PolicyPage({ lang, setLang, c, page }: { lang: 'en' | 'zh'; setLang: (l: 'en' | 'zh') => void; c: typeof copy.en | typeof copy.zh; page: 'privacy' | 'terms' }) {
  const privacy = lang === 'en' ? {
    title: 'Privacy Policy', updated: 'Effective date: 14 December 2026',
    intro: 'Ji’an Jizhou District Yaoling Design Studio (“we”, “our”, or “the Studio”) respects your privacy. This policy explains how we handle information received through this website and our communication channels.',
  } : {
    title: '隐私政策', updated: '生效日期：2026 年 12 月 14 日',
    intro: '吉安市吉州区曜灵设计工作室（“我们”或“本工作室”）尊重您的隐私。本政策说明我们通过本网站及沟通渠道处理信息的方式。',
  }
  const termsTitle = lang === 'en' ? 'Application Terms' : '应用服务条款'
  return <main className="policy-page">
    <Header lang={lang} setLang={setLang} c={c} />
    <article>
      <a className="back-link" href="#top">← {lang === 'en' ? 'Back to home' : '返回首页'}</a>
      <p className="policy-kicker">{lang === 'en' ? 'Legal' : '法律条款'}</p>
      <h1>{page === 'privacy' ? privacy.title : termsTitle}</h1>
      <p className="updated">{page === 'privacy' ? privacy.updated : lang === 'en' ? 'Effective date: 14 December 2026' : '生效日期：2026 年 12 月 14 日'}</p>
      {page === 'privacy' ? <>
        <p>{privacy.intro}</p>
        <h2>{lang === 'en' ? 'Information we collect' : '我们收集的信息'}</h2>
        <p>{lang === 'en' ? 'We may receive your name, email address, company, project details and other information you voluntarily provide when you contact us.' : '当您主动联系我们时，我们可能收到您的姓名、电子邮箱、公司、项目需求及您主动提供的其他信息。'}</p>
        <h2>{lang === 'en' ? 'How we use information' : '信息如何使用'}</h2>
        <p>{lang === 'en' ? 'We use submitted information to respond to enquiries, discuss project requirements, provide proposed services, maintain client relationships and meet applicable legal obligations.' : '我们使用所提交的信息回复咨询、沟通项目需求、提供服务方案、维护客户关系并履行适用的法律义务。'}</p>
        <h2>{lang === 'en' ? 'Sharing and retention' : '共享与保留'}</h2>
        <p>{lang === 'en' ? 'We do not sell personal information. We share information only with trusted providers when necessary for delivering a requested service or where required by law. We retain information only for as long as reasonably necessary.' : '我们不会出售个人信息。仅在提供所需服务或法律要求时，我们才会向必要的受托服务方共享信息，并只在合理必要期限内保留数据。'}</p>
      </> : <>
        <p>{lang === 'en' ? 'These Application Terms govern any use of our website, digital applications or design services. By using our services, you agree to these terms.' : '本应用服务条款适用于本网站、数字应用及设计服务。使用我们的服务即表示您同意遵守以下条款。'}</p>
        <h2>{lang === 'en' ? 'Services' : '服务范围'}</h2>
        <p>{lang === 'en' ? 'We provide branding, visual identity, website design and related creative services. Project scope, schedule, fees and deliverables are defined in a separate written proposal or agreement.' : '我们提供品牌、视觉识别、网站设计及相关创意服务。项目范围、周期、费用及交付成果以单独的书面方案或协议为准。'}</p>
        <h2>{lang === 'en' ? 'Client responsibilities' : '客户责任'}</h2>
        <p>{lang === 'en' ? 'Clients must provide accurate information and timely feedback, secure any required permissions for supplied materials, and use delivered work in accordance with the agreed licence.' : '客户应提供准确资料并及时反馈；确保所提供素材已获得必要授权；并根据约定许可使用交付成果。'}</p>
        <h2>{lang === 'en' ? 'Intellectual property' : '知识产权'}</h2>
        <p>{lang === 'en' ? 'Final rights are assigned or licensed according to the written project agreement. Until full payment is received, proposed concepts and unfinished work remain our property.' : '最终权利以项目协议约定为准。在款项支付完毕前，方案、创意及未完成作品的权利归本工作室所有。'}</p>
      </>}
      <h2>{lang === 'en' ? 'Contact' : '联系方式'}</h2>
      <p>{lang === 'en' ? 'For questions, contact:' : '如有疑问，请联系：'} <a href="mailto:zhoufeng147528@gmail.com">zhoufeng147528@gmail.com</a></p>
    </article>
  </main>
}

function App() {
  const [lang, setLang] = useState<'en' | 'zh'>('en')
  const [page, setPage] = useState<'home' | 'privacy' | 'terms'>(() => {
    const hash = window.location.hash
    if (hash.includes('privacy')) return 'privacy'
    if (hash.includes('terms')) return 'terms'
    return 'home'
  })
  const c = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lang === 'en' ? 'Yaoling Works · Design Studio' : '曜灵设计工作室'
  }, [lang])

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash
      setPage(hash.includes('privacy') ? 'privacy' : hash.includes('terms') ? 'terms' : 'home')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (page !== 'home') return <PolicyPage lang={lang} setLang={setLang} c={c} page={page} />

  return <>
    <Header lang={lang} setLang={setLang} c={c} />
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span></span>{c.eyebrow}</p>
          <h1>{c.title}</h1>
          <p className="intro">{c.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#services">{c.explore}<Arrow /></a>
            <a className="text-link" href="#contact">{c.talk}<Arrow /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract brand design">
          <div className="art-grid"></div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="brand-mark">
            <div className="mark-ring"></div><div className="mark-core"></div>
          </div>
          <div className="arrow-sculpture"></div>
          <span className="art-label">Y / W</span>
        </div>
        <div className="stats">
          {c.stats.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading"><p className="eyebrow"><span></span>{c.servicesEyebrow}</p><h2>{c.servicesTitle}</h2></div>
        <div className="service-grid">
          {c.services.map(([number, title, text]) => <article className="service-card" key={number}>
            <div className="card-top"><span>{number}</span><Arrow /></div>
            <h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="expertise section" id="expertise">
        <div className="expertise-visual">
          <div className="poster poster-one"><span>形 / FORM</span></div>
          <div className="poster poster-two"><span>灵 / SPIRIT</span></div>
          <div className="poster-dot"></div>
        </div>
        <div className="expertise-copy">
          <p className="eyebrow light"><span></span>{c.workEyebrow}</p>
          <h2>{c.workTitle}</h2>
          <p>{c.workText}</p>
          <div className="process-list">
            {c.process.map(([title, text], index) => <div key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div><p className="eyebrow"><span></span>{c.aboutEyebrow}</p></div>
        <div><h2>{c.aboutTitle}</h2><p className="about-text">{c.aboutText}</p></div>
        <div className="about-monogram"><img src={lang === 'en' ? asset('logo-en.svg') : asset('logo-cn.svg')} alt={lang === 'en' ? 'Yaoling Works' : '曜灵设计'} /></div>
      </section>

      <section className="contact section" id="contact">
        <div><p className="eyebrow light"><span></span>{c.contactEyebrow}</p><h2>{c.contactTitle}</h2></div>
        <a className="contact-orb" href="mailto:zhoufeng147528@gmail.com" aria-label="Email Yaoling Works"><span>↗</span></a>
        <div className="contact-details">
          <div><span>{c.emailLabel}</span><a href="mailto:zhoufeng147528@gmail.com">zhoufeng147528@gmail.com</a></div>
          <div><span>{c.locationLabel}</span><p>{c.location}</p></div>
        </div>
      </section>
    </main>

    <footer>
      <a className="footer-brand" href="#top"><img src={lang === 'en' ? asset('logo-en.svg') : asset('logo-cn.svg')} alt="Yaoling Works" /></a>
      <p>{c.footer}</p>
      <div className="footer-links"><a href="#privacy">{c.privacy}</a><a href="#terms">{c.terms}</a></div>
    </footer>
  </>
}

export default App
