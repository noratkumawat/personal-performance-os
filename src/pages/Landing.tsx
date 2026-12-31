import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BarChart3, CalendarDays, Check, CircleDot,
  Clock3, Flame, Focus, Goal, Layers3, LockKeyhole, Sparkles,
  Target, Timer, TrendingUp, Trophy, Zap,
} from 'lucide-react';

const FEATURES = [
  { icon: Target, title: 'Missions with a finish line', text: 'Choose what you want to accomplish, set a duration, and break the mission into clear focus areas.' },
  { icon: CalendarDays, title: 'A plan you can actually follow', text: 'Turn big goals into weekly targets and daily actions without overcomplicating your schedule.' },
  { icon: Timer, title: 'Make your time visible', text: 'Track focused sessions and see where your attention is going, one session at a time.' },
  { icon: BarChart3, title: 'Progress you can understand', text: 'See your consistency, milestones and momentum instead of relying on memory or guesswork.' },
  { icon: Trophy, title: 'Small wins add up', text: 'Build streaks, earn progress points and give yourself a reason to keep showing up.' },
  { icon: Layers3, title: 'Make it yours', text: 'Create your own missions, subjects and targets around the things that matter to you.' },
];

function ProductPreview() {
  return (
    <div className="ppos-preview-wrap" aria-label="Illustrative Personal Performance OS dashboard preview">
      <div className="ppos-preview-glow" />
      <div className="ppos-preview-window">
        <div className="ppos-window-top"><div className="ppos-window-dots"><i /><i /><i /></div><span>PERSONAL PERFORMANCE OS</span><span className="ppos-window-status"><CircleDot size={9} /> YOUR WORKSPACE</span></div>
        <div className="ppos-window-body">
          <aside className="ppos-preview-side"><div className="ppos-mini-brand">P<span>.</span>OS</div><b className="active"><Target size={14} /> Overview</b><b><Goal size={14} /> Missions</b><b><CalendarDays size={14} /> Planner</b><b><Clock3 size={14} /> Focus time</b><b><BarChart3 size={14} /> Insights</b><div className="ppos-side-bottom"><span>PERSONAL SPACE</span><b><LockKeyhole size={13} /> Private by design</b></div></aside>
          <div className="ppos-preview-main">
            <div className="ppos-preview-heading"><div><small>YOUR DASHBOARD</small><h3>Make today count.</h3><p>A little progress, consistently.</p></div><span className="ppos-date-pill">THIS WEEK <ArrowUpRight size={12} /></span></div>
            <div className="ppos-stat-row"><div><small>ACTIVE MISSIONS</small><strong>03</strong><em><Target size={12} /> In motion</em></div><div><small>FOCUS HOURS</small><strong>12.5<span>h</span></strong><em><TrendingUp size={12} /> This week</em></div><div><small>WEEKLY MOMENTUM</small><strong>78<span>%</span></strong><em><Flame size={12} /> Building</em></div></div>
            <div className="ppos-preview-lower"><section className="ppos-mission-card"><div className="ppos-card-heading"><span>YOUR MISSIONS</span><span>VIEW ALL <ArrowUpRight size={11} /></span></div><div className="ppos-mission-item"><div className="ppos-mission-icon"><Zap size={15} /></div><div><b>Cybersecurity foundations</b><small>Week 04 · 3 focus areas</small><div className="ppos-progress"><i style={{ width: '68%' }} /></div></div><strong>68%</strong></div><div className="ppos-mission-item"><div className="ppos-mission-icon muted"><Sparkles size={15} /></div><div><b>Build a portfolio project</b><small>Week 02 · 2 focus areas</small><div className="ppos-progress"><i style={{ width: '42%' }} /></div></div><strong>42%</strong></div><div className="ppos-mission-item"><div className="ppos-mission-icon muted"><Focus size={15} /></div><div><b>Strengthen core skills</b><small>Week 01 · 4 focus areas</small><div className="ppos-progress"><i style={{ width: '24%' }} /></div></div><strong>24%</strong></div></section><section className="ppos-week-card"><div className="ppos-card-heading"><span>WEEKLY ACTIVITY</span><span>LAST 7 DAYS</span></div><div className="ppos-bars">{[34, 58, 44, 82, 62, 94, 53].map((height, i) => <div key={i}><i style={{ height: `${height}%` }} /><small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</small></div>)}</div><p><span><i /> Focus sessions</span><b>+18% this week</b></p></section></div>
          </div>
        </div>
      </div>
      <div className="ppos-floating-note"><span><Check size={14} /></span><div><b>Progress is progress.</b><small>Keep your next step clear.</small></div></div>
    </div>
  );
}

