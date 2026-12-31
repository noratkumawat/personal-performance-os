import { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Archive, CalendarDays, Check, CirclePlus, Pencil, Plus, Target, Trash2 } from 'lucide-react';
import { db, uuid } from '../db/lifexpDb';
import type { Mission, MissionStatus, MissionSubject } from '../types';
import { useToast } from '../components/Toast';

type Duration = '30' | '90' | '6m' | '1y' | 'custom';
type DraftSubject = { id: string; name: string; description: string; weeklyTarget: string };
const toKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const today = () => toKey(new Date());
const addDays = (date: string, days: number) => {
  const value = new Date(`${date}T12:00:00`);
  value.setDate(value.getDate() + days);
  return toKey(value);
};
const addMonths = (date: string, months: number) => {
  const [year, month, day] = date.split('-').map(Number);
  const target = new Date(year, month - 1 + months, 1);
  target.setDate(Math.min(day, new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()));
  return toKey(target);
};
const dateLabel = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
const emptySubject = (): DraftSubject => ({ id: uuid('subject_'), name: '', description: '', weeklyTarget: '' });

export function Missions() {
  const missions = useLiveQuery(() => db.missions.orderBy('createdAt').reverse().toArray(), [], [] as Mission[]);
  const toast = useToast();
  const [editing, setEditing] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState(today());
  const [duration, setDuration] = useState<Duration>('6m');
  const [customEnd, setCustomEnd] = useState(addMonths(today(), 6));
  const [subjects, setSubjects] = useState<DraftSubject[]>([emptySubject()]);
  const [busy, setBusy] = useState(false);

  const endDate = useMemo(() => duration === 'custom' ? customEnd : duration === '6m' ? addMonths(startDate, 6) : duration === '1y' ? addMonths(startDate, 12) : addDays(startDate, Number(duration)), [duration, startDate, customEnd]);
  const reset = () => {
    setEditing(null); setName(''); setStartDate(today()); setDuration('6m'); setCustomEnd(addMonths(today(), 6)); setSubjects([emptySubject()]);
  };
  const beginEdit = (mission: Mission) => {
    setEditing(mission.id); setName(mission.name); setStartDate(mission.startDate); setDuration('custom'); setCustomEnd(mission.endDate);
    setSubjects(mission.subjects.map((subject) => ({ id: subject.id, name: subject.name, description: subject.description ?? '', weeklyTarget: subject.weeklyTarget?.toString() ?? '' })));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const updateSubject = (id: string, patch: Partial<DraftSubject>) => setSubjects((rows) => rows.map((row) => row.id === id ? { ...row, ...patch } : row));
  const save = async () => {
    const cleanName = name.trim();
    const cleanSubjects = subjects.filter((subject) => subject.name.trim());
    if (!cleanName) { toast('Give your mission a name first.', 'warning'); return; }
    if (!startDate || !endDate || endDate < startDate) { toast('Choose an end date on or after the start date.', 'warning'); return; }
    if (subjects.some((subject) => subject.weeklyTarget && (!Number.isInteger(Number(subject.weeklyTarget)) || Number(subject.weeklyTarget) <= 0))) { toast('Weekly targets must be positive numbers.', 'warning'); return; }
    const existing = missions.find((mission) => mission.id === editing);
    const stamp = new Date().toISOString();
    const mission: Mission = {
      id: editing ?? uuid('mission_'), name: cleanName, startDate, endDate,
      status: existing?.status ?? 'active',
      subjects: cleanSubjects.map((subject): MissionSubject => ({ id: subject.id, name: subject.name.trim(), ...(subject.description.trim() ? { description: subject.description.trim() } : {}), ...(subject.weeklyTarget ? { weeklyTarget: Number(subject.weeklyTarget) } : {}) })),
      createdAt: existing?.createdAt ?? stamp, updatedAt: stamp,
    };
    setBusy(true);
    try { await db.missions.put(mission); toast(editing ? 'Mission updated.' : 'Mission created.', 'success'); reset(); }
    catch { toast('Could not save this mission. Try again.', 'warning'); }
    finally { setBusy(false); }
  };
  const setStatus = async (mission: Mission, status: MissionStatus) => {
    await db.missions.update(mission.id, { status, updatedAt: new Date().toISOString() });
    toast(status === 'completed' ? 'Mission completed.' : status === 'archived' ? 'Mission archived.' : 'Mission reactivated.', 'success');
  };
  const remove = async (mission: Mission) => {
    if (!window.confirm(`Delete “${mission.name}”? This cannot be undone.`)) return;
    await db.missions.delete(mission.id);
    if (editing === mission.id) reset();
    toast('Mission deleted.', 'info');
  };

  return (
    <main className="page missions-page">
      <section className="panel mission-intro">
        <div className="mission-intro-icon"><Target size={22} /></div>
        <div><p className="eyebrow">Personal Performance OS</p><h2>Choose a mission. Set your direction.</h2><p className="muted">Create a time-bound goal and break it into subjects you want to work on.</p></div>
      </section>

      <section className="panel">
        <div className="panel-title"><div><h2>{editing ? 'Edit mission' : 'Create a mission'}</h2><p>Set the duration and add the areas you want to focus on.</p></div></div>
        <div className="mission-form">
          <label className="mission-field">Mission name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Build my next chapter" maxLength={80} /></label>
          <div className="mission-form-grid">
            <label className="mission-field">Start date<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /></label>
            <label className="mission-field">Duration<select value={duration} onChange={(event) => setDuration(event.target.value as Duration)}><option value="30">30 days</option><option value="90">90 days</option><option value="6m">6 months</option><option value="1y">1 year</option><option value="custom">Custom end date</option></select></label>
            {duration === 'custom' ? <label className="mission-field">End date<input type="date" min={startDate} value={customEnd} onChange={(event) => setCustomEnd(event.target.value)} /></label> : null}
          </div>
          <div className="mission-subject-head"><div><h3>Subjects / focus areas</h3><p className="muted">Optional. Add the areas that make up this mission.</p></div><button className="btn small" onClick={() => setSubjects((rows) => [...rows, emptySubject()])}><Plus size={15} /> Add subject</button></div>
          <div className="mission-subject-list">
            {subjects.map((subject, index) => <div className="mission-subject-editor" key={subject.id}>
              <label className="mission-field"><span>Subject {index + 1}</span><input value={subject.name} onChange={(event) => updateSubject(subject.id, { name: event.target.value })} placeholder="e.g. Programming" maxLength={60} /></label>
              <label className="mission-field"><span>Description (optional)</span><input value={subject.description} onChange={(event) => updateSubject(subject.id, { description: event.target.value })} placeholder="What will you work on?" maxLength={120} /></label>
              <label className="mission-field"><span>Weekly target (optional)</span><input type="number" min="1" step="1" value={subject.weeklyTarget} onChange={(event) => updateSubject(subject.id, { weeklyTarget: event.target.value })} placeholder="e.g. 5" /></label>
              <button className="icon-btn danger" aria-label={`Remove subject ${index + 1}`} title="Remove subject" onClick={() => setSubjects((rows) => rows.filter((row) => row.id !== subject.id))}><Trash2 size={17} /></button>
            </div>)}
          </div>
          <div className="mission-form-footer"><span className="muted"><CalendarDays size={15} /> {startDate && endDate ? `${dateLabel(startDate)} – ${dateLabel(endDate)}` : 'Choose your dates'}</span><div><button className="btn ghost" onClick={reset} disabled={busy}>Clear</button><button className="btn primary" onClick={() => void save()} disabled={busy}>{editing ? <Check size={16} /> : <CirclePlus size={16} />}{editing ? 'Save changes' : 'Create mission'}</button></div></div>
        </div>
      </section>

      <section className="page-stack">
        <div className="panel-title"><div><h2>Your missions</h2><p>{missions.length} saved {missions.length === 1 ? 'mission' : 'missions'}</p></div></div>
        {missions.length === 0 ? <div className="empty-state">No missions yet. Create one above to give your next stretch of work a clear direction.</div> : missions.map((mission) => {
          const days = Math.max(1, Math.round((new Date(`${mission.endDate}T12:00:00`).getTime() - new Date(`${mission.startDate}T12:00:00`).getTime()) / 86400000) + 1);
          const elapsed = Math.min(days, Math.max(0, Math.floor((new Date(`${today()}T12:00:00`).getTime() - new Date(`${mission.startDate}T12:00:00`).getTime()) / 86400000) + 1));
          const progress = mission.status === 'completed' ? 100 : Math.round(elapsed / days * 100);
          return <article className="panel mission-card" key={mission.id}>
            <div className="mission-card-top"><div><span className={`mission-status ${mission.status}`}>{mission.status}</span><h3>{mission.name}</h3><p className="muted">{dateLabel(mission.startDate)} – {dateLabel(mission.endDate)} · {days} days</p></div><div className="mission-card-actions"><button className="icon-btn" aria-label="Edit mission" title="Edit" onClick={() => beginEdit(mission)}><Pencil size={17} /></button><button className="icon-btn danger" aria-label="Delete mission" title="Delete" onClick={() => void remove(mission)}><Trash2 size={17} /></button></div></div>
            <div className="mission-progress"><span style={{ width: `${progress}%` }} /></div><div className="mission-progress-meta"><span>{mission.status === 'completed' ? 'Completed' : `Timeline elapsed · ${elapsed} of ${days} days`}</span><strong>{progress}%</strong></div>
            {mission.subjects.length ? <div className="mission-subject-chips">{mission.subjects.map((subject) => <span key={subject.id}>{subject.name}{subject.weeklyTarget ? ` · ${subject.weeklyTarget}/week` : ''}</span>)}</div> : <p className="muted mission-no-subjects">No subjects added.</p>}
            <div className="mission-card-footer">{mission.status === 'active' ? <><button className="btn small" onClick={() => void setStatus(mission, 'completed')}><Check size={14} /> Mark complete</button><button className="btn small ghost" onClick={() => void setStatus(mission, 'archived')}><Archive size={14} /> Archive</button></> : <button className="btn small" onClick={() => void setStatus(mission, 'active')}>Reactivate</button>}</div>
          </article>;
        })}
      </section>
    </main>
  );
}
