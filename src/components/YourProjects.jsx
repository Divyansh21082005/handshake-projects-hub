export default function YourProjects({ tab, setTab, applied, pastProjects, scroll }) {
  return (
    <section className="your-projects">
      <div className="section-head">
        <h2>Your projects</h2>
        <div className="segments">
          {['Current', 'Applied', 'Past'].map((item) => (
            <button key={item} className={tab === item ? 'active' : ''} onClick={() => { setTab(item); if (item === 'Current') scroll() }}>
              {item}{item === 'Applied' && <span>{applied.length}</span>}
            </button>
          ))}
        </div>
      </div>
      {tab === 'Current' && <div className="empty-current"><div><b>No current projects</b><p>Explore open projects below and check your qualification status in one click.</p><button className="text-action" onClick={scroll}>Explore open projects ↓</button></div></div>}
      {tab === 'Applied' && <div className="project-list">{applied.length ? applied.map((item) => <article className="applied-row" key={item.id}><div><b>{item.title}</b><p>{item.hours} · Applied {item.date}</p></div><span className="badge blue">Under review</span><button className="outline small" onClick={() => item.withdraw(item.id)}>Withdraw</button></article>) : <div className="empty-current compact">No applications yet. Explore opportunities below.</div>}</div>}
      {tab === 'Past' && <div className="project-list">{pastProjects.map((item) => <article className="applied-row" key={item.title}><div><b>{item.title}</b><p>{item.date}</p></div><span className="badge green">Completed</span><strong>${item.paid.toFixed(2)}</strong></article>)}</div>}
    </section>
  )
}
