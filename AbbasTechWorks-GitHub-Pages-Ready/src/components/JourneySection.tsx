import { useEffect, useState, type FormEvent } from 'react';
import { Briefcase, GraduationCap, Pencil, Plus, Trash2, X } from 'lucide-react';
import type { JourneyEntry, JourneyKind } from '../types/portfolio';
import { useReveal } from '../hooks/useReveal';

const STORAGE_KEY = 'abbastechworks_journey_v1';

interface EntryFormState {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
}

const EMPTY_FORM: EntryFormState = {
  role: '',
  organization: '',
  period: '',
  location: '',
  description: '',
};

function readStoredEntries(): JourneyEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is JourneyEntry =>
        item &&
        typeof item.id === 'string' &&
        (item.kind === 'experience' || item.kind === 'education') &&
        typeof item.role === 'string' &&
        typeof item.organization === 'string' &&
        typeof item.period === 'string' &&
        typeof item.description === 'string'
    );
  } catch {
    return [];
  }
}

interface JourneyColumnProps {
  kind: JourneyKind;
  title: string;
  subtitle: string;
  emptyHeading: string;
  emptyBody: string;
  addLabel: string;
  entries: JourneyEntry[];
  onAdd: (kind: JourneyKind) => void;
  onEdit: (entry: JourneyEntry) => void;
  onDelete: (id: string) => void;
}

function JourneyColumn({
  kind,
  title,
  subtitle,
  emptyHeading,
  emptyBody,
  addLabel,
  entries,
  onAdd,
  onEdit,
  onDelete,
}: JourneyColumnProps) {
  const Icon = kind === 'experience' ? Briefcase : GraduationCap;

  return (
    <div className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-blue-300">
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">{title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAdd(kind)}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          {addLabel}
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="flex flex-1 flex-col items-start justify-center py-10">
          <p className="text-base font-medium text-zinc-200">{emptyHeading}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            {emptyBody}
          </p>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-white/[0.07]">
          {entries.map((entry) => (
            <li key={entry.id} className="py-5 last:pb-0">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-[var(--font-mono)] tabular-nums text-blue-300/90">
                      {entry.period}
                    </span>
                    {entry.location && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span>{entry.location}</span>
                      </>
                    )}
                  </div>
                  <h4 className="mt-1.5 text-base font-semibold text-white">
                    {entry.role}
                  </h4>
                  <p className="text-sm font-medium text-zinc-300">
                    {entry.organization}
                  </p>
                  {entry.description && (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {entry.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onEdit(entry)}
                    aria-label={`Edit ${entry.role}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(entry.id)}
                    aria-label={`Delete ${entry.role}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function JourneySection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const [entries, setEntries] = useState<JourneyEntry[]>(() => readStoredEntries());
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeKind, setActiveKind] = useState<JourneyKind>('experience');
  const [form, setForm] = useState<EntryFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota issues
    }
  }, [entries]);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  const experienceEntries = entries.filter((item) => item.kind === 'experience');
  const educationEntries = entries.filter((item) => item.kind === 'education');

  const openAddModal = (kind: JourneyKind) => {
    setActiveKind(kind);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (entry: JourneyEntry) => {
    setActiveKind(entry.kind);
    setEditingId(entry.id);
    setForm({
      role: entry.role,
      organization: entry.organization,
      period: entry.period,
      location: entry.location ?? '',
      description: entry.description,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const role = form.role.trim();
    const organization = form.organization.trim();
    const period = form.period.trim();

    if (!role || !organization || !period) {
      setFormError('Please fill in the title, organization, and dates.');
      return;
    }

    if (editingId) {
      setEntries((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                role,
                organization,
                period,
                location: form.location.trim() || undefined,
                description: form.description.trim(),
              }
            : item
        )
      );
    } else {
      const next: JourneyEntry = {
        id: `${activeKind}-${Date.now()}`,
        kind: activeKind,
        role,
        organization,
        period,
        location: form.location.trim() || undefined,
        description: form.description.trim(),
      };
      setEntries((prev) => [next, ...prev]);
    }

    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
  };

  const isExperience = activeKind === 'experience';

  return (
    <section
      id="journey"
      ref={ref}
      className={`border-b border-white/[0.07] py-20 sm:py-24 lg:py-28 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Experience &amp; Education
            </h2>
            <p className="mt-3 max-w-2xl text-base text-zinc-400">
              Kept intentionally clean of placeholder entries. Add, edit, or remove your real roles, internships, degrees, and certifications directly here.
            </p>
          </div>
          <p className="text-xs text-zinc-500 whitespace-nowrap shrink-0">
            Saved in this browser
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          <JourneyColumn
            kind="experience"
            title="Experience"
            subtitle="Roles, freelance engineering, or research work"
            emptyHeading="No experience entries added yet"
            emptyBody="Use Add Experience to record verified internships, freelance projects, lab work, or engineering roles with dates and outcomes."
            addLabel="Add Experience"
            entries={experienceEntries}
            onAdd={openAddModal}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />

          <JourneyColumn
            kind="education"
            title="Education"
            subtitle="Degrees, coursework, and technical certifications"
            emptyHeading="No education entries added yet"
            emptyBody="Use Add Education to add your university degree, graduation timeline, focus coursework, or relevant technical certifications."
            addLabel="Add Education"
            entries={educationEntries}
            onAdd={openAddModal}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* Add / Edit Entry Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journey-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white/12 bg-[#0b0b11] p-6 sm:p-7 shadow-2xl animate-modal-enter">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <h3
                id="journey-modal-title"
                className="text-xl font-semibold tracking-tight text-white"
              >
                {editingId
                  ? `Edit ${isExperience ? 'Experience' : 'Education'}`
                  : `Add ${isExperience ? 'Experience' : 'Education'}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close form"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="journey-role"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {isExperience ? 'Role / Position' : 'Degree / Program'}
                </label>
                <input
                  id="journey-role"
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder={
                    isExperience
                      ? 'e.g., Embedded Systems Engineer'
                      : 'e.g., B.Sc. in Computer Engineering'
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="journey-org"
                  className="block text-xs font-medium text-zinc-300"
                >
                  {isExperience ? 'Company / Organization' : 'University / Institution'}
                </label>
                <input
                  id="journey-org"
                  type="text"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder={
                    isExperience ? 'e.g., Organization Name' : 'e.g., University Name'
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="journey-period"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Time Period
                  </label>
                  <input
                    id="journey-period"
                    type="text"
                    value={form.period}
                    onChange={(e) => setForm({ ...form, period: e.target.value })}
                    placeholder="e.g., 2024 – Present"
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="journey-location"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Location (optional)
                  </label>
                  <input
                    id="journey-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g., Remote"
                    className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="journey-description"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Summary &amp; Key Work (optional)
                </label>
                <textarea
                  id="journey-description"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder={
                    isExperience
                      ? 'Briefly describe what you built, designed, or maintained.'
                      : 'Relevant coursework, lab focus, or honors.'
                  }
                  className="mt-1.5 w-full resize-none rounded-lg border border-white/12 bg-[#07070b] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-red-300" role="alert">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {editingId ? 'Save Changes' : 'Add Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
