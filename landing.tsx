// @ts-nocheck
'use client'
import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// ── Tokens (brand palette) ────────────────────────────────────────────────────
const C = {
  deep:    '#0F424D',   // REGAL
  mid:     '#377585',   // LAGOON
  orange:  '#F26430',   // CORAL — CTAs only
  orangeH: '#D4561F',   // CORAL hover
  white:   '#FFFFFF',
  offWhite:'#FAF8EF',   // IVORY
  azure:   '#A0D4D6',   // AZURE
  midnight:'#0D3158',   // MIDNIGHT
  sterling:'#DBD7D6',   // STERLING
  border:  'rgba(15,66,77,0.12)',
  muted:   'rgba(15,66,77,0.48)',
}

// ── Motion presets ─────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true, margin: '-60px' },
  transition:{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay },
})

const stagger = {
  initial:   {},
  whileInView: {},
  viewport:  { once: true, margin: '-60px' },
  transition:{ staggerChildren: 0.08 },
}

const cardChild = {
  initial:   { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true },
  transition:{ duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

// ── Inline SVG icons ───────────────────────────────────────────────────────────
const s = { fill:'none', stroke:'currentColor', strokeWidth:1.6, strokeLinecap:'round' as const, strokeLinejoin:'round' as const }
const IcoKitchen  = () => <svg viewBox="0 0 24 24" width="26" height="26" {...s}><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M8 3v18M2 9h6M2 15h6"/><circle cx="16" cy="9" r="2"/><rect x="13" y="14" width="6" height="4" rx="1"/></svg>
const IcoDesk     = () => <svg viewBox="0 0 24 24" width="26" height="26" {...s}><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4M6 9h.01M10 9h5"/></svg>
const IcoSofa     = () => <svg viewBox="0 0 24 24" width="26" height="26" {...s}><path d="M3 10V7a1 1 0 011-1h16a1 1 0 011 1v3"/><path d="M3 10a2 2 0 00-2 2v4h22v-4a2 2 0 00-2-2H3z"/><path d="M1 16v2M23 16v2M7 10v6M17 10v6"/></svg>
const IcoPet      = () => <svg viewBox="0 0 24 24" width="26" height="26" {...s}><path d="M12 14c-4 0-6 2-6 4h12c0-2-2-4-6-4z"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="7" r="2"/><circle cx="6" cy="11" r="1.5"/><circle cx="18" cy="11" r="1.5"/></svg>
const IcoKey      = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6M15.5 7.5l2 2M18 5l2 2"/></svg>
const IcoCal      = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
const IcoPct      = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
const IcoBldg     = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><rect x="3" y="3" width="8" height="18"/><rect x="13" y="8" width="8" height="13"/><path d="M6 7h2M6 11h2M6 15h2M16 12h2M16 16h2"/></svg>
const IcoTrend    = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
const IcoFloor    = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><rect x="2" y="2" width="20" height="20" rx="1"/><path d="M2 9h20M9 9v13M14 2v7"/></svg>
const IcoArr      = () => <svg viewBox="0 0 24 24" width="15" height="15" {...s} style={{display:'inline',marginLeft:6}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const IcoCaret    = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><polyline points="6 9 12 15 18 9"/></svg>
const IcoMenu     = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
const IcoX        = () => <svg viewBox="0 0 24 24" width="22" height="22" {...s}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
const IcoCheck    = () => <svg viewBox="0 0 24 24" width="11" height="11" {...s} strokeWidth={2.5}><polyline points="20 6 9 17 4 12"/></svg>
const IcoTw       = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
const IcoIg       = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
const IcoLi       = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>

// ── Shared button styles ───────────────────────────────────────────────────────
const btnPrimary: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center',
  fontFamily: "'roca',sans-serif", fontSize: 14, fontWeight: 700,
  padding: '13px 28px', borderRadius: 100,
  backgroundColor: C.orange, color: C.white,
  textDecoration: 'none', border: 'none', cursor: 'pointer',
}
const btnOutline: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center',
  fontFamily: "'roca',sans-serif", fontSize: 14, fontWeight: 600,
  padding: '12px 26px', borderRadius: 100,
  backgroundColor: 'transparent', color: C.deep,
  textDecoration: 'none', border: `1.5px solid ${C.deep}`, cursor: 'pointer',
}

// ── Label pill ─────────────────────────────────────────────────────────────────
function Label({ children }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
      <div style={{ width: 20, height: 1.5, backgroundColor: C.orange }} />
      <span style={{ fontFamily: "'roca',sans-serif", fontSize: 11, fontWeight: 700, color: C.orange, letterSpacing: '0.13em', textTransform: 'uppercase' }}>{children}</span>
    </div>
  )
}

