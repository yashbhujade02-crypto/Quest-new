```react
import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Calculator,
  CircleHelp,
  Compass,
  FileText,
  FlaskConical,
  GraduationCap,
  Home,
  Library,
  Menu,
  Newspaper,
  Plus,
  Search,
  Settings,
  Target,
  Timer,
  Trash2,
  X,
} from 'lucide-react';

type Task = { id: number; text: string; done: boolean };
type Note = { id: number; title: string; body: string };

const nav = [
  ['Overview', Home],
  ['CA Foundation', GraduationCap],
  ['Practice & Revision', Target],
  ['World Intelligence', Newspaper],
  ['Digital Library', Library],
  ['Research Desk', BrainCircuit],
  ['Project Studio', BriefcaseBusiness],
  ['Learning Labs', FlaskConical],
  ['Calculator', Calculator],
  ['Focus Timer', Timer],
  ['Notes', FileText],
  ['Help & Guide', CircleHelp],
  ['Settings', Settings],
] as const;

type PageName = (typeof nav)[number][0];

const quickLinks = [
  ['CA Foundation', GraduationCap],
  ['World Intelligence', Newspaper],
  ['Digital Library', Library],
  ['Project Studio', BriefcaseBusiness],
] as const;

const subjects = [
  {
    name: 'Accounting',
    code: 'Paper 1',
    topics: [
      'Accounting Concepts',
      'Accounting Equation',
      'Journal Entries',
      'Ledger',
      'Trial Balance',
      'Final Accounts',
    ],
  },
  {
    name: 'Business Laws',
    code: 'Paper 2',
    topics: [
      'Indian Contract Act',
      'Offer and Acceptance',
      'Consideration',
      'Capacity to Contract',
      'Free Consent',
    ],
  },
  {
    name: 'Quantitative Aptitude',
    code: 'Paper 3',
    topics: [
      'Ratio and Proportion',
      'Equations',
      'Time Value of Money',
      'Statistics',
      'Probability',
    ],
  },
  {
    name: 'Business Economics',
    code: 'Paper 4',
    topics: [
      'Introduction to Economics',
      'Demand and Supply',
      'Production',
      'Cost',
      'Market Forms',
    ],
  },
];

const initialTasks: Task[] = [
  { id: 1, text: 'Study one concept from Accounting', done: false },
  { id: 2, text: 'Revise one Business Law section', done: false },
  { id: 3, text: 'Solve 10 Quantitative Aptitude questions', done: false },
  { id: 4, text: 'Read one Economics topic', done: false },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState<PageName>('Overview');
  const [tasks, setTasks] = useState<Task[]>(() =>
    readStorage<Task[]>('qq90_tasks', initialTasks)
  );
  const [notes, setNotes] = useState<Note[]>(() =>
    readStorage<Note[]>('qq90_notes', [])
  );
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [project, setProject] = useState('');
  const [projects, setProjects] = useState<string[]>(() =>
    readStorage<string[]>('qq90_projects', [])
  );
  const [query, setQuery] = useState('');
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('qq90_tasks', JSON.stringify(tasks));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem('qq90_notes', JSON.stringify(notes));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem('qq90_projects', JSON.stringify(projects));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [projects]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  const completed = tasks.filter((t) => t.done).length;
  const filtered = useMemo(
    () =>
      subjects
        .flatMap((s) => s.topics.map((t) => ({ subject: s.name, topic: t })))
        .filter((x) =>
          (x.topic + ' ' + x.subject).toLowerCase().includes(query.toLowerCase())
        ),
    [query]
  );

  const fmt = (n: number) =>
    `${Math.floor(n / 60)
      .toString()
      .padStart(2, '0')}:${(n % 60).toString().padStart(2, '0')}`;

  const addNote = () => {
    if (title.trim() && body.trim()) {
      setNotes([{ id: Date.now(), title: title.trim(), body: body.trim() }, ...notes]);
      setTitle('');
      setBody('');
    }
  };

  const content = () => {
    switch (page) {
      case 'CA Foundation':
        return (
          <>
            <h2>CA Foundation Academy</h2>
            <p className="muted">
              Beginner-friendly subject map. Mark topics as you complete them in your study notes.
            </p>
            <div className="subject-grid">
              {subjects.map((s) => (
                <section className="panel" key={s.name}>
                  <small>{s.code}</small>
                  <h3>{s.name}</h3>
                  {s.topics.map((t) => (
                    <div className="topic" key={t}>
                      <BookOpen size={15} />
                      {t}
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </>
        );
      case 'Practice & Revision':
        return (
          <>
            <h2>Practice & Revision</h2>
            <p className="muted">
              Your daily active-recall checklist is saved on this device.
            </p>
            {tasks.map((t) => (
              <label className="task" key={t.id}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() =>
                    setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))
                  }
                />
                <span className={t.done ? 'strike' : ''}>{t.text}</span>
              </label>
            ))}
            <button
              type="button"
              className="secondary"
              onClick={() => setTasks(initialTasks)}
            >
              Reset daily checklist
            </button>
          </>
        );
      case 'World Intelligence':
        return (
          <>
            <h2>World Intelligence</h2>
            <p className="muted">
              A reading desk for economics, business, science and technology. Connect live news sources later; these are safe starting points.
            </p>
            <div className="resource-grid">
              {[
                ['Reuters', 'https://www.reuters.com/'],
                ['BBC News', 'https://www.bbc.com/news'],
                ['The Hindu', 'https://www.thehindu.com/'],
                ['RBI', 'https://www.rbi.org.in/'],
                ['World Bank', 'https://www.worldbank.org/'],
                ['IMF', 'https://www.imf.org/'],
              ].map(([n, u]) => (
                <a className="resource" key={u} href={u} target="_blank" rel="noreferrer">
                  <Newspaper />
                  {n}
                  <span>↗</span>
                </a>
              ))}
            </div>
          </>
        );
      case 'Digital Library':
        return (
          <>
            <h2>Digital Library</h2>
            <p className="muted">Official learning and reference portals.</p>
            <div className="resource-grid">
              {[
                ['ICAI BoS Knowledge Portal', 'https://boslive.icai.org/'],
                ['NCERT', 'https://ncert.nic.in/'],
                ['SWAYAM', 'https://swayam.gov.in/'],
                ['National Digital Library', 'https://ndl.iitkgp.ac.in/'],
                ['RBI Publications', 'https://www.rbi.org.in/Scripts/Publications.aspx'],
              ].map(([n, u]) => (
                <a className="resource" key={u} href={u} target="_blank" rel="noreferrer">
                  <Library />
                  {n}
                  <span>↗</span>
                </a>
              ))}
            </div>
          </>
        );
      case 'Project Studio':
        return (
          <>
            <h2>Project Studio</h2>
            <p className="muted">Track small projects and practical skills.</p>
            <div className="inline">
              <input
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder="New project name"
              />
              <button
                type="button"
                onClick={() => {
                  if (project.trim()) {
                    setProjects([project.trim(), ...projects]);
                    setProject('');
                  }
                }}
              >
                <Plus size={16} /> Add
              </button>
            </div>
            {projects.map((p, i) => (
              <div className="task" key={`${p}-${i}`}>
                <BriefcaseBusiness size={17} />
                {p}
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Delete project"
                  onClick={() => setProjects(projects.filter((_, j) => i !== j))}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </>
        );
      case 'Learning Labs':
        return (
          <>
            <h2>Learning Labs</h2>
            <div className="subject-grid">
              <section className="panel">
                <FlaskConical />
                <h3>Excel practice</h3>
                <p>Build a personal expense sheet, use SUM, AVERAGE, IF and charts.</p>
              </section>
              <section className="panel">
                <Calculator />
                <h3>Accounting practice</h3>
                <p>Practice journal entries, ledgers and trial balances using worked examples.</p>
              </section>
              <section className="panel">
                <BrainCircuit />
                <h3>Research skills</h3>
                <p>Compare sources, record evidence and write concise research summaries.</p>
              </section>
            </div>
          </>
        );
      case 'Calculator':
        return (
          <>
            <h2>Compound Growth Calculator</h2>
            <p className="muted">Illustrative calculation only; not investment advice.</p>
            <CalculatorBox />
          </>
        );
      case 'Focus Timer':
        return (
          <>
            <h2>Focus Timer</h2>
            <div className="timer">{fmt(seconds)}</div>
            <p className="muted">25-minute focus session</p>
            <div className="inline">
              <button
                type="button"
                onClick={() => {
                  if (seconds === 0) setSeconds(1500);
                  setRunning(!running);
                }}
              >
                {running ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setRunning(false);
                  setSeconds(1500);
                }}
              >
                Reset
              </button>
            </div>
          </>
        );
      case 'Notes':
        return (
          <>
            <h2>Study Notes</h2>
            <div className="panel form">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title"
              />
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your notes..."
              />
              <button type="button" onClick={addNote}>
                Save note
              </button>
            </div>
            {notes.map((n) => (
              <section className="panel" key={n.id}>
                <div className="row">
                  <h3>{n.title}</h3>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Delete note"
                    onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <p>{n.body}</p>
              </section>
            ))}
          </>
        );
      case 'Research Desk':
        return (
          <>
            <h2>Research Desk</h2>
            <p className="muted">
              Search your starter CA topic index, then use the official portals in the library to verify material.
            </p>
            <div className="search">
              <Search />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics..."
              />
            </div>
            {filtered.map((x) => (
              <div className="topic" key={x.subject + x.topic}>
                <span className="tag">{x.subject}</span>
                {x.topic}
              </div>
            ))}
          </>
        );
      case 'Help & Guide':
        return (
          <>
            <h2>Help & Guide</h2>
            <p className="muted">
              Quick guide to using your QUANT QUEST 90 workspace.
            </p>
            <div className="subject-grid">
              <section className="panel">
                <h3>Daily workflow</h3>
                <p>
                  Start on Overview, check off your Practice & Revision tasks, and use the 25-minute Focus Timer for uninterrupted study blocks.
                </p>
              </section>
              <section className="panel">
                <h3>Local storage & backups</h3>
                <p>
                  Tasks, notes, and projects are stored in your browser on this device. Open Settings regularly to export a JSON backup.
                </p>
              </section>
            </div>
          </>
        );
      case 'Settings':
        return (
          <>
            <h2>Settings & Backup</h2>
            <p className="muted">
              Your tasks, notes and projects are stored locally in this browser.
            </p>
            <button
              type="button"
              onClick={() => {
                const data = { tasks, notes, projects };
                const url = URL.createObjectURL(
                  new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
                );
                const a = document.createElement('a');
                a.href = url;
                a.download = 'quant-quest-90-backup.json';
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Export my data
            </button>
            <p className="muted">
              Use Export regularly. Clearing browser data may erase locally saved progress.
            </p>
          </>
        );
      default:
        return (
          <>
            <div className="welcome">
              <div>
                <span className="eyebrow">YOUR LEARNING COMMAND CENTRE</span>
                <h2>
                  Build knowledge.
                  <br />
                  <em>Make progress.</em>
                </h2>
                <p>
                  One focused session at a time. Your 90-day learning journey starts here.
                </p>
                <button type="button" onClick={() => setPage('CA Foundation')}>
                  Open Academy <Compass size={16} />
                </button>
              </div>
              <div className="orb">
                <BrainCircuit size={74} />
              </div>
            </div>
            <div className="stats">
              <div className="panel">
                <small>DAILY TASKS</small>
                <strong>
                  {completed}/{tasks.length}
                </strong>
                <span>completed</span>
              </div>
              <div className="panel">
                <small>SAVED NOTES</small>
                <strong>{notes.length}</strong>
                <span>on this device</span>
              </div>
              <div className="panel">
                <small>PROJECTS</small>
                <strong>{projects.length}</strong>
                <span>in progress</span>
              </div>
            </div>
            <h2 className="section-title">Today's mission</h2>
            {tasks.map((t) => (
              <label className="task" key={t.id}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() =>
                    setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))
                  }
                />
                <span className={t.done ? 'strike' : ''}>{t.text}</span>
              </label>
            ))}
            <div className="quick-grid">
              {quickLinks.map(([n, I]) => (
                <button
                  type="button"
                  key={n}
                  className="quick"
                  onClick={() => setPage(n)}
                >
                  <I />
                  <span>{n}</span>
                </button>
              ))}
            </div>
          </>
        );
    }
  };

  return (
    <div className="app">
      <aside className={mobile ? 'sidebar show' : 'sidebar'}>
        <div className="brand">
          <div className="brand-icon">Q</div>
          <div>
            <b>QUANT QUEST</b>
            <small>90 · LEARNING OS</small>
          </div>
          <button
            type="button"
            className="close"
            aria-label="Close navigation"
            onClick={() => setMobile(false)}
          >
            <X />
          </button>
        </div>
        <div className="nav-label">WORKSPACE</div>
        {nav.map(([n, I]) => (
          <button
            type="button"
            key={n}
            className={'nav-item ' + (page === n ? 'active' : '')}
            onClick={() => {
              setPage(n);
              setMobile(false);
            }}
          >
            <I size={18} />
            {n}
          </button>
        ))}
        <div className="sidebar-foot">
          Independent learning workspace
          <br />
          Progress saved on this device
        </div>
      </aside>
      <main className="main">
        <header>
          <button
            type="button"
            className="menu"
            aria-label="Open navigation"
            onClick={() => setMobile(!mobile)}
          >
            <Menu />
          </button>
          <div>
            <span className="crumb">QUANT QUEST 90 /</span>
            <b>{page}</b>
          </div>
          <div className="avatar">Q</div>
        </header>
        <div className="content">{content()}</div>
        <footer>
          QUANT QUEST 90 <span>·</span> Learn with intention
        </footer>
      </main>
    </div>
  );
}

function CalculatorBox() {
  const [p, setP] = useState('1000');
  const [r, setR] = useState('8');
  const [y, setY] = useState('5');
  const value = Number(p) * Math.pow(1 + Number(r) / 100, Number(y));

  return (
    <div className="panel form">
      <label>
        Starting amount
        <input type="number" value={p} onChange={(e) => setP(e.target.value)} />
      </label>
      <label>
        Annual rate (%)
        <input type="number" value={r} onChange={(e) => setR(e.target.value)} />
      </label>
      <label>
        Years
        <input type="number" value={y} onChange={(e) => setY(e.target.value)} />
      </label>
      <h3>
        Illustrative future value: ₹
        {Number.isFinite(value)
          ? value.toLocaleString('en-IN', { maximumFractionDigits: 2 })
          : '—'}
      </h3>
    </div>
  );
}
```
