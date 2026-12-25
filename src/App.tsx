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

  const addNote
