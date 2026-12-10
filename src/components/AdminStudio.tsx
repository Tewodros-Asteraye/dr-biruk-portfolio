import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, ChevronDown, ImagePlus, LockKeyhole, LogOut, Plus, Save, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { DEFAULT_PORTFOLIO_CONTENT } from '@/data/content';
import { usePortfolioData } from '@/context/usePortfolioData';
import { EASE } from '@/components/motion';
import { CountryFlag } from '@/components/CountryFlag';

type CollectionSection = Exclude<keyof typeof DEFAULT_PORTFOLIO_CONTENT, 'profile'>;
type AdminItem = { recordId: string; order: number; [key: string]: unknown };
type AdminSnapshot = {
  profile: Record<string, unknown>;
  sections: Record<CollectionSection, AdminItem[]>;
};
type TabId = 'profile' | 'countries' | 'institutions' | 'gallery' | 'projectsResearch' | 'testimonials';

const TABS: { id: TabId; label: string; section?: CollectionSection }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'countries', label: 'Countries', section: 'countries' },
  { id: 'institutions', label: 'Institutions', section: 'institutions' },
  { id: 'gallery', label: 'Gallery & Events', section: 'gallery' },
  { id: 'projectsResearch', label: 'Projects & Research', section: 'projects' },
  { id: 'testimonials', label: 'Testimonials', section: 'testimonials' },
];

const RESEARCH_SECTIONS: { value: CollectionSection; label: string }[] = [
  { value: 'projects', label: 'Projects' },
  { value: 'education', label: 'Education' },
  { value: 'publications', label: 'Publications' },
  { value: 'publicationCertificates', label: 'Publication certificates' },
  { value: 'researchInterests', label: 'Research interests' },
  { value: 'conferences', label: 'Conferences' },
  { value: 'companies', label: 'Business / companies' },
  { value: 'partnerTypes', label: 'Partnership types' },
  { value: 'contributions', label: 'Areas of contribution' },
];

const EMPTY_FIELDS: Partial<Record<CollectionSection, string[]>> = {
  countries: ['name', 'flagCode', 'lat', 'lng', 'purpose'],
  institutions: ['name', 'category', 'logo', 'prominent'],
  gallery: ['title', 'category', 'description', 'photos'],
  projects: ['title', 'description', 'image', 'tags'],
  education: ['degree', 'field', 'institution', 'institutionMark', 'logo', 'country', 'flagCode', 'year', 'description'],
  publications: ['title', 'type', 'year', 'venue', 'status'],
  publicationCertificates: ['title', 'detail', 'image'],
  researchInterests: ['value'],
  conferences: ['title', 'role', 'detail'],
  companies: ['name', 'role', 'sector', 'description', 'image', 'logo', 'website'],
  partnerTypes: ['title', 'description'],
  contributions: ['value'],
  testimonials: ['id', 'role', 'quote', 'name', 'title', 'organization', 'avatar'],
};

const FIELD_LABELS: Record<string, string> = {
  flagCode: 'Flag country code (ISO)',
  purpose: 'Engagement description',
  category: 'Category',
  logo: 'Logo URL',
  photos: 'Event photos (JSON array)',
  avatar: 'Portrait URL',
  image: 'Image URL',
  heroStats: 'Hero statistics (JSON)',
  aboutParagraphs: 'About paragraphs (one paragraph per line)',
  aboutStats: 'About statistics (JSON)',
  institutionMark: 'Institution initials',
  aboutPhoto: 'About section photo URL',
};

const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/15';
const NUMERIC_FIELDS = new Set(['lat', 'lng', 'year']);
const ARRAY_FIELDS = new Set(['photos', 'tags']);
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
const COUNTRY_OPTIONS = Array.from({ length: 26 * 26 }, (_, index) => {
  const code = String.fromCharCode(97 + Math.floor(index / 26), 97 + (index % 26));
  const name = regionNames.of(code.toUpperCase());
  return !name || name.toUpperCase() === code.toUpperCase() || name === 'Unknown Region'
    ? null
    : { code, name };
}).filter((country): country is { code: string; name: string } => country !== null)
  .sort((left, right) => left.name.localeCompare(right.name));