// ── Nav ────────────────────────────────────────────────────────────────────────
function Nav({ onEnquiry }: { onEnquiry: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  const links = [
    { l: 'The Opportunity', href: '#the-opportunity' },
    { l: 'Amenities',       href: '#amenities' },
    { l: 'FAQ',             href: '#faq' },
    { l: 'Contact',         href: '#contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -72 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : C.white,
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: `1px solid ${C.border}`,
          transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
          boxShadow: scrolled ? '0 2px 20px rgba(15,66,77,0.07)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="/S6P LOGO_color.svg" alt="Studio 6 Plus" className="s6-logo" style={{ height: 60, width: 'auto', display: 'block' }} />
          </a>

          <div className="s6-desktop" style={{ gap: 28 }}>
            {links.map(({ l, href }) => (
              <a key={l} href={href}
                style={{ fontFamily: "'roca',sans-serif", fontSize: 13, fontWeight: 500, color: C.muted, textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = C.deep)}
                onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
              >{l}</a>
            ))}
          </div>

          <div className="s6-desktop" style={{ gap: 10 }}>
            <motion.button onClick={onEnquiry} style={{ ...btnPrimary, fontSize: 13, padding: '10px 20px' }}
              whileHover={{ backgroundColor: C.orangeH }} transition={{ duration: 0.18 }}
            >Franchise Inquiry</motion.button>
          </div>

          <button className="s6-mobile" onClick={() => setOpen(true)} aria-label="Open menu"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.deep, padding: 4 }}><IcoMenu /></button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,66,77,0.25)', zIndex: 1001, backdropFilter: 'blur(4px)' }} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 280, backgroundColor: C.white, zIndex: 1002, padding: 24, display: 'flex', flexDirection: 'column', borderLeft: `1px solid ${C.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                <img src="/S6P LOGO_color.svg" alt="Studio 6 Plus" style={{ height: 36, width: 'auto', display: 'block' }} />
                <button onClick={() => setOpen(false)} aria-label="Close" style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.mid }}><IcoX /></button>
              </div>
              {links.map(({ l, href }, i) => (
                <motion.a key={l} href={href} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 + 0.1 }}
                  style={{ fontFamily: "'roca',sans-serif", fontSize: 16, fontWeight: 500, color: C.deep, textDecoration: 'none', padding: '13px 0', borderBottom: `1px solid ${C.border}` }}
                >{l}</motion.a>
              ))}
              <div style={{ marginTop: 'auto' }}>
                <button onClick={() => { setOpen(false); onEnquiry() }} style={{ ...btnPrimary, justifyContent: 'center', width: '100%' }}>Franchise Inquiry</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Hero ───────────────────────────────────────────────────────────────────────
