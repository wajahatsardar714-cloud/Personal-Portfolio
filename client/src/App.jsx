import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaUser, FaTools, FaEnvelope, FaLaptopCode } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// attach token automatically when available
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers = { ...cfg.headers, Authorization: `Bearer ${token}` };
  return cfg;
});

function HomePage() {
  const [content, setContent] = useState({});

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get('/content/home');
      setContent(data);
    };
    load();
  }, []);

  const hero = content.hero || {};
  const about = content.about || {};
  const projects = content.projects || [];

  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-3 text-xl font-semibold">
          <div className="rounded-full bg-primary/10 p-3 text-primary"><FaCode /></div>
          <span>{hero.name || 'Wajahat Ul Hasnain'}</span>
        </div>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
          <Link to="/login" className="rounded-full bg-primary px-4 py-2 text-white">Admin</Link>
        </nav>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-20 lg:px-8">
        <section className="grid items-center gap-8 rounded-[32px] border border-border bg-white/80 p-8 shadow-soft backdrop-blur lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">Available for ambitious product work</p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{hero.heading || 'Crafting high-impact software experiences.'}</h1>
            <p className="mt-6 max-w-2xl text-lg text-gray">{hero.subtitle || 'I build polished web products, APIs, and CMS experiences that help teams grow faster.'}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-primary px-6 py-3 font-medium text-white">Hire Me</a>
              <a href="/resume.pdf" className="rounded-full border border-border px-6 py-3 font-medium">Download Resume</a>
            </div>
          </motion.div>
          <div className="rounded-[28px] border border-border bg-gradient-to-br from-primary/10 to-white p-8">
            <div className="flex h-56 items-center justify-center rounded-[24px] bg-white shadow-soft">
              <FaLaptopCode className="text-7xl text-primary" />
            </div>
          </div>
        </section>

        <section id="about" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] border border-border bg-white p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">About</p>
            <h2 className="mt-3 text-3xl font-semibold">{about.heading || 'Modern engineering with a premium product mindset.'}</h2>
            <p className="mt-4 text-gray">{about.description || 'I design systems that are elegant, performant, and simple to maintain.'}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {['Strategy', 'Development', 'Launch'].map((item) => (
              <div key={item} className="rounded-[24px] border border-border bg-white p-6 shadow-soft">
                <FaRocket className="text-primary" />
                <h3 className="mt-4 font-semibold">{item}</h3>
                <p className="mt-2 text-sm text-gray">Delightful UI, robust backend, and measurable impact.</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Selected Work</p>
              <h2 className="mt-2 text-3xl font-semibold">Featured projects</h2>
            </div>
            <a href="/projects" className="text-sm font-medium text-primary">View all</a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.length ? projects.map((project, index) => (
              <div key={project.title || index} className="rounded-[24px] border border-border p-6">
                <div className="mb-4 flex items-center gap-2 text-sm text-primary"><FaTools /> {project.category || 'Web App'}</div>
                <h3 className="text-xl font-semibold">{project.title || 'Project'}</h3>
                <p className="mt-3 text-sm text-gray">{project.description || 'A polished product built for performance and growth.'}</p>
              </div>
            )) : [1, 2, 3].map((item) => (
              <div key={item} className="rounded-[24px] border border-border p-6">
                <div className="mb-4 flex items-center gap-2 text-sm text-primary"><FaTools /> Product</div>
                <h3 className="text-xl font-semibold">Portfolio project {item}</h3>
                <p className="mt-3 text-sm text-gray">A modular experience that can be edited from the admin dashboard.</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="rounded-[32px] border border-border bg-primary p-8 text-white shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Contact</p>
              <h2 className="mt-2 text-3xl font-semibold">Let’s build something exceptional.</h2>
            </div>
            <a href="mailto:hello@wajahat.dev" className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-medium">hello@wajahat.dev</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white/70 px-6 py-8 text-center text-sm text-gray">
        © 2026 Portfolio CMS. Built for modern personal brands.
      </footer>
    </div>
  );
}

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      window.location.href = '/admin/dashboard';
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-6">
      <div className="w-full max-w-md rounded-[32px] border border-border bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold">Admin Login</h1>
        <p className="mt-2 text-gray">Access the content management dashboard.</p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <input className="w-full rounded-2xl border border-border px-4 py-3" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="w-full rounded-2xl border border-border px-4 py-3" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="w-full rounded-2xl bg-primary px-4 py-3 font-medium text-white">Sign In</button>
          {message ? <p className="text-sm text-danger">{message}</p> : null}
        </form>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [content, setContent] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get('/content/home');
      setContent(data);
    };
    load();
  }, []);

  const save = async () => {
    try {
      await api.post('/content/home', content);
      setMessage('Saved successfully');
    } catch (error) {
      setMessage('Save failed');
    }
  };

  return (
    <div className="min-h-screen bg-bg p-6 text-text">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-border bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Admin Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold">Manage your portfolio content</h1>
          </div>
          <button onClick={save} className="rounded-full bg-primary px-5 py-3 font-medium text-white">Save Changes</button>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[24px] border border-border p-6">
            <h2 className="text-xl font-semibold">Hero section</h2>
            <div className="mt-4 space-y-3">
              <input className="w-full rounded-2xl border border-border px-4 py-3" placeholder="Heading" value={content.hero?.heading || ''} onChange={(e) => setContent({ ...content, hero: { ...(content.hero || {}), heading: e.target.value } })} />
              <input className="w-full rounded-2xl border border-border px-4 py-3" placeholder="Subtitle" value={content.hero?.subtitle || ''} onChange={(e) => setContent({ ...content, hero: { ...(content.hero || {}), subtitle: e.target.value } })} />
              <input className="w-full rounded-2xl border border-border px-4 py-3" placeholder="Name" value={content.hero?.name || ''} onChange={(e) => setContent({ ...content, hero: { ...(content.hero || {}), name: e.target.value } })} />
            </div>
          </div>
          <div className="rounded-[24px] border border-border p-6">
            <h2 className="text-xl font-semibold">About section</h2>
            <div className="mt-4 space-y-3">
              <input className="w-full rounded-2xl border border-border px-4 py-3" placeholder="About heading" value={content.about?.heading || ''} onChange={(e) => setContent({ ...content, about: { ...(content.about || {}), heading: e.target.value } })} />
              <textarea className="min-h-32 w-full rounded-2xl border border-border px-4 py-3" placeholder="About description" value={content.about?.description || ''} onChange={(e) => setContent({ ...content, about: { ...(content.about || {}), description: e.target.value } })} />
            </div>
          </div>
        </div>
        <div className="mt-8 rounded-[24px] border border-border p-6">
          <h2 className="text-xl font-semibold">Projects</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {(content.projects || []).map((project, index) => (
              <div key={index} className="rounded-[20px] border border-border p-4">
                <input className="w-full rounded-2xl border border-border px-3 py-2" placeholder="Title" value={project.title || ''} onChange={(e) => {
                  const nextProjects = [...(content.projects || [])];
                  nextProjects[index] = { ...project, title: e.target.value };
                  setContent({ ...content, projects: nextProjects });
                }} />
                <textarea className="mt-3 min-h-24 w-full rounded-2xl border border-border px-3 py-2" placeholder="Description" value={project.description || ''} onChange={(e) => {
                  const nextProjects = [...(content.projects || [])];
                  nextProjects[index] = { ...project, description: e.target.value };
                  setContent({ ...content, projects: nextProjects });
                }} />
              </div>
            ))}
            <button className="rounded-[20px] border border-dashed border-border p-4 text-sm text-gray" onClick={() => setContent({ ...content, projects: [...(content.projects || []), { title: '', description: '' }] })}>+ Add project</button>
          </div>
        </div>
        {message ? <p className="mt-4 text-sm text-success">{message}</p> : null}
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