async function apiRequest<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...init.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as { error?: string };
    throw new Error(body.error ?? `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

function editableData(item: AdminItem) {
  const data: Record<string, unknown> = { ...item };
  Reflect.deleteProperty(data, 'recordId');
  Reflect.deleteProperty(data, 'order');
  return data;
}

function createEmptyItem(section: CollectionSection): Record<string, unknown> {
  return Object.fromEntries((EMPTY_FIELDS[section] ?? ['title', 'description']).map((field) => [
    field,
    ['photos', 'tags'].includes(field) ? []
      : field === 'prominent' ? false
        : NUMERIC_FIELDS.has(field) ? 0
          : '',
  ]));
}

function fieldValue(value: unknown) {
  if (Array.isArray(value) || (value && typeof value === 'object')) return JSON.stringify(value, null, 2);
  return value == null ? '' : String(value);
}

function normalizedDraft(draft: Record<string, unknown>) {
  const result = { ...draft };
  for (const field of ARRAY_FIELDS) {
    if (typeof result[field] !== 'string') continue;
    const parsed: unknown = JSON.parse(result[field]);
    if (!Array.isArray(parsed)) throw new Error(`${FIELD_LABELS[field] ?? field} must be a JSON array.`);
    result[field] = parsed;
  }
  return result;
}

export function AdminStudio() {
  const { refresh } = usePortfolioData();
  const [isOpen, setIsOpen] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [login, setLogin] = useState({ email: '', password: '' });
  const [snapshot, setSnapshot] = useState<AdminSnapshot | null>(null);
  const [tab, setTab] = useState<TabId>('profile');
  const [section, setSection] = useState<CollectionSection>('projects');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [profileDraft, setProfileDraft] = useState<Record<string, unknown>>({});
  const [aboutStatsInput, setAboutStatsInput] = useState('[]');
  const [heroStatsInput, setHeroStatsInput] = useState('[]');
  const [countrySearch, setCountrySearch] = useState('');
  const [isCountrySelectorOpen, setIsCountrySelectorOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const entries = useMemo(() => snapshot?.sections[section] ?? [], [snapshot, section]);
  const activeEntry = entries.find((entry) => entry.recordId === activeId) ?? null;
  const isNewItem = activeId === 'new';
  const fields = useMemo(() => {
    const keys = activeEntry ? Object.keys(editableData(activeEntry)) : [];
    const defined = EMPTY_FIELDS[section] ?? [];
    return [...new Set([...defined, ...keys])].filter((field) => section !== 'countries' || field !== 'flagImage');
  }, [activeEntry, section]);
  const countryQuery = countrySearch.trim().toLowerCase();
  const filteredCountries = COUNTRY_OPTIONS.filter((country) =>
    `${country.name} ${country.code}`.toLowerCase().includes(countryQuery),
  );

  useEffect(() => {
    const openStudio = () => {
      setIsOpen(true);
      setError('');
      setNotice('');
    };
    window.addEventListener('portfolio-admin-open', openStudio);
    return () => window.removeEventListener('portfolio-admin-open', openStudio);
  }, []);

  useEffect(() => {
    if (!isOpen || !token || snapshot) return;
    setBusy(true);
    apiRequest<AdminSnapshot>('/api/admin/content', token)
      .then((data) => {
        setSnapshot(data);
        setProfileDraft(data.profile);
        const about = data.profile.about as Record<string, unknown> | undefined;
        setAboutStatsInput(JSON.stringify(about?.stats ?? [], null, 2));
        setHeroStatsInput(JSON.stringify(data.profile.heroStats ?? [], null, 2));
      })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Could not load content.'))
      .finally(() => setBusy(false));
  }, [isOpen, token, snapshot]);

  useEffect(() => {
    const active = entries.find((entry) => entry.recordId === activeId);
    if (active) setDraft(editableData(active));
    else if (activeId === 'new') setDraft(createEmptyItem(section));
    else setDraft({});
  }, [activeId, entries, section]);

  const selectTab = (nextTab: TabId) => {
    setTab(nextTab);
    setError('');
    setNotice('');
    if (nextTab === 'projectsResearch') setSection('projects');
    else {
      const nextSection = TABS.find((item) => item.id === nextTab)?.section;
      if (nextSection) setSection(nextSection);
    }
    setActiveId(null);
  };

  const refreshAdminSnapshot = async () => {
    if (!token) return;
    const data = await apiRequest<AdminSnapshot>('/api/admin/content', token);
    setSnapshot(data);
    setProfileDraft(data.profile);
    const about = data.profile.about as Record<string, unknown> | undefined;
    setAboutStatsInput(JSON.stringify(about?.stats ?? [], null, 2));
    setHeroStatsInput(JSON.stringify(data.profile.heroStats ?? [], null, 2));
  };

  const submitLogin = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(login),
      });
      const body = await response.json().catch(() => ({})) as { token?: string; error?: string };
      if (response.status === 429) {
        throw new Error(body.error ?? 'Too many login attempts. Please wait 15 minutes before trying again.');
      }
      if (!response.ok) throw new Error(body.error ?? `Login failed (${response.status}). Please try again.`);
      if (!body.token) throw new Error('The login response was incomplete. Please try again.');
      setToken(body.token);
      const data = await apiRequest<AdminSnapshot>('/api/admin/content', body.token);
      setSnapshot(data);
      setProfileDraft(data.profile);
      const about = data.profile.about as Record<string, unknown> | undefined;
      setAboutStatsInput(JSON.stringify(about?.stats ?? [], null, 2));
      setHeroStatsInput(JSON.stringify(data.profile.heroStats ?? [], null, 2));
      setTab('profile');
      setError('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Admin login failed.');
    } finally {
      setBusy(false);
    }
  };

  const saveProfile = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const about = profileDraft.about as Record<string, unknown>;
      const nextProfile = {
        ...profileDraft,
        about: { ...about, paragraphs: String(aboutParagraphText).split('\n').map((line) => line.trim()).filter(Boolean), stats: JSON.parse(aboutStatsInput) },
        heroStats: JSON.parse(heroStatsInput),
      };
      await apiRequest('/api/admin/content/profile', token, { method: 'PUT', body: JSON.stringify(nextProfile) });
      await refresh();
      await refreshAdminSnapshot();
      setNotice('Profile saved and published.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save profile.');
    } finally {
      setBusy(false);
    }
  };

  const saveItem = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    setBusy(true);
    setError('');
    setNotice('');
    const method = isNewItem ? 'POST' : 'PUT';
    const endpoint = isNewItem
      ? `/api/admin/content/${section}`
      : `/api/admin/content/${section}/${activeId}`;
    try {
      await apiRequest(endpoint, token, { method, body: JSON.stringify(normalizedDraft(draft)) });
      await refresh();
      await refreshAdminSnapshot();
      setActiveId(null);
      setNotice('Content saved and published.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save content.');
    } finally {
      setBusy(false);
    }
  };

  const deleteItem = async () => {
    if (!token || !activeId || isNewItem) return;
    if (!window.confirm('Delete this content item? This cannot be undone.')) return;
    setBusy(true);
    setError('');
    try {
      await apiRequest(`/api/admin/content/${section}/${activeId}`, token, { method: 'DELETE' });
      await refresh();
      await refreshAdminSnapshot();
      setActiveId(null);
      setNotice('Content deleted.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not delete content.');
    } finally {
      setBusy(false);
    }
  };

  const reorder = async (index: number, direction: -1 | 1) => {
    if (!token || !snapshot) return;
    const reordered = [...entries];
    const target = index + direction;
    if (target < 0 || target >= reordered.length) return;
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    setBusy(true);
    setError('');
    try {
      await apiRequest(`/api/admin/content/${section}/reorder`, token, {
        method: 'PATCH',
        body: JSON.stringify({ ids: reordered.map((entry) => entry.recordId) }),
      });
      await refresh();
      await refreshAdminSnapshot();
      setNotice('Order saved.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not reorder content.');
    } finally {
      setBusy(false);
    }
  };

  const uploadImages = async (files: FileList | null, field: string) => {
    if (!token || !files?.length) return;
    setBusy(true);
    setError('');
    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => formData.append('images', file));
      const response = await apiRequest<{ urls: string[] }>('/api/admin/upload', token, { method: 'POST', body: formData });
      if (field === 'photos') {
        const addedPhotos = response.urls.map((image, index) => ({ image, alt: files[index]?.name ?? 'Event photo' }));
        setDraft((current) => ({
          ...current,
          photos: [...(Array.isArray(current.photos) ? current.photos : []), ...addedPhotos],
        }));
      } else if (field === 'profilePhoto' || field === 'aboutPhoto') {
        const profileField = field === 'profilePhoto' ? 'photo' : 'aboutPhoto';
        setProfileDraft((current) => ({ ...current, [profileField]: response.urls[0] }));
      } else {
        setDraft((current) => ({ ...current, [field]: response.urls[0] }));
      }
      setNotice('Image uploaded. Save the item to publish it.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Image upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const changeField = (field: string, rawValue: string, previous: unknown) => {
    let value: unknown = rawValue;
    if (field === 'year' && typeof previous === 'string') value = rawValue;
    else if (NUMERIC_FIELDS.has(field) || typeof previous === 'number') value = rawValue === '' ? '' : Number(rawValue);
    else if (Array.isArray(previous) || (previous && typeof previous === 'object') || ARRAY_FIELDS.has(field)) value = rawValue;
    setError('');
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const about = (profileDraft.about ?? {}) as Record<string, unknown>;
  const aboutParagraphText = Array.isArray(about.paragraphs) ? about.paragraphs.join('\n') : '';
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120]">
        <motion.button
          type="button"
          aria-label="Close admin panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 h-full w-full cursor-default bg-slate-950/60 backdrop-blur-sm"
        />

        {!token ? (
          <div className="relative flex min-h-full items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative w-full max-w-md rounded-3xl border border-gold-300/50 bg-[#FAFAF7] p-7 shadow-2xl sm:p-9"
            >
              <button onClick={() => setIsOpen(false)} className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-900" aria-label="Close admin login">
                <X className="h-5 w-5" />
              </button>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-200 bg-gold-50 text-emerald-900">
                <LockKeyhole className="h-6 w-6" />
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">Restricted Area</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#101828]">Admin Access</h2>
              <form onSubmit={submitLogin} className="mt-7 space-y-4">
                <label className="block text-sm font-medium text-slate-700">
                  Email
                  <input autoComplete="username" type="email" required value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} className={`${inputClass} mt-1.5`} />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Password
                  <input autoComplete="current-password" type="password" required value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} className={`${inputClass} mt-1.5`} />
                </label>
                {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
                <button disabled={busy} className="w-full rounded-full border border-gold-400/50 bg-gradient-to-r from-emerald-900 to-emerald-800 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg disabled:opacity-60">
                  {busy ? 'Signing in…' : 'Sign in securely'}
                </button>
              </form>
            </motion.div>
          </div>
        ) : (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-6xl flex-col bg-[#FAFAF7] shadow-2xl"
            aria-label="Admin Studio content management"
          >
            <header className="flex items-center justify-between border-b border-emerald-900/10 bg-white px-4 py-4 sm:px-7">
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-800">Admin Studio</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-[#101828] sm:text-2xl">Content Management</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setToken(null);
                    setSnapshot(null);
                    setIsOpen(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Log out</span>
                </button>
                <button type="button" onClick={() => setIsOpen(false)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label="Close Admin Studio">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 sm:px-6" aria-label="Admin content sections">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    tab === item.id ? 'bg-emerald-900 text-white shadow-sm' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {error && <p role="alert" className="mx-4 mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 sm:mx-6">{error}</p>}
            {notice && <p role="status" className="mx-4 mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 sm:mx-6">{notice}</p>}

            {tab === 'profile' ? (
              <form onSubmit={saveProfile} className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {['name', 'shortName', 'title', 'headline', 'tagline', 'email', 'phone', 'location', 'linkedin', 'photo', 'aboutPhoto'].map((field) => (
                    <label key={field} className="block text-sm font-medium capitalize text-slate-700">
                      {FIELD_LABELS[field] ?? field}
                      <input value={String(profileDraft[field] ?? '')} onChange={(event) => setProfileDraft((current) => ({ ...current, [field]: event.target.value }))} className={`${inputClass} mt-1.5`} />
                      {(field === 'photo' || field === 'aboutPhoto') && (
                        <input type="file" accept="image/*" onChange={(event) => uploadImages(event.target.files, field === 'photo' ? 'profilePhoto' : 'aboutPhoto')} className="mt-2 block w-full text-xs text-slate-500" />
                      )}
                    </label>
                  ))}
                </div>
                <label className="block text-sm font-medium text-slate-700">
                  About paragraphs
                  <textarea rows={5} value={aboutParagraphText} onChange={(event) => setProfileDraft((current) => ({ ...current, about: { ...(current.about as Record<string, unknown>), paragraphs: event.target.value.split('\n') } }))} className={`${inputClass} mt-1.5`} />
                </label>
                <div className="grid gap-4 lg:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    About statistics (JSON)
                    <textarea rows={6} value={aboutStatsInput} onChange={(event) => setAboutStatsInput(event.target.value)} className={`${inputClass} mt-1.5 font-mono text-xs`} />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Hero statistics (JSON)
                    <textarea rows={6} value={heroStatsInput} onChange={(event) => setHeroStatsInput(event.target.value)} className={`${inputClass} mt-1.5 font-mono text-xs`} />
                  </label>
                </div>
                <div className="flex justify-end border-t border-slate-200 pt-4">
                  <button disabled={busy} className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">
                    <Save className="h-4 w-4" /> Save profile
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex min-h-0 flex-1 flex-col md:flex-row">
                <div className="flex w-full shrink-0 flex-col border-b border-slate-200 bg-white md:w-72 md:border-b-0 md:border-r">
                  {tab === 'projectsResearch' && (
                    <label className="px-4 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Content type
                      <select value={section} onChange={(event) => { setSection(event.target.value as CollectionSection); setActiveId(null); }} className={`${inputClass} mt-1.5`}>
                        {RESEARCH_SECTIONS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                      </select>
                    </label>
                  )}
                  <div className="flex gap-2 overflow-x-auto p-3 md:block md:flex-1 md:space-y-1 md:overflow-y-auto">
                    {(snapshot?.sections[section] ?? []).map((item, index) => (
                      <div key={item.recordId} className={`flex shrink-0 items-center gap-1 rounded-lg border p-1 md:w-full ${activeId === item.recordId ? 'border-gold-300 bg-gold-50/70' : 'border-transparent'}`}>
                        <button type="button" onClick={() => setActiveId(item.recordId)} className="min-w-24 flex-1 truncate px-2 py-2 text-left text-xs font-medium text-slate-700 md:min-w-0">
                          {String(item.title ?? item.name ?? item.value ?? item.field ?? `Item ${index + 1}`)}
                        </button>
                        <button type="button" disabled={index === 0 || busy} onClick={() => reorder(index, -1)} className="rounded p-1 text-slate-500 hover:bg-white disabled:opacity-30" aria-label="Move item up"><ArrowUp className="h-3.5 w-3.5" /></button>
                        <button type="button" disabled={index === entries.length - 1 || busy} onClick={() => reorder(index, 1)} className="rounded p-1 text-slate-500 hover:bg-white disabled:opacity-30" aria-label="Move item down"><ArrowDown className="h-3.5 w-3.5" /></button>
                      </div>
                    ))}
                    <button type="button" onClick={() => setActiveId('new')} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-dashed border-emerald-400/60 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-50 md:mt-3 md:w-full md:justify-center">
                      <Plus className="h-4 w-4" /> Add item
                    </button>
                  </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-7">
                  {activeId ? (
                    <form onSubmit={saveItem} className="space-y-4">
                      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">{isNewItem ? 'New item' : 'Edit item'}</p>
                          <h3 className="mt-1 font-display text-xl font-semibold text-slate-950">{String(draft.title ?? draft.name ?? 'Content details')}</h3>
                        </div>
                        {!isNewItem && <button type="button" onClick={deleteItem} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"><Trash2 className="h-4 w-4" /> Delete</button>}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {fields.map((field) => {
                          const previous = draft[field];
                          const label = FIELD_LABELS[field] ?? field.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
                          const isLong = ['description', 'purpose', 'detail', 'quote', 'photos'].includes(field)
                            || (typeof previous === 'string' && previous.length > 100);
                          const isImage = /image|logo|photo|avatar/i.test(field) && field !== 'photos';
                          if (section === 'countries' && field === 'flagCode') {
                            const code = String(previous ?? '').trim().toLowerCase();
                            const selectedCountry = COUNTRY_OPTIONS.find((country) => country.code === code);
                            const countryName = selectedCountry?.name ?? String(draft.name ?? 'Select a country');
                            const customFlag = String(draft.flagImage ?? '');
                            return (
                              <div key={field} className="sm:col-span-2">
                                <p className="text-sm font-medium text-slate-700">{label}</p>
                                <div className="mt-1.5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                                  <div className="relative min-w-0">
                                    <button
                                      type="button"
                                      aria-haspopup="listbox"
                                      aria-expanded={isCountrySelectorOpen}
                                      onClick={() => {
                                        const nextOpen = !isCountrySelectorOpen;
                                        setIsCountrySelectorOpen(nextOpen);
                                        if (nextOpen) setCountrySearch('');
                                      }}
                                      className={`${inputClass} flex items-center gap-3 text-left`}
                                    >
                                      <CountryFlag code={code} className="h-6 w-9 rounded border border-slate-200" />
                                      <span className="min-w-0 flex-1 truncate">{countryName}</span>
                                      <span className="font-mono text-xs uppercase text-slate-500">{code || 'ISO'}</span>
                                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                                    </button>
                                    {isCountrySelectorOpen && (
                                      <div className="absolute left-0 top-full z-40 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
                                        <input
                                          type="search"
                                          autoFocus
                                          value={countrySearch}
                                          onChange={(event) => setCountrySearch(event.target.value)}
                                          onKeyDown={(event) => {
                                            if (event.key === 'Escape') setIsCountrySelectorOpen(false);
                                          }}
                                          placeholder="Search country or ISO code"
                                          aria-label="Search countries"
                                          className={`${inputClass} rounded-none border-0 border-b border-slate-200 focus:ring-0`}
                                        />
                                        <div role="listbox" aria-label="Countries" className="max-h-60 overflow-y-auto p-1">
                                          {filteredCountries.length ? filteredCountries.map((country) => (
                                            <button
                                              key={country.code}
                                              type="button"
                                              role="option"
                                              aria-selected={country.code === code}
                                              onClick={() => {
                                                setDraft((current) => ({ ...current, name: country.name, flagCode: country.code }));
                                                setIsCountrySelectorOpen(false);
                                                setCountrySearch('');
                                              }}
                                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-emerald-50"
                                            >
                                              <CountryFlag code={country.code} className="h-5 w-8 rounded border border-slate-200" />
                                              <span className="min-w-0 flex-1 truncate">{country.name}</span>
                                              <span className="font-mono text-xs uppercase text-slate-500">{country.code}</span>
                                            </button>
                                          )) : (
                                            <p className="px-3 py-4 text-center text-sm text-slate-500">No matching countries.</p>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex items-start gap-3 sm:min-w-56">
                                    <CountryFlag
                                      code={code}
                                      image={customFlag || undefined}
                                      alt={`${countryName} flag`}
                                      className="h-12 w-[4.5rem] rounded border border-slate-200 shadow-sm"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <p className="text-xs font-medium text-slate-600">{code ? `${countryName} (${code})` : 'Selected flag preview'}</p>
                                      <label className="mt-1.5 block text-xs text-slate-500">
                                        Upload custom flag
                                        <input
                                          type="file"
                                          accept="image/*"
                                          onChange={(event) => uploadImages(event.target.files, 'flagImage')}
                                          className="mt-1 block w-full text-[0.65rem]"
                                        />
                                      </label>
                                      {customFlag && (
                                        <button
                                          type="button"
                                          onClick={() => setDraft((current) => ({ ...current, flagImage: '' }))}
                                          className="mt-1 text-xs font-medium text-emerald-800 hover:underline"
                                        >
                                          Use ISO flag
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          }
                          if (section === 'countries' && field === 'flagImage') return null;
                          if (section === 'gallery' && field === 'photos') {
                            const photos = Array.isArray(previous) ? previous : [];
                            return (
                              <div key={field} className="sm:col-span-2">
                                <p className="text-sm font-medium text-slate-700">{label}</p>
                                {photos.length ? (
                                  <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {photos.map((photo, index) => {
                                      const photoData = photo && typeof photo === 'object' && !Array.isArray(photo)
                                        ? photo as Record<string, unknown>
                                        : {};
                                      return (
                                        <div key={`${String(photoData.image ?? index)}-${index}`} className="min-w-0 rounded-lg border border-slate-200 bg-white p-3">
                                          <img
                                            src={String(photoData.image ?? '')}
                                            alt={String(photoData.alt ?? '')}
                                            loading="lazy"
                                            className="aspect-[4/3] w-full rounded-md bg-slate-100 object-cover"
                                          />
                                          <label className="mt-3 block text-xs font-medium text-slate-600">
                                            Caption
                                            <input
                                              type="text"
                                              value={String(photoData.alt ?? '')}
                                              onChange={(event) => {
                                                const alt = event.target.value;
                                                setDraft((current) => ({
                                                  ...current,
                                                  photos: Array.isArray(current.photos)
                                                    ? current.photos.map((entry, entryIndex) => {
                                                      if (entryIndex !== index || !entry || typeof entry !== 'object' || Array.isArray(entry)) return entry;
                                                      return { ...entry, alt };
                                                    })
                                                    : [],
                                                }));
                                              }}
                                              className={`${inputClass} mt-1.5`}
                                            />
                                          </label>
                                          <div className="mt-3 flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-1">
                                              <button
                                                type="button"
                                                disabled={index === 0 || busy}
                                                aria-label={`Move photo ${index + 1} up`}
                                                title="Move up"
                                                onClick={() => setDraft((current) => {
                                                  const nextPhotos = Array.isArray(current.photos) ? [...current.photos] : [];
                                                  if (index <= 0 || index >= nextPhotos.length) return current;
                                                  [nextPhotos[index - 1], nextPhotos[index]] = [nextPhotos[index], nextPhotos[index - 1]];
                                                  return { ...current, photos: nextPhotos };
                                                })}
                                                className="rounded border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                                              >
                                                <ArrowUp className="h-4 w-4" />
                                              </button>
                                              <button
                                                type="button"
                                                disabled={index === photos.length - 1 || busy}
                                                aria-label={`Move photo ${index + 1} down`}
                                                title="Move down"
                                                onClick={() => setDraft((current) => {
                                                  const nextPhotos = Array.isArray(current.photos) ? [...current.photos] : [];
                                                  if (index < 0 || index >= nextPhotos.length - 1) return current;
                                                  [nextPhotos[index], nextPhotos[index + 1]] = [nextPhotos[index + 1], nextPhotos[index]];
                                                  return { ...current, photos: nextPhotos };
                                                })}
                                                className="rounded border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                                              >
                                                <ArrowDown className="h-4 w-4" />
                                              </button>
                                            </div>
                                            <button
                                              type="button"
                                              disabled={busy}
                                              onClick={() => setDraft((current) => ({
                                                ...current,
                                                photos: Array.isArray(current.photos)
                                                  ? current.photos.filter((_entry, entryIndex) => entryIndex !== index)
                                                  : [],
                                              }))}
                                              className="inline-flex items-center gap-1 rounded border border-red-200 px-2.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                                            >
                                              <Trash2 className="h-3.5 w-3.5" /> Delete
                                            </button>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  <p className="mt-2 rounded-lg border border-dashed border-slate-300 px-3 py-5 text-center text-sm text-slate-500">
                                    No photos added yet.
                                  </p>
                                )}
                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                  <ImagePlus className="h-4 w-4 text-emerald-800" />
                                  <input type="file" accept="image/*" multiple onChange={(event) => uploadImages(event.target.files, 'photos')} className="block w-full text-xs text-slate-500 sm:w-auto" />
                                  <span className="text-xs text-slate-500">Add photos</span>
                                </div>
                              </div>
                            );
                          }
                          return (
                            <label key={field} className={`block text-sm font-medium capitalize text-slate-700 ${isLong ? 'sm:col-span-2' : ''}`}>
                              {label}
                              {typeof previous === 'boolean' ? (
                                <span className="mt-2 flex items-center gap-2">
                                  <input type="checkbox" checked={previous} onChange={(event) => setDraft((current) => ({ ...current, [field]: event.target.checked }))} />
                                  Enabled
                                </span>
                              ) : isLong ? (
                                <textarea
                                  rows={field === 'photos' ? 8 : 4}
                                  value={fieldValue(previous)}
                                  onChange={(event) => changeField(field, event.target.value, previous)}
                                  className={`${inputClass} mt-1.5 ${field === 'photos' ? 'font-mono text-xs' : ''}`}
                                  placeholder={field === 'photos' ? '[{"image":"/uploads/photo.jpg","alt":"Description"}]' : ''}
                                />
                              ) : (
                                <input
                                  type={typeof previous === 'number' ? 'number' : 'text'}
                                  value={fieldValue(previous)}
                                  onChange={(event) => changeField(field, event.target.value, previous)}
                                  className={`${inputClass} mt-1.5`}
                                />
                              )}
                              {isImage && (
                                <span className="mt-2 flex items-center gap-2">
                                  <ImagePlus className="h-4 w-4 text-emerald-800" />
                                  <input type="file" accept="image/*" onChange={(event) => uploadImages(event.target.files, field)} className="block w-full text-xs text-slate-500" />
                                </span>
                              )}
                              {tab === 'projectsResearch' && field === 'image' && String(previous ?? '').trim() && (
                                <img
                                  src={String(previous)}
                                  alt="Image URL preview"
                                  loading="lazy"
                                  decoding="async"
                                  className="mt-2 h-24 w-36 rounded-md border border-slate-200 bg-slate-50 object-cover"
                                />
                              )}
                              {field === 'photos' && (
                                <span className="mt-2 flex items-center gap-2">
                                  <ImagePlus className="h-4 w-4 text-emerald-800" />
                                  <input type="file" accept="image/*" multiple onChange={(event) => uploadImages(event.target.files, 'photos')} className="block w-full text-xs text-slate-500" />
                                  <span className="whitespace-nowrap text-xs text-slate-500">Add photos</span>
                                </span>
                              )}
                            </label>
                          );
                        })}
                      </div>
                      <div className="flex justify-end border-t border-slate-200 pt-4">
                        <button disabled={busy} className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">
                          <Save className="h-4 w-4" /> Save and publish
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex h-full min-h-52 flex-col items-center justify-center text-center">
                      <p className="font-display text-xl font-semibold text-slate-900">Select content to edit</p>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">Choose an item from the list or add a new item. Saved edits publish to the portfolio immediately.</p>
                      {busy && <p className="mt-3 text-sm text-emerald-800">Loading content…</p>}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.aside>
        )}
      </div>
    </AnimatePresence>
  );
}
