import React, { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
const emptyForm = { company:'', role:'', location:'', jobUrl:'', status:'SAVED', appliedDate:'', notes:'' };

async function request(path, options={}) {
  const response = await fetch(`${API}${path}`, {
    headers: { 'Content-Type':'application/json', ...(options.headers || {}) }, ...options
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const body = await response.json(); message = body.message || message; } catch {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}

export default function App() {
  const [tab,setTab] = useState('Overview');
  const [jobs,setJobs] = useState([]);
  const [summary,setSummary] = useState({total:0,applied:0,interviews:0,offers:0});
  const [form,setForm] = useState(emptyForm);
  const [resume,setResume] = useState('');
  const [jd,setJd] = useState('');
  const [analysis,setAnalysis] = useState(null);
  const [match,setMatch] = useState(null);
  const [category,setCategory] = useState('Java');
  const [questions,setQuestions] = useState([]);
  const [error,setError] = useState('');
  const [loading,setLoading] = useState(false);

  async function refresh() {
    try { const [j,s] = await Promise.all([request('/jobs'),request('/dashboard')]); setJobs(j); setSummary(s); setError(''); }
    catch(e) { setError(`${e.message}. Is the Spring Boot backend running on port 8080?`); }
  }
  useEffect(()=>{ refresh(); },[]);
  useEffect(()=>{ request(`/interview/questions?category=${category}`).then(x=>setQuestions(x.questions)).catch(e=>setError(e.message)); },[category]);

  async function addJob(e) {
    e.preventDefault(); setLoading(true);
    try { await request('/jobs',{method:'POST',body:JSON.stringify({...form, appliedDate:form.appliedDate || null})}); setForm(emptyForm); await refresh(); }
    catch(e){setError(e.message);} finally{setLoading(false);}
  }
  async function changeStatus(job,status) {
    try { await request(`/jobs/${job.id}`,{method:'PUT',body:JSON.stringify({...job,status})}); await refresh(); }
    catch(e){setError(e.message);}
  }
  async function removeJob(id) {
    if (!confirm('Delete this application?')) return;
    try { await request(`/jobs/${id}`,{method:'DELETE'}); await refresh(); } catch(e){setError(e.message);}
  }
  async function analyze() {
    setLoading(true); setError('');
    try { setAnalysis(await request('/analyze/resume',{method:'POST',body:JSON.stringify({resumeText:resume})})); }
    catch(e){setError(e.message);} finally{setLoading(false);}
  }
  async function compare() {
    setLoading(true); setError('');
    try { setMatch(await request('/analyze/match',{method:'POST',body:JSON.stringify({resumeText:resume,jobDescription:jd})})); }
    catch(e){setError(e.message);} finally{setLoading(false);}
  }

  const nav = ['Overview','Applications','Resume Lab','Interview Prep'];
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon">✦</span><div><b>CareerPilot</b><small>AI CAREER WORKSPACE</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      {nav.map(n=><button key={n} className={`nav-item ${tab===n?'active':''}`} onClick={()=>setTab(n)}><span>{({Overview:'▦',Applications:'▤','Resume Lab':'✧','Interview Prep':'◉'})[n]}</span>{n}</button>)}
      <div className="sidebar-bottom"><div className="avatar">CP</div><div><b>Candidate workspace</b><small>Local demo account</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">YOUR CAREER, IN MOTION</span><h1>{tab}</h1></div><div className="top-right"><span className="status-dot"></span> Local workspace</div></header>
      {error && <div className="alert"><span>{error}</span><button onClick={()=>setError('')}>×</button></div>}
      {tab==='Overview' && <section>
        <div className="welcome"><div><span className="eyebrow light">YOUR NEXT CHAPTER STARTS HERE</span><h2>Make your next move<br/>a confident one.</h2><p>Track opportunities, sharpen your story, and prepare for what’s next.</p><button className="primary" onClick={()=>setTab('Applications')}>Track an application <span>→</span></button></div><div className="welcome-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="rocket">✦</div><div className="art-caption">SMALL STEPS. BIG MOMENTUM.</div></div></div>
        <div className="section-heading"><div><span className="eyebrow">AT A GLANCE</span><h3>Your job search snapshot</h3></div><button className="text-button" onClick={refresh}>↻ Refresh</button></div>
        <div className="stats">
          {[['Total applications',summary.total,'▤'],['Applied',summary.applied,'↗'],['Interviews',summary.interviews,'◉'],['Offers',summary.offers,'✧']].map(([label,value,icon])=><div className="stat-card" key={label}><div className="stat-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small>Across your tracked opportunities</small></div>)}
        </div>
        <div className="section-heading"><div><span className="eyebrow">KEEP BUILDING</span><h3>Your preparation toolkit</h3></div></div>
        <div className="tool-grid">
          <button className="tool-card" onClick={()=>setTab('Resume Lab')}><span className="tool-icon purple">✧</span><b>Resume Lab</b><p>Review your resume text and find role keywords.</p><span className="tool-link">Open tool →</span></button>
          <button className="tool-card" onClick={()=>setTab('Interview Prep')}><span className="tool-icon blue">◉</span><b>Interview practice</b><p>Practice Java, SQL, DSA and HR questions.</p><span className="tool-link">Start practice →</span></button>
          <button className="tool-card" onClick={()=>setTab('Applications')}><span className="tool-icon orange">▤</span><b>Application tracker</b><p>Keep every opportunity and next step in view.</p><span className="tool-link">View tracker →</span></button>
        </div>
      </section>}
      {tab==='Applications' && <section>
        <div className="section-heading"><div><span className="eyebrow">OPPORTUNITY PIPELINE</span><h3>Track every application</h3><p className="muted">Save roles, update progress, and keep your search organised.</p></div></div>
        <form className="job-form" onSubmit={addJob}>
          <div className="form-title">＋ Add an opportunity</div>
          <div className="form-grid">
            <label>Company *<input required value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="e.g. Acme Technologies"/></label>
            <label>Role *<input required value={form.role} onChange={e=>setForm({...form,role:e.target.value})} placeholder="e.g. Software Engineer"/></label>
            <label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="e.g. Hyderabad"/></label>
            <label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{['SAVED','APPLIED','ASSESSMENT','INTERVIEW','OFFER','REJECTED'].map(s=><option key={s}>{s}</option>)}</select></label>
            <label>Applied date<input type="date" value={form.appliedDate} onChange={e=>setForm({...form,appliedDate:e.target.value})}/></label>
            <label>Job link<input value={form.jobUrl} onChange={e=>setForm({...form,jobUrl:e.target.value})} placeholder="https://..."/></label>
          </div>
          <label>Notes<textarea rows="2" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Recruiter contact, next step, or reminder..."/></label>
          <button className="primary" disabled={loading}>Save application</button>
        </form>
        <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>LOCATION</th><th>STATUS</th><th>APPLIED</th><th>ACTIONS</th></tr></thead><tbody>
          {jobs.map(j=><tr key={j.id}><td><b>{j.company}</b><small>{j.role}</small></td><td>{j.location||'—'}</td><td><select className="status-select" value={j.status} onChange={e=>changeStatus(j,e.target.value)}>{['SAVED','APPLIED','ASSESSMENT','INTERVIEW','OFFER','REJECTED'].map(s=><option key={s}>{s}</option>)}</select></td><td>{j.appliedDate||'—'}</td><td><button className="delete" onClick={()=>removeJob(j.id)}>Delete</button></td></tr>)}
          {!jobs.length&&<tr><td colSpan="5" className="empty">No applications yet. Add your first opportunity above.</td></tr>}
        </tbody></table></div>
      </section>}
      {tab==='Resume Lab' && <section>
        <div className="section-heading"><div><span className="eyebrow">MAKE YOUR EXPERIENCE COUNT</span><h3>Resume & job match lab</h3><p className="muted">Paste text to receive local, rule-based feedback. Nothing is sent to an external AI service.</p></div></div>
        <div className="lab-grid"><div className="panel"><label className="big-label">Resume text<textarea className="large-text" value={resume} onChange={e=>setResume(e.target.value)} placeholder="Paste the text from your resume here..."/></label><button className="primary" onClick={analyze} disabled={!resume.trim()||loading}>Analyze resume</button></div>
        <div className="panel"><label className="big-label">Job description<textarea className="large-text" value={jd} onChange={e=>setJd(e.target.value)} placeholder="Paste the target job description here..."/></label><button className="secondary" onClick={compare} disabled={!resume.trim()||!jd.trim()||loading}>Compare with resume</button></div></div>
        {analysis&&<div className="result-card"><span className="eyebrow">RESUME REVIEW</span><div className="score">{analysis.score}<small>/100</small></div><b>Detected skills</b><div className="chips">{analysis.skills.length?analysis.skills.map(s=><span key={s}>{s}</span>):<span>No common skills detected yet</span>}</div><b>Suggestions</b><ul>{analysis.suggestions.map(s=><li key={s}>{s}</li>)}</ul><small className="muted">This is heuristic feedback, not an ATS score or hiring prediction.</small></div>}
        {match&&<div className="result-card"><span className="eyebrow">KEYWORD COMPARISON</span><div className="score">{match.matchPercent}<small>%</small></div><b>Matched keywords</b><div className="chips">{match.matched.map(s=><span key={s}>{s}</span>)}</div><b>Keywords to consider</b><div className="chips missing">{match.missing.map(s=><span key={s}>{s}</span>)}</div><small className="muted">Keyword overlap is a simple comparison, not a measure of candidate quality.</small></div>}
      </section>}
      {tab==='Interview Prep' && <section>
        <div className="section-heading"><div><span className="eyebrow">PRACTICE WITH PURPOSE</span><h3>Interview question deck</h3><p className="muted">Choose a topic and work through one question at a time.</p></div></div>
        <div className="category-row">{['Java','SQL','DSA','HR'].map(c=><button className={category===c?'category active-category':'category'} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
        <div className="question-list">{questions.map((q,i)=><details className="question" key={q}><summary><span className="q-number">{String(i+1).padStart(2,'0')}</span>{q}<span className="plus">＋</span></summary><p>Try answering aloud in 1–2 minutes. Structure your response with a definition, a simple example, and the trade-offs or use cases.</p></details>)}</div>
      </section>}
      <footer>CAREERPILOT AI <span>Built for learning, momentum & meaningful progress.</span></footer>
    </main>
  </div>;
}