function Hero({ onEnquiry }: { onEnquiry: () => void }) {
  return (
    <section className="s6-hero" style={{ backgroundColor: C.white, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '160px 24px 80px', minHeight: '90vh', position: 'relative', overflow: 'hidden' }}>
      {/* Video background */}
      <video
        autoPlay muted loop playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
        src="/hero.mp4"
      />
      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15,66,77,0.62)', zIndex: 0 }} />
      <div style={{ maxWidth: 720, position: 'relative', zIndex: 1 }}>
        {/* Eyebrow */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22,1,0.36,1], delay: 0.1 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <div style={{ width: 20, height: 1.5, backgroundColor: C.orange }} />
          <span style={{ fontFamily: "'roca',sans-serif", fontSize: 11, fontWeight: 700, color: C.orange, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Studio 6 Plus</span>
          <div style={{ width: 20, height: 1.5, backgroundColor: C.orange }} />
        </motion.div>

        {/* H1 */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22,1,0.36,1], delay: 0.2 }}
          style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(30px, 4.5vw, 60px)', fontWeight: 700, lineHeight: 1.08, color: C.white, margin: '0 0 32px', letterSpacing: '-0.02em' }}>
          America's friendliest extended-stay hotel.<br />And one of its most investable.
        </motion.h1>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22,1,0.36,1], delay: 0.46 }}
          style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <motion.button onClick={onEnquiry} style={{ ...btnPrimary, fontSize: 14, padding: '12px 28px', boxShadow: '0 6px 20px rgba(242,100,48,0.38)' }}
            whileHover={{ backgroundColor: C.orangeH, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.18 }}
          >Submit Franchise Inquiry <IcoArr /></motion.button>
          <motion.a href="#for-partners" style={{ ...btnOutline, fontSize: 14, padding: '11px 26px', color: C.white, borderColor: 'rgba(255,255,255,0.55)' }}
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.15)', borderColor: C.white }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.18 }}
          >View Investment Case</motion.a>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65, duration: 0.55 }}
        style={{ display: 'flex', marginTop: 48, borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 28, flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: 560, position: 'relative', zIndex: 1 }}>
        {[['4.6 / 5', 'Guest rating, avg.']].map(([v, l], i) => (
          <div key={l} style={{ flex: '1 1 120px', textAlign: 'center', padding: '0 24px' }}>
            <div style={{ fontFamily: "'roca',sans-serif", fontSize: 22, fontWeight: 700, color: C.white, lineHeight: 1 }}>{v}</div>
            <div style={{ fontFamily: "'roca',sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 5, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{l}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll caret */}
      <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        style={{ position: 'absolute', bottom: 28, color: 'rgba(255,255,255,0.4)' }}>
        <IcoCaret />
      </motion.div>
    </section>
  )
}

// ── Amenity Cards (editorial photo style) ─────────────────────────────────────
function AmenityCards() {
  const cards = [
    {
      category: 'Kitchen and Dining',
      title: 'A full kitchen in every studio.',
      desc: 'Full-size fridge, stovetop, microwave, cookware. Guests who cook stay longer — and book direct, again.',
      img: '/image (1) 2.jpg',
    },
    {
      category: 'Workspace',
      title: 'Built for the 30-to-90-day workforce.',
      desc: 'Ergonomic desk, high-back chair, 100 Mbps WiFi on every floor. Designed around the guest who\'s here for the project, not the weekend.',
      img: '/image (2) 1.png',
    },
    {
      category: 'Living Space',
      title: 'Residential, not transactional.',
      desc: 'Separate living and sleeping zones, averaging 420 sq ft. Guests who feel at home extend. Extended guests lift your occupancy curve.',
      img: '/image (4).png',
    },
    {
      category: 'Investor Returns',
      title: 'A model built for margin.',
      desc: '76% of floor area is revenue-generating. Extended stays cut operating costs, turnover, and service load — and lift RevPAR from day one.',
      img: '/image (3).png',
    },
  ]
  return (
    <section id="amenities" className="s6-section" style={{ backgroundColor: C.white, padding: '96px 24px', borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <motion.div {...fadeUp(0)}><Label>Studio Amenities</Label></motion.div>
          <motion.h2 {...fadeUp(0.06)} style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(28px, 4vw, 50px)', fontWeight: 700, color: C.deep, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
            Amenities that earn<br /><em style={{ color: C.mid }}>longer stays.</em>
          </motion.h2>
          <motion.p {...fadeUp(0.12)} style={{ fontFamily: "'roca',sans-serif", fontSize: 16, color: C.muted, maxWidth: 460, margin: '0 auto' }}>
            Every feature is engineered to lift length-of-stay and cut turnover — the two levers operators actually control.
          </motion.p>
        </div>

        <motion.div {...stagger} className="s6-amenity-grid">
          {cards.map(({ category, title, desc, img }) => (
            <motion.div key={title} variants={cardChild} style={{ cursor: 'default' }}>
              {/* Photo */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                style={{ width: '100%', aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden', marginBottom: 24, backgroundColor: C.offWhite }}
              >
                <img
                  src={img}
                  alt={title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </motion.div>
              {/* Text */}
              <div style={{ fontFamily: "'roca',sans-serif", fontSize: 11, fontWeight: 700, color: C.muted, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>{category}</div>
              <h3 style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(20px, 2.2vw, 28px)', fontWeight: 700, color: C.deep, margin: '0 0 12px', lineHeight: 1.2, letterSpacing: '-0.01em' }}>{title}</h3>
              <p style={{ fontFamily: "'roca',sans-serif", fontSize: 15, lineHeight: 1.7, color: C.muted, margin: 0, maxWidth: 420 }}>{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Stat counter ───────────────────────────────────────────────────────────────
function CountUp({ target, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let c = 0
    const step = target / (1600 / 16)
    const t = setInterval(() => { c += step; if (c >= target) { setCount(target); clearInterval(t) } else setCount(Math.floor(c)) }, 16)
    return () => clearInterval(t)
  }, [inView, target])
  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

// ── Stats Section ──────────────────────────────────────────────────────────────
function StatsSection() {
  const stats = [
    { Ico: IcoPct,   value: 76,  suffix: '%',   label: 'Revenue-generating floor area', note: 'Highest in the franchise segment' },
    { Ico: IcoKey,   value: 100, suffix: '%',   label: 'Digital check-in',              note: 'No front desk. Lower staffing load.' },
    { Ico: IcoTrend, value: 6,   suffix: '×',   label: 'Lower guest turnover',          note: 'vs. transient hotels' },
    { Ico: IcoFloor, value: 2,   suffix: '.1B', label: 'Extended-stay market',          note: 'Growing 8% YoY, outpacing transient', prefix: '$' },
  ]
  return (
    <section id="for-partners" className="s6-section" style={{ backgroundColor: C.white, padding: '100px 24px', borderTop: `1px solid ${C.border}`, textAlign: 'center' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <motion.div {...fadeUp(0)}><Label>Investment Case</Label></motion.div>
        <motion.h2 {...fadeUp(0.06)} style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(28px, 4vw, 50px)', fontWeight: 700, color: C.deep, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
          Built for returns,<br /><em style={{ color: C.mid }}>not just reservations.</em>
        </motion.h2>
        <motion.p {...fadeUp(0.12)} style={{ fontFamily: "'roca',sans-serif", fontSize: 16, color: C.muted, maxWidth: 440, margin: '0 auto 56px' }}>
          Extended-stay outperforms transient hotels on every metric that actually moves the P&L.
        </motion.p>

        <motion.div {...stagger} className="s6-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {stats.map(({ Ico, value, suffix, prefix, label, note }) => (
            <motion.div key={label} variants={cardChild}
              whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(15,66,77,0.09)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              style={{ padding: '40px 28px', backgroundColor: C.white, border: `1px solid ${C.border}`, borderRadius: 16, textAlign: 'center', cursor: 'default', boxShadow: '0 2px 8px rgba(15,66,77,0.04)' }}>
              <div style={{ color: C.orange, display: 'flex', justifyContent: 'center', marginBottom: 16 }}><Ico /></div>
              <div style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(36px, 3.5vw, 52px)', fontWeight: 700, color: C.deep, lineHeight: 1, marginBottom: 10 }}>
                <CountUp target={value} suffix={suffix} prefix={prefix} />
              </div>
              <div style={{ fontFamily: "'roca',sans-serif", fontSize: 13, fontWeight: 600, color: C.deep, marginBottom: 5 }}>{label}</div>
              <div style={{ fontFamily: "'roca',sans-serif", fontSize: 12, color: C.orange }}>{note}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Investment Thesis ──────────────────────────────────────────────────────────
function InvestmentThesis({ onEnquiry }: { onEnquiry: () => void }) {
  const points = [
    { n: '01', title: 'Purpose-built revenue model',      body: '76% of total floor area is guestrooms — more revenue-generating square footage than any transient hotel format.' },
    { n: '02', title: 'Lower operating costs',            body: 'Digital key check-in removes the front desk. Longer stays mean fewer turnovers, fewer service calls, leaner staffing.' },
    { n: '03', title: 'Resilient demand segment',         body: 'Workforce housing, corporate relocation, healthcare staffing — structural demand that holds up when leisure doesn\'t.' },
    { n: '04', title: 'G6 Hospitality operating platform',body: 'Procurement scale. National marketing. A franchise support team with a proven conversion playbook.' },
    { n: '05', title: 'Six decades of the "6"',           body: 'The "6" has been on American roadsides since 1962 — one of the most recognised names in US hospitality, carried by one of the most recognised taglines in US advertising. Studio 6 Plus inherits that recall, trust, and signage equity from day one. No brand-build required.' },
    { n: '06', title: 'A demand engine, not just a flag', body: 'G6 Rewards puts millions of active members in your pipeline. Cross-bookings from the wider Motel 6 and Studio 6 network feed pre-qualified extended-stay demand — guests who already know the brand, already trust the price, and are now staying longer.' },
  ]
  return (
    <section id="the-opportunity" className="s6-section" style={{ backgroundColor: C.offWhite, padding: '96px 24px', borderTop: `1px solid ${C.border}` }}>
      <div className="s6-opportunity-grid" style={{ maxWidth: 1160, margin: '0 auto' }}>
        {/* Left: sticky heading */}
        <div className="s6-sticky" style={{ position: 'sticky', top: 96 }}>
          <motion.div {...fadeUp(0)}><Label>The Opportunity</Label></motion.div>
          <motion.h2 {...fadeUp(0.06)} style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 700, color: C.deep, margin: '0 0 20px', lineHeight: 1.12, letterSpacing: '-0.02em' }}>
            Demand is outpacing supply.<br /><em style={{ color: C.mid }}>The 6 Plus is built to capture it.</em>
          </motion.h2>
          <motion.p {...fadeUp(0.12)} style={{ fontFamily: "'roca',sans-serif", fontSize: 16, lineHeight: 1.72, color: C.muted, margin: '0 0 32px', maxWidth: 400 }}>
            Studio 6 Plus is the purpose-built extended-stay franchise — backed by six decades of brand equity, America's most-recognised roadside name, and the full G6 Hospitality system.
          </motion.p>
          <motion.div {...fadeUp(0.18)} style={{ display: 'flex' }}>
            <motion.button onClick={onEnquiry} style={{ ...btnPrimary }}
              whileHover={{ backgroundColor: C.orangeH, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.18 }}>
              Submit Franchise Inquiry <IcoArr />
            </motion.button>
          </motion.div>
        </div>
        {/* Right: numbered points */}
        <motion.div {...stagger} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {points.map(({ n, title, body }, i) => (
            <motion.div key={n} variants={cardChild}
              style={{ padding: '28px 0', borderBottom: `1px solid ${C.border}`, display: 'flex', gap: 24, alignItems: 'flex-start' }}>
              <div style={{ fontFamily: "'roca',sans-serif", fontSize: 13, fontWeight: 700, color: C.orange, minWidth: 28, paddingTop: 3, letterSpacing: '0.04em' }}>{n}</div>
              <div>
                <div style={{ fontFamily: "'roca',sans-serif", fontSize: 16, fontWeight: 700, color: C.deep, marginBottom: 8 }}>{title}</div>
                <div style={{ fontFamily: "'roca',sans-serif", fontSize: 14, lineHeight: 1.68, color: C.muted }}>{body}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── US States ─────────────────────────────────────────────────────────────────
const US_STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
  'Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa',
  'Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan',
  'Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire',
  'New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio',
  'Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota',
  'Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming','Washington D.C.',
]

// ── Enquiry Form (shared inner + section wrapper) ──────────────────────────────
function LocationDropdown({ value, onChange, inputStyle, labelStyle }) {
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const filtered = value.trim() === ''
    ? US_STATES
    : US_STATES.filter(s => s.toLowerCase().includes(value.toLowerCase()))

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <label style={labelStyle}>Location *</label>
      <input
        required
        style={{ ...inputStyle, borderColor: focused ? C.orange : C.border }}
        placeholder="e.g. Dallas, TX"
        value={value}
        onFocus={() => { setFocused(true); setOpen(true) }}
        onBlur={() => setFocused(false)}
        onChange={e => { onChange(e.target.value); setOpen(true) }}
      />
      {open && filtered.length > 0 && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 50,
          backgroundColor: C.white, border: `1px solid ${C.border}`, borderRadius: 10,
          boxShadow: '0 8px 24px rgba(15,66,77,0.10)', maxHeight: 220, overflowY: 'auto',
        }}>
          {filtered.map(s => (
            <div key={s}
              onMouseDown={e => { e.preventDefault(); onChange(s); setOpen(false) }}
              style={{
                fontFamily: "'roca',sans-serif", fontSize: 14, color: C.deep,
                padding: '10px 16px', cursor: 'pointer',
                backgroundColor: s === value ? 'rgba(15,66,77,0.06)' : 'transparent',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(15,66,77,0.06)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = s === value ? 'rgba(15,66,77,0.06)' : 'transparent')}
            >{s}</div>
          ))}
        </div>
      )}
    </div>
  )
}

function EnquiryFormInner() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const inputStyle: React.CSSProperties = {
    width: '100%', fontFamily: "'roca',sans-serif", fontSize: 14, color: C.deep,
    backgroundColor: C.white, border: `1px solid ${C.border}`, borderRadius: 10,
    padding: '13px 16px', outline: 'none', transition: 'border-color 0.18s',
  }
  const labelStyle: React.CSSProperties = {
    fontFamily: "'roca',sans-serif", fontSize: 12, fontWeight: 700, color: C.deep,
    letterSpacing: '0.08em', textTransform: 'uppercase' as const, display: 'block', marginBottom: 7,
  }

  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxdNk1uINV5TS5xGeOuZzowHpElnGM8rutrZOsNUOZ4j7WFl_ciYiiRXs82vVxd54emew/exec'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(form),
      })
    } catch (_) {}
    setLoading(false)
    setSubmitted(true)
  }

  const focusBorder = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.currentTarget.style.borderColor = C.orange)
  const blurBorder = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.currentTarget.style.borderColor = C.border)

  if (submitted) return (
    <div style={{ textAlign: 'center', padding: '32px 0' }}>
      <div style={{ width: 56, height: 56, borderRadius: '50%', backgroundColor: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: C.white }}>
        <IcoCheck />
      </div>
      <h3 style={{ fontFamily: "'roca',sans-serif", fontSize: 26, fontWeight: 700, color: C.deep, margin: '0 0 10px' }}>Enquiry received</h3>
      <p style={{ fontFamily: "'roca',sans-serif", fontSize: 15, color: C.muted, margin: 0 }}>We will be in touch within 2 business days.</p>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="s6-form-row">
        <div>
          <label style={labelStyle}>Full Name *</label>
          <input required style={inputStyle} placeholder="Jane Smith" value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            onFocus={focusBorder} onBlur={blurBorder} />
        </div>
        <div>
          <label style={labelStyle}>Email Address *</label>
          <input required type="email" style={inputStyle} placeholder="jane@example.com" value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            onFocus={focusBorder} onBlur={blurBorder} />
        </div>
      </div>
      <div className="s6-form-row">
        <div>
          <label style={labelStyle}>Phone</label>
          <input type="tel" style={inputStyle} placeholder="+1 (555) 000-0000" value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            onFocus={focusBorder} onBlur={blurBorder} />
        </div>
        <LocationDropdown value={form.location}
          onChange={(v: string) => setForm(f => ({ ...f, location: v }))}
          inputStyle={inputStyle} labelStyle={labelStyle} />
      </div>
      <div>
        <label style={labelStyle}>Message</label>
        <textarea rows={4} style={{ ...inputStyle, resize: 'vertical' as const, minHeight: 110 }}
          placeholder="Tell us about your investment goals or any questions you have."
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          onFocus={focusBorder} onBlur={blurBorder} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <motion.button type="submit" disabled={loading}
          style={{ ...btnPrimary, fontSize: 15, padding: '14px 36px', opacity: loading ? 0.75 : 1, boxShadow: '0 6px 20px rgba(242,100,48,0.28)' }}
          whileHover={{ backgroundColor: C.orangeH, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.18 }}>
          {loading ? 'Sending…' : <>Submit Enquiry <IcoArr /></>}
        </motion.button>
      </div>
    </form>
  )
}

function EnquiryForm() {
  return (
    <section id="contact" className="s6-section" style={{ backgroundColor: C.offWhite, padding: '96px 24px', borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <motion.div {...fadeUp(0)} style={{ textAlign: 'center', marginBottom: 48 }}>
          <Label>Get in Touch</Label>
          <h2 style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 700, color: C.deep, margin: '0 0 12px', letterSpacing: '-0.02em', lineHeight: 1.12 }}>
            Talk to our franchise team.
          </h2>
          <p style={{ fontFamily: "'roca',sans-serif", fontSize: 16, color: C.muted, margin: 0 }}>
            We respond within two business days.
          </p>
        </motion.div>
        <motion.div {...fadeUp(0.1)} className="s6-modal-pad" style={{ backgroundColor: C.white, borderRadius: 20, border: `1px solid ${C.border}`, boxShadow: '0 4px 24px rgba(15,66,77,0.06)' }}>
          <EnquiryFormInner />
        </motion.div>
      </div>
    </section>
  )
}

// ── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    { h: 'Franchise', links: [
      { l: 'Overview',           href: '#for-partners' },
      { l: 'Inquiry Form',       href: '#contact' },
      { l: 'FAQs',               href: '#faq' },
      { l: 'Development Specs',  href: '#amenities' },
      { l: 'Investor Relations', href: '#for-partners' },
    ]},
    { h: 'The Model', links: [
      { l: 'Investment Overview', href: '#for-partners' },
      { l: 'Studio Amenities',    href: '#amenities' },
      { l: 'Why S6+',             href: '#the-opportunity' },
      { l: 'Market Demand',       href: '#for-partners' },
      { l: 'Build Specs',         href: '#amenities' },
    ]},
    { h: 'Company', links: [
      { l: 'About Us',      href: '#' },
      { l: 'G6 Hospitality',href: '#' },
      { l: 'Contact',       href: '#contact' },
      { l: 'Press & Media', href: '#' },
      { l: 'Careers',       href: '#' },
    ]},
  ]
  return (
    <footer style={{ backgroundColor: C.white, borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '64px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '40px 24px', marginBottom: 52 }}>
          {cols.map(col => (
            <div key={col.h}>
              <div style={{ fontFamily: "'roca',sans-serif", fontSize: 11, fontWeight: 700, color: C.orange, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>{col.h}</div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(({ l, href }) => (
                  <li key={l}><a href={href} style={{ fontFamily: "'roca',sans-serif", fontSize: 14, color: C.muted, textDecoration: 'none', transition: 'color 0.18s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = C.deep)}
                    onMouseLeave={e => (e.currentTarget.style.color = C.muted)}
                  >{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ height: 1, backgroundColor: C.border, marginBottom: 24 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: "'roca',sans-serif", fontSize: 12, color: 'rgba(15,66,77,0.35)', margin: 0 }}>© 2026 G6 Hospitality LLC. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map(l => (
              <a key={l} href="#" style={{ fontFamily: "'roca',sans-serif", fontSize: 12, color: 'rgba(15,66,77,0.35)', textDecoration: 'none', transition: 'color 0.18s' }}
                onMouseEnter={e => (e.currentTarget.style.color = C.deep)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(15,66,77,0.35)')}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── FAQ ────────────────────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'What is the minimum investment required to open a Studio 6 Plus?',
    a: 'Total investment varies by market, site type, and whether you are building new or converting an existing property. Typical all-in investment ranges from $3M to $8M depending on room count and location. Our development team will provide a detailed proforma during the qualification process.',
  },
  {
    q: 'Do I need prior hospitality experience?',
    a: 'No prior hospitality experience is required. G6 Hospitality provides end-to-end onboarding, staff training, technology setup, and ongoing operational support. Many of our most successful franchisees come from real estate, construction, and investment backgrounds.',
  },
  {
    q: 'What are the ongoing franchise fees?',
    a: 'Studio 6 Plus franchisees pay a royalty fee on gross room revenue plus a contribution to the national marketing fund. Exact rates are disclosed in the Franchise Disclosure Document (FDD) provided during the inquiry process.',
  },
  {
    q: 'How long does it take from signing to opening?',
    a: 'For new-build properties, the typical timeline is 18 to 24 months from franchise agreement signing to opening. Conversions of existing hotels can open in as little as 6 to 12 months depending on the scope of renovation required.',
  },
  {
    q: 'What markets are currently available?',
    a: 'Studio 6 Plus has available territories across most major and secondary US markets. Markets with strong workforce housing demand, corporate relocation activity, or healthcare corridor positioning are prioritised. Submit a franchise inquiry and our team will share current availability in your target region.',
  },
  {
    q: 'Can I convert an existing hotel to Studio 6 Plus?',
    a: 'Yes. Conversion is one of the most common entry paths. G6 Hospitality has a proven conversion playbook covering brand standards, room configuration, technology, and signage. Our development team will assess your existing property and provide a conversion scope and cost estimate.',
  },
  {
    q: 'What support does G6 Hospitality provide after opening?',
    a: 'Franchisees receive dedicated field support, access to G6\'s national procurement programme (reducing supply costs by up to 20%), inclusion in the G6 Rewards loyalty network, national digital marketing, and a 24/7 technology support desk. You are in business for yourself, not by yourself.',
  },
  {
    q: 'What is the typical RevPAR performance for Studio 6 Plus properties?',
    a: 'Extended-stay properties consistently outperform transient hotels on RevPAR due to lower turnover, higher occupancy, and reduced distribution costs. Specific performance data for comparable properties in your target market is available during the due diligence phase.',
  },
]

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: `1px solid ${C.border}` }}>
      <button
        onClick={onToggle}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '22px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
      >
        <span style={{ fontFamily: "'roca',sans-serif", fontSize: 16, fontWeight: 600, color: C.deep, lineHeight: 1.4 }}>{q}</span>
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.22 }} style={{ flexShrink: 0, color: isOpen ? C.orange : C.muted }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontFamily: "'roca',sans-serif", fontSize: 15, lineHeight: 1.72, color: C.muted, paddingBottom: 22, margin: 0 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  return (
    <section id="faq" className="s6-section" style={{ backgroundColor: C.white, padding: '96px 24px', borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <motion.div {...fadeUp(0)}><Label>FAQ</Label></motion.div>
          <motion.h2 {...fadeUp(0.06)} style={{ fontFamily: "'roca',sans-serif", fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 700, color: C.deep, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
            Frequently asked questions
          </motion.h2>
          <motion.p {...fadeUp(0.12)} style={{ fontFamily: "'roca',sans-serif", fontSize: 16, color: C.muted, margin: 0 }}>
            Everything you need to know before submitting a franchise inquiry.
          </motion.p>
        </div>
        <motion.div {...fadeUp(0.1)} style={{ borderTop: `1px solid ${C.border}` }}>
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} isOpen={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Enquiry Modal ──────────────────────────────────────────────────────────────
function EnquiryModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,66,77,0.55)', zIndex: 2000, backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          style={{ backgroundColor: C.white, borderRadius: 20, width: '100%', maxWidth: 680, maxHeight: '90vh', overflowY: 'auto', position: 'relative', boxShadow: '0 24px 64px rgba(15,66,77,0.22)' }}
        >
          <button onClick={onClose} aria-label="Close"
            style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer', color: C.muted, zIndex: 1, padding: 4 }}>
            <IcoX />
          </button>
          <div className="s6-modal-pad">
            <EnquiryFormInner />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ── Root ───────────────────────────────────────────────────────────────────────
export default function Studio6PlusLanding() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        em{font-style:normal}
        html{scroll-behavior:smooth}
        body{background:#FAF8EF;overflow-x:hidden}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:0.01ms!important;transition-duration:0.01ms!important}}
        :focus-visible{outline:2px solid #F26430;outline-offset:3px;border-radius:4px}
        .s6-desktop{display:none}
        .s6-mobile{display:flex}
        @media(min-width:768px){.s6-desktop{display:flex!important}.s6-mobile{display:none!important}}

        /* Stats */
        .s6-stats-grid{grid-template-columns:repeat(4,1fr)!important}
        @media(max-width:768px){.s6-stats-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(max-width:480px){.s6-stats-grid{grid-template-columns:1fr!important}}

        /* Amenity cards */
        .s6-amenity-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0 32px}
        @media(max-width:900px){.s6-amenity-grid{grid-template-columns:repeat(2,1fr)!important;gap:48px 24px!important}}
        @media(max-width:480px){.s6-amenity-grid{grid-template-columns:1fr!important}}

        /* Opportunity two-col */
        .s6-opportunity-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(480px,1fr));gap:64px;align-items:start}
        @media(max-width:900px){.s6-opportunity-grid{grid-template-columns:1fr!important;gap:40px!important}}

        /* Form rows */
        .s6-form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
        @media(max-width:560px){.s6-form-row{grid-template-columns:1fr!important}}

        /* Modal inner */
        .s6-modal-pad{padding:48px}
        @media(max-width:560px){.s6-modal-pad{padding:24px!important}}

        /* Section padding */
        @media(max-width:768px){
          .s6-section{padding:64px 20px!important}
          .s6-hero{padding:110px 20px 56px!important;min-height:100svh!important}
        }

        /* Footer grid */
        .s6-footer-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:40px;margin-bottom:52px}
        @media(max-width:480px){.s6-footer-grid{grid-template-columns:1fr!important}}

        /* Sticky left col — disable on mobile */
        @media(max-width:900px){.s6-sticky{position:static!important}}

        /* Nav logo mobile size */
        @media(max-width:768px){.s6-logo{height:44px!important}}
      `}</style>
      <Nav onEnquiry={() => setModalOpen(true)} />
      <main>
        <Hero onEnquiry={() => setModalOpen(true)} />
        <AmenityCards />
        <StatsSection />
        <InvestmentThesis onEnquiry={() => setModalOpen(true)} />
        <FAQ />
        <EnquiryForm />
      </main>
      <Footer />
      {modalOpen && <EnquiryModal onClose={() => setModalOpen(false)} />}
    </>
  )
}
