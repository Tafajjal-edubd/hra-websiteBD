import Link from 'next/link'

const stats = [
  { num: '5+', label: 'Training Programs' },
  { num: '200+', label: 'Researchers Trained' },
  { num: '10+', label: 'Expert Facilitators' },
  { num: '100%', label: 'Practical Focus' },
]

const courses = [
  {
    id: 1, code: 'STAT-01',
    title: 'Statistical Analysis with SPSS',
    duration: '6 Sessions', fee: '2,000',
    color: '#1a5276', bg: '#d6e8f7',
    desc: 'Master IBM SPSS for complete health data analysis — from data management and descriptive statistics through regression modelling and publication-ready output.',
    topics: ['Data Management & Cleaning', 'Descriptive Statistics', 'Hypothesis Testing', 'Linear & Logistic Regression'],
  },
  {
    id: 2, code: 'STAT-02',
    title: 'Statistical Analysis with R Programming',
    duration: '6 Sessions', fee: '2,000',
    color: '#215732', bg: '#d4edda',
    desc: 'Learn R and RStudio for reproducible statistical computing — from data wrangling with tidyverse to advanced ggplot2 visualizations and regression models.',
    topics: ['R & RStudio Setup', 'Data Wrangling (dplyr)', 'ggplot2 Visualization', 'Logistic & Poisson Regression'],
  },
  {
    id: 3, code: 'WRITE-01',
    title: 'Research Writing to Publication (Quantitative)',
    duration: '6 Sessions', fee: '2,000',
    color: '#6b2737', bg: '#f7dde2',
    desc: 'Write and submit quantitative health manuscripts following IMRaD structure, STROBE/CONSORT reporting guidelines, journal selection, and peer review navigation.',
    topics: ['IMRaD Format', 'STROBE / CONSORT / PRISMA', 'Journal Selection', 'Peer Review Response'],
  },
  {
    id: 4, code: 'WRITE-02',
    title: 'Research Writing to Publication (Qualitative)',
    duration: '6 Sessions', fee: '2,000',
    color: '#7d4e12', bg: '#fde9cc',
    desc: 'Write rigorous qualitative health manuscripts — thematic analysis presentation, COREQ/SRQR reporting, reflexivity, and navigating qualitative peer review.',
    topics: ['Qualitative Manuscript Structure', 'COREQ / SRQR Guidelines', 'Thematic Analysis Writing', 'Rigour & Reflexivity'],
  },
  {
    id: 5, code: 'PROP-01',
    title: 'How to Write a Research Proposal',
    duration: '2 Sessions', fee: '500',
    color: '#4a235a', bg: '#ead5f5',
    desc: 'Craft a compelling, fundable research proposal: problem statement, PICO framework, methodology, budget planning, and ethical clearance documentation.',
    topics: ['Problem Statement & Rationale', 'PICO Framework', 'Study Design & Methodology', 'Ethics & Budget'],
  },
]

