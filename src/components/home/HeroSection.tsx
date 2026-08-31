"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "framer-motion";
import Link from "next/link";
import { useCallback } from "react";
import { ArrowUpRight, CalendarCheck, Check, ChevronUp, Clock3, PhoneCall, Radio, UsersRound } from "lucide-react";
import { trustBadges } from "@/lib/constants";

const metrics = [
  { label: "Outbound calls", value: "1,247", change: "+12.4%", icon: PhoneCall },
  { label: "Qualified leads", value: "186", change: "+8.2%", icon: UsersRound },
  { label: "Appointments", value: "47", change: "+15.1%", icon: CalendarCheck },
  { label: "Show rate", value: "82%", change: "+3.6%", icon: ChevronUp },
];
const activity = [
  { name: "Sarah Mitchell", initials: "SM", calls: "142", booked: "12" },
  { name: "James Kim", initials: "JK", calls: "128", booked: "10" },
  { name: "Maria Lopez", initials: "ML", calls: "119", booked: "09" },
];
const notifications = [
  { copy: "New appointment booked", detail: "R. Thompson · 14:32", position: "hero-note--one", delay: 1.25 },
  { copy: "Qualified lead added", detail: "Solar · High intent", position: "hero-note--two", delay: 1.55 },
  { copy: "Client report sent", detail: "Weekly performance", position: "hero-note--three", delay: 1.82 },
];
const reveal: Variants = {
  hidden: { opacity: 0, y: "105%" },
  visible: (delay: number) => ({ opacity: 1, y: "0%", transition: { delay, duration: 0.95, ease: [0.16, 1, 0.3, 1] as const } }),
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 42, damping: 18, mass: 0.8 });
  const springY = useSpring(pointerY, { stiffness: 42, damping: 18, mass: 0.8 });
  const dashboardX = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const dashboardY = useTransform(springY, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.2, -2.2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2.8, 2.8]);
  const onPointerMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }, [pointerX, pointerY, reduceMotion]);

  return <section className="hero-experience" onPointerMove={onPointerMove} onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}>
    <div className="hero-ambience" aria-hidden="true" /><div className="hero-grid" aria-hidden="true" /><div className="hero-orbit hero-orbit--one" aria-hidden="true" /><div className="hero-orbit hero-orbit--two" aria-hidden="true" /><div className="hero-coordinates" aria-hidden="true">34° 02&apos; N&nbsp;&nbsp; / &nbsp;&nbsp;118° 14&apos; W</div>
    <div className="hero-shell">
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="hero-kicker"><span className="hero-kicker__signal"><i /> Live outbound intelligence</span><span className="hero-kicker__number">01—26</span></motion.div>
        <h1 className="hero-title" aria-label="Top-tier call center solutions that deliver qualified conversations.">
          <span className="hero-title__clip"><motion.span custom={0.13} initial="hidden" animate="visible" variants={reveal}>Top-tier call</motion.span></span>
          <span className="hero-title__clip hero-title__clip--indent"><motion.span custom={0.23} initial="hidden" animate="visible" variants={reveal}>center solutions</motion.span></span>
          <span className="hero-title__clip"><motion.span custom={0.33} initial="hidden" animate="visible" variants={reveal}>for <em>qualified</em></motion.span></span>
          <span className="hero-title__clip hero-title__clip--end"><motion.span custom={0.43} initial="hidden" animate="visible" variants={reveal}><em>conversations.</em></motion.span></span>
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.72, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}><p className="hero-description">We build highly trained outbound teams for Solar, Roofing, and Real Estate businesses—turning every campaign into a reliable stream of qualified opportunities.</p><div className="hero-actions"><Link href="/contact" className="hero-button hero-button--primary"><span>Book Discovery Call</span><ArrowUpRight aria-hidden="true" /></Link><Link href="#about" className="hero-button hero-button--secondary"><span>Explore our approach</span><span className="hero-button__line" /></Link></div></motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.75 }} className="hero-proof"><span className="hero-proof__label">Built for growth teams that value quality</span><div className="hero-proof__items">{trustBadges.map((badge) => <span key={badge}><Check aria-hidden="true" />{badge}</span>)}</div></motion.div>
      </div>
      <div className="hero-stage" aria-label="Live Q3 Solar Outreach campaign dashboard"><div className="hero-stage__index"><span>CAMPAIGN / 034</span><b>INTELLIGENCE<br />SYSTEM</b></div><svg className="hero-stage__path" viewBox="0 0 680 590" fill="none" aria-hidden="true"><path d="M-10 438C100 438 107 319 218 319c116 0 95 118 213 38 87-59 101-211 264-211" /><path d="M102 555c84 0 100-88 193-88 100 0 83-139 174-139 74 0 92-75 211-75" /></svg>
        <motion.div className="hero-dashboard-wrap" initial={{ opacity: 0, scale: 0.93, y: 32 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.72, duration: 1.15, ease: [0.16, 1, 0.3, 1] }} style={reduceMotion ? undefined : { x: dashboardX, y: dashboardY, rotateX, rotateY, transformPerspective: 1300 }}>
          <div className="hero-dashboard"><header className="dashboard-header"><div><span className="dashboard-eyebrow">ACTIVE CAMPAIGN · Q3 / 2026</span><h2>Q3 Solar Outreach</h2></div><div className="dashboard-live"><i /><span>LIVE</span></div></header><div className="dashboard-meta"><span><Radio /> CA-0428-SOL</span><span><Clock3 /> 01 JUL — 30 SEP</span><span className="dashboard-meta__right">Updated just now</span></div>
            <div className="dashboard-metrics">{metrics.map((metric, index) => <motion.div key={metric.label} className="dashboard-metric" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + index * 0.08, duration: 0.55 }}><div><span>{metric.label}</span><metric.icon /></div><strong>{metric.value}</strong><small><ChevronUp />{metric.change} <i>vs last week</i></small></motion.div>)}</div>
            <div className="dashboard-lower"><div className="dashboard-chart"><div className="dashboard-card-heading"><div><span>CONVERSION VELOCITY</span><strong>Weekly performance</strong></div><b>+18.9%</b></div><div className="dashboard-chart__labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div><div className="dashboard-bars">{[32, 48, 42, 71, 60, 86, 77].map((height, index) => <motion.i key={index} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.22 + index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }} style={{ height: `${height}%` }} />)}</div></div><div className="dashboard-agents"><div className="dashboard-card-heading"><div><span>AGENT ACTIVITY</span><strong>Today&apos;s leaders</strong></div><b>VIEW ALL</b></div>{activity.map((agent, index) => <motion.div key={agent.name} className="agent-row" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + index * 0.08 }}><span className="agent-avatar">{agent.initials}</span><span className="agent-name">{agent.name}<i>{agent.calls} calls</i></span><b>{agent.booked}<i>booked</i></b></motion.div>)}</div></div>
            <footer className="dashboard-footer"><span><i /> SYSTEMS NOMINAL</span><span>08:46:22 PST</span><span>52 AGENTS ONLINE</span></footer></div>
          {notifications.map((notification) => <motion.div key={notification.copy} className={`hero-note ${notification.position}`} initial={{ opacity: 0, x: 18, y: 8 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: notification.delay, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}><i /><span>{notification.copy}<small>{notification.detail}</small></span></motion.div>)}</motion.div>
      </div>
    </div><div className="hero-bottom-rule" aria-hidden="true"><span>SCROLL TO EXPLORE</span><i /></div>
  </section>;
}