export function Landing() {
  return (
    <main className="landing ppos-landing">
      <header className="ppos-nav">
        <Link to="/" className="ppos-brand" aria-label="Personal Performance OS home"><span className="ppos-brand-mark">P<span>.</span></span><span>PERSONAL PERFORMANCE <b>OS</b></span></Link>
        <nav><a href="#features">Features</a><a href="#how-it-works">How it works</a><Link to="/guide">Guide</Link></nav>
        <Link className="ppos-nav-cta" to="/app">Open workspace <ArrowUpRight size={15} /></Link>
      </header>

      <section className="ppos-hero">
        <div className="ppos-hero-copy">
          <div className="ppos-eyebrow"><span /> A CLEARER WAY TO MOVE FORWARD</div>
          <h1>Your goals deserve<br /><em>a system.</em></h1>
          <p className="ppos-hero-lede">Turn ambition into action. Organise your missions, protect your focus, and see the progress you're making — all in one personal workspace.</p>
          <div className="ppos-hero-actions"><Link className="ppos-primary-btn" to="/app">Build your system <ArrowRight size={17} /></Link><a className="ppos-secondary-btn" href="#features">Explore the features <ArrowUpRight size={15} /></a></div>
          <div className="ppos-trust-row"><span><Check size={14} /> Free to use</span><span><Check size={14} /> Your data stays yours</span><span><Check size={14} /> Customisable missions</span></div>
        </div>
        <ProductPreview />
        <div className="ppos-hero-index"><span>01 / 03</span><span>PLAN WITH INTENTION&nbsp; · &nbsp;MAKE IT HAPPEN</span></div>
      </section>

      <section className="ppos-intro-strip"><p>LESS GUESSING. MORE <b>MEANINGFUL PROGRESS.</b></p><span>Designed for the long game <ArrowDownIcon /></span></section>

      <section className="ppos-features" id="features">
        <div className="ppos-section-heading"><div><div className="ppos-eyebrow">THE TOOLKIT</div><h2>Everything has a place.<br /><em>Every step has a purpose.</em></h2></div><p>Whether you're learning something new, building a project or working toward a bigger goal, keep the moving parts in one place.</p></div>
        <div className="ppos-feature-grid">{FEATURES.map(({ icon: Icon, title, text }, i) => <article className="ppos-feature-card" key={title}><div className="ppos-feature-top"><span className="ppos-feature-icon"><Icon size={19} /></span><small>0{i + 1}</small></div><h3>{title}</h3><p>{text}</p><span className="ppos-feature-line" /></article>)}</div>
      </section>

      <section className="ppos-how" id="how-it-works"><div className="ppos-how-heading"><div className="ppos-eyebrow">A SIMPLE FRAMEWORK</div><h2>Start with a direction.<br /><em>Build the momentum.</em></h2></div><div className="ppos-steps"><article><span>01</span><div><h3>Set your mission</h3><p>Choose a goal and decide how long you want to work toward it.</p></div></article><article><span>02</span><div><h3>Break it into focus areas</h3><p>Add subjects, skills or milestones with targets you can act on.</p></div></article><article><span>03</span><div><h3>Show up and track progress</h3><p>Use your planner and timer, review your progress, then adjust as you learn.</p></div></article></div></section>

      <section className="ppos-privacy"><div className="ppos-privacy-icon"><LockKeyhole size={22} /></div><div><div className="ppos-eyebrow">YOUR SPACE, YOUR RULES</div><h2>Personal progress should stay personal.</h2><p>Your workspace is designed around local data storage. You stay in control of what you record, export and choose to sync.</p></div><Link to="/guide">Read how it works <ArrowRight size={16} /></Link></section>

      <section className="ppos-final-cta"><div className="ppos-eyebrow">THE NEXT STEP IS YOURS</div><h2>Make a plan.<br /><em>Then make it real.</em></h2><p>Start with one mission. Build from there.</p><Link className="ppos-primary-btn" to="/app">Open Personal Performance OS <ArrowRight size={17} /></Link><span>No account required to get started.</span></section>

      <footer className="ppos-footer"><Link to="/" className="ppos-brand"><span className="ppos-brand-mark">P<span>.</span></span><span>PERSONAL PERFORMANCE <b>OS</b></span></Link><span>Created by Norat Kumawat</span><div><Link to="/guide">Guide</Link><Link to="/feedback">Feedback</Link></div><small>© 2026 Personal Performance OS · Built for your next chapter.</small></footer>
    </main>
  );
}

function ArrowDownIcon() { return <ArrowRight size={14} className="ppos-down-arrow" />; }