const domains = [
  'Public Health', 'Biostatistics', 'Epidemiology', 'Nursing Science',
  'Nutrition', 'Psychology', 'Behavioral Science', 'Health Economics',
  'Environmental Health', 'Community Health',
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden flex items-center"
        style={{
          background: 'linear-gradient(135deg, #061523 0%, #0c2a3a 50%, #073a3e 100%)',
          minHeight: '90vh',
        }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg,rgba(255,255,255,.03) 0 1px,transparent 1px 72px),repeating-linear-gradient(0deg,rgba(255,255,255,.03) 0 1px,transparent 1px 72px)',
          }}
        />
        {/* Glow */}
        <div
          className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(13,115,119,.2) 0%,transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 py-24 w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-6 border"
              style={{
                color: '#c9a84c',
                borderColor: 'rgba(201,168,76,.35)',
                background: 'rgba(201,168,76,.08)',
              }}
            >
              Research · Training · Supervision
            </span>
            <h1
              className="text-white mb-5 animate-fade-up"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(30px,5vw,54px)',
                fontWeight: 900,
                lineHeight: 1.1,
              }}
            >
              Building Capacity for{' '}
              <span style={{ color: '#c9a84c' }}>Evidence-Based</span>{' '}
              Health Research
            </h1>
            <p
              className="text-lg mb-8 max-w-xl animate-fade-up-2"
              style={{ color: 'rgba(255,255,255,.72)', lineHeight: 1.8 }}
            >
              Health Research Academy, Bangladesh — a private research and training organization
              delivering expert-led courses in SPSS, R Programming, and scientific manuscript writing
              for public health, nursing, epidemiology, and allied disciplines.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-3">
              <Link
                href="/courses"
                className="px-7 py-3.5 rounded-lg font-semibold text-white transition-all hover:opacity-90 hover:shadow-xl"
                style={{ background: '#0d7377' }}
              >
                Explore Courses
              </Link>
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-lg font-semibold border transition-all hover:bg-white/5"
                style={{ color: '#c9a84c', borderColor: 'rgba(201,168,76,.45)' }}
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Stats grid */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-6 border"
                style={{
                  background: 'rgba(255,255,255,.05)',
                  borderColor: 'rgba(255,255,255,.1)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div
                  className="text-4xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#c9a84c' }}
                >
                  {s.num}
                </div>
                <div className="text-sm font-medium" style={{ color: 'rgba(255,255,255,.6)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 56L1440 56L1440 28C1080 56 360 0 0 28Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── DOMAIN CHIPS ── */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <p
            className="text-center text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ color: '#0d7377' }}
          >
            Serving Researchers Across Health Disciplines
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {domains.map((d) => (
              <span
                key={d}
                className="px-3 py-1.5 rounded-full text-sm border font-medium"
                style={{ borderColor: '#0d7377', color: '#0d7377', background: '#f0fafa' }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section className="py-20" style={{ background: '#f8f5f0' }}>
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: '#0d7377' }}
            >
              Who We Are
            </p>
            <h2
              className="text-3xl font-bold mb-5 section-underline"
              style={{ fontFamily: 'Playfair Display, serif', color: '#0c1a2e' }}
            >
              Health Research Academy, Bangladesh
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Health Research Academy (HRA) is a private research and training organization based in
              Dhaka, Bangladesh. Our mission is to conduct{' '}
              <strong>ethical, high-quality research</strong> in public health, mental health, and
              social sciences — while building capacity through structured, practical training programs.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              With a dedicated team of qualitative and quantitative researchers, data analysts, and
              experienced field personnel, HRA is equipped to conduct any type of research — from
              community surveys to systematic reviews — and deliver rigorous capacity-building programs.
            </p>
            <ul className="space-y-2 mb-8">
              {[
                'Ethical research in public & mental health',
                'Capacity-building for junior–mid level researchers',
                'National & international research collaboration',
                'Evidence-based policy and practice support',
                'Psychology & behavioral science domain',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-gray-700">
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                    style={{ background: '#0d7377' }}
                  >
                    ✓
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90"
              style={{ background: '#0d7377' }}
            >
              Learn More About HRA →
            </Link>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: '🔬',
                title: 'Research',
                desc: 'Rigorous quantitative and qualitative research in public health, mental health, and social sciences across Bangladesh.',
              },
              {
                icon: '🎓',
                title: 'Training',
                desc: 'Structured, practical training programs for junior and mid-level researchers, students, and development professionals.',
              },
              {
                icon: '🧭',
                title: 'Supervision',
                desc: 'Academic and professional supervision to support evidence-based research from design through to publication.',
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-xl p-6 border flex gap-4 hover:shadow-md transition-shadow"
                style={{ borderColor: '#e2ddd6' }}
              >
                <div className="text-3xl flex-shrink-0">{v.icon}</div>
                <div>
                  <h4
                    className="font-bold text-base mb-1"
                    style={{ color: '#0c1a2e', fontFamily: 'Playfair Display, serif' }}
                  >
                    {v.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#0d7377' }}>
              Current Programs
            </p>
            <h2
              className="text-3xl font-bold mb-3"
              style={{ fontFamily: 'Playfair Display, serif', color: '#0c1a2e' }}
            >
              Training Courses
            </h2>
            <div className="w-12 h-1 rounded-full mx-auto mb-5" style={{ background: '#0d7377' }} />
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              Virtual, instructor-led courses designed for health researchers — no prior software experience required.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border overflow-hidden flex flex-col hover:shadow-lg transition-all hover:-translate-y-1"
                style={{ borderColor: '#e2ddd6' }}
              >
                <div className="h-1.5" style={{ background: c.color }} />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-bold tracking-widest uppercase px-2.5 py-1 rounded"
                      style={{ background: c.bg, color: c.color }}
                    >
                      {c.code}
                    </span>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: '#f0fafa', color: '#0d7377' }}
                    >
                      {c.duration}
                    </span>
                  </div>
                  <h3
                    className="font-bold text-base mb-3 leading-snug"
                    style={{ color: '#0c1a2e', fontFamily: 'Playfair Display, serif' }}
                  >
                    {c.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{c.desc}</p>
                  <ul className="space-y-1 mb-5">
                    {c.topics.map((t) => (
                      <li key={t} className="text-xs text-gray-500 flex items-center gap-2">
                        <span style={{ color: '#0d7377' }}>›</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div
                    className="flex items-center justify-between pt-4 border-t"
                    style={{ borderColor: '#f0ece5' }}
                  >
                    <span className="font-bold text-base" style={{ color: '#0d7377' }}>
                      ৳ {c.fee} BDT
                    </span>
                    <Link
                      href="/courses"
                      className="text-sm font-semibold px-4 py-2 rounded-lg text-white transition-all hover:opacity-90"
                      style={{ background: c.color }}
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-white hover:opacity-90 transition-all hover:shadow-lg"
              style={{ background: '#0d7377' }}
            >
              View All Courses & Full Curriculum →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg,#0d7377,#073a3e)' }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Ready to Advance Your Research Career?
          </h2>
          <p className="mb-8 text-base" style={{ color: 'rgba(255,255,255,.75)' }}>
            Join health researchers, nurses, epidemiologists, and development practitioners who have
            built analytical and publishing skills with HRA.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="px-8 py-3.5 rounded-lg font-semibold text-white hover:opacity-90 transition-all"
              style={{ background: '#c9a84c' }}
            >
              Browse Courses
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-lg font-semibold border-2 text-white hover:bg-white/10 transition-all"
              style={{ borderColor: 'rgba(255,255,255,.4)' }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
