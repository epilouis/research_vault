import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './research-library.css';

const rootNode = document.getElementById('research-library-react-root');
const legacyNode = document.getElementById('research-library-legacy');

// Claim the library UI immediately when the bundle loads. This prevents the
// classic PHP fallback from auto-submitting while React is still booting.
if (rootNode) {
  document.documentElement.dataset.researchLibrary = 'react-booting';
  rootNode.style.display = '';
  if (legacyNode) legacyNode.hidden = true;
}

function debounceValue(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(String(value).replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function buildQuery(filters, page = 1) {
  const params = new URLSearchParams();
  const values = { ...filters, page };
  Object.entries(values).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined && !(key === 'sort' && value === 'newest') && !(key === 'page' && Number(value) === 1)) {
      params.set(key, String(value));
    }
  });
  return params;
}

function LoadingBar({ active }) {
  return <div className={`rv-library-loadingbar ${active ? 'active' : ''}`} aria-hidden="true"><span /></div>;
}

function CorrectionNotice({ corrections }) {
  const search = corrections?.search;
  const author = corrections?.author;
  if (!search?.changed && !author?.changed) return null;
  return (
    <div className="rv-library-correction" role="status">
      <span className="font-semibold">✨ Typo-tolerant search:</span>{' '}
      {search?.changed && <>interpreted <strong>{search.original}</strong> as <strong>{search.corrected}</strong>. </>}
      {author?.changed && <>Author interpreted <strong>{author.original}</strong> as <strong>{author.corrected}</strong>.</>}
    </div>
  );
}

function ResearchCard({ item }) {
  const shortDoi = item.doi ? `${item.doi.slice(0, 15)}${item.doi.length > 15 ? '…' : ''}` : 'Research Vault';
  const abstract = item.abstract || '';
  const preview = abstract.length > 150 ? `${abstract.slice(0, 150)}…` : abstract;
  return (
    <article className="modal-research-item rv-library-card">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 min-w-0">
          <span className="badge" style={{ background: 'rgba(34, 197, 94, 0.15)', color: '#22c55e', borderColor: 'rgba(34, 197, 94, 0.3)' }}>
            🔑 {shortDoi}
          </span>
          <h4>{item.title}</h4>
          <div className="flex flex-wrap gap-2 mb-2">
            {item.strand && <span className="badge badge-purple">🎓 {item.strand}</span>}
            {item.uploaded_at && <span className="badge badge-yellow">📅 Uploaded: {formatDate(item.uploaded_at)}</span>}
            {item.year && <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', borderColor: 'rgba(59, 130, 246, 0.3)' }}>📅 Year: {item.year}</span>}
            {item.date_published && <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)' }}>🗓️ Published: {formatDate(item.date_published)}</span>}
          </div>
          {item.uploader && <p><span style={{ color: 'var(--primary-color)' }}>👤</span> {item.uploader}</p>}
          {item.authors && <p><span style={{ color: 'var(--primary-color)' }}>✍️</span> {item.authors}</p>}
          {preview && <p className="mt-2 line-clamp-2">{preview}</p>}
        </div>
        <div className="flex md:flex-col gap-2 shrink-0">
          <a href={`research.php?doi=${encodeURIComponent(item.doi)}`} className="btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline">👁️ View</a>
          {item.can_admin_download && <a href={`download_pdf.php?doi=${encodeURIComponent(item.doi)}`} className="btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline">📥 Admin Download</a>}
        </div>
      </div>
    </article>
  );
}

function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null;
  const max = 5;
  let start = Math.max(1, page - Math.floor(max / 2));
  let end = Math.min(totalPages, start + max - 1);
  if (end - start + 1 < max) start = Math.max(1, end - max + 1);
  const pages = [];
  for (let p = start; p <= end; p += 1) pages.push(p);

  return (
    <nav className="pagination mt-8" aria-label="Research pages">
      {page > 1 && <>
        <button type="button" className="page-btn" onClick={() => onPage(1)}>« First</button>
        <button type="button" className="page-btn" onClick={() => onPage(page - 1)}>‹ Prev</button>
      </>}
      {pages.map((p) => <button type="button" key={p} className={`page-btn ${p === page ? 'active' : ''}`} aria-current={p === page ? 'page' : undefined} onClick={() => onPage(p)}>{p}</button>)}
      {page < totalPages && <>
        <button type="button" className="page-btn" onClick={() => onPage(page + 1)}>Next ›</button>
        <button type="button" className="page-btn" onClick={() => onPage(totalPages)}>Last »</button>
      </>}
    </nav>
  );
}

function LibraryApp({ config }) {
  const initial = config.initialFilters || {};
  const [filters, setFilters] = useState({
    search: initial.search || '',
    strand: initial.strand || '',
    author: initial.author || '',
    year_from: initial.year_from || '',
    year_to: initial.year_to || '',
    sort: initial.sort || 'newest',
  });
  const [page, setPage] = useState(Number(initial.page || 1));
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [advancedOpen, setAdvancedOpen] = useState(Boolean(filters.author || filters.year_from || filters.year_to));
  const requestId = useRef(0);
  const debouncedSearch = debounceValue(filters.search, 500);
  const debouncedAuthor = debounceValue(filters.author, 450);
  const debouncedYearFrom = debounceValue(filters.year_from, 300);
  const debouncedYearTo = debounceValue(filters.year_to, 300);

  const requestFilters = useMemo(() => ({
    ...filters,
    search: debouncedSearch,
    author: debouncedAuthor,
    year_from: debouncedYearFrom,
    year_to: debouncedYearTo,
  }), [filters, debouncedSearch, debouncedAuthor, debouncedYearFrom, debouncedYearTo]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, debouncedAuthor, debouncedYearFrom, debouncedYearTo, filters.strand, filters.sort]);

  useEffect(() => {
    const controller = new AbortController();
    const id = ++requestId.current;
    const params = buildQuery(requestFilters, page);
    setLoading(true);
    setError('');

    fetch(`${config.apiUrl}?${params.toString()}`, { credentials: 'same-origin', signal: controller.signal, headers: { Accept: 'application/json' } })
      .then(async (response) => {
        const payload = await response.json().catch(() => null);
        if (!response.ok || !payload?.success) throw new Error(payload?.message || 'Could not load research papers.');
        return payload;
      })
      .then((payload) => {
        if (id !== requestId.current) return;
        setData(payload);
        setLoading(false);
        if (legacyNode) legacyNode.hidden = true;
        if (rootNode) rootNode.style.display = '';
        document.documentElement.dataset.researchLibrary = 'react';
        console.info('[Research Vault] React research library v3 mounted — no navigation on typing.');

        // Keep the document URL stable while live-searching. This avoids any browser/extension
        // reacting to history changes during typing. The page never navigates here.
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (id !== requestId.current) return;
        setLoading(false);
        setError(err.message || 'Could not load research papers.');
        if (!data) {
          if (legacyNode) legacyNode.hidden = false;
          if (rootNode) rootNode.style.display = 'none';
          document.documentElement.dataset.researchLibrary = 'failed';
          console.warn('[Research Vault] React research library failed; classic PHP library remains active. Typing will not auto-submit.', err);
        }
      });

    return () => controller.abort();
  }, [config.apiUrl, requestFilters, page]);

  function update(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function clearFilters() {
    setFilters({ search: '', strand: '', author: '', year_from: '', year_to: '', sort: 'newest' });
    setPage(1);
  }

  const pagination = data?.pagination || { page, total_pages: 1, total: 0, from: 0, to: 0 };
  const strands = data?.strands || config.initialStrands || [];

  return (
    <section className="rv-react-library" aria-busy={loading ? 'true' : 'false'}>
      <LoadingBar active={loading} />
      <div className="modal-filter-section mb-6">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="lg:col-span-2">
              <label htmlFor="rvReactSearch" className="block text-sm font-medium mb-1">Keywords or ResearchVault ID</label>
              <input id="rvReactSearch" className="form-input w-full" value={filters.search} onChange={(e) => update('search', e.target.value)} placeholder="🔍 Title, abstract, author, uploader, ID..." autoComplete="off" />
              <span className="rv-live-hint">{loading ? 'Searching…' : 'Results update while you type'}</span>
            </div>
            <div>
              <label htmlFor="rvReactStrand" className="block text-sm font-medium mb-1">Strand</label>
              <select id="rvReactStrand" className="form-input w-full" value={filters.strand} onChange={(e) => update('strand', e.target.value)}>
                <option value="">🎓 All Strands</option>
                {strands.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="rvReactSort" className="block text-sm font-medium mb-1">Sort by</label>
              <select id="rvReactSort" className="form-input w-full" value={filters.sort} onChange={(e) => update('sort', e.target.value)}>
                <option value="newest">Newest uploads</option>
                <option value="oldest">Oldest uploads</option>
                <option value="title_az">Title A–Z</option>
                <option value="title_za">Title Z–A</option>
                <option value="most_downloaded">Most downloaded</option>
                <option value="highest_rated">Highest rated</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
            <button type="button" className="rv-advanced-toggle" aria-expanded={advancedOpen} onClick={() => setAdvancedOpen((open) => !open)}>
              ⚙️ Advanced Filters <span>{advancedOpen ? '▴' : '▾'}</span>
            </button>
            {advancedOpen && <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
              <div>
                <label htmlFor="rvReactAuthor" className="block text-sm font-medium mb-1">Research author</label>
                <input id="rvReactAuthor" className="form-input w-full" value={filters.author} onChange={(e) => update('author', e.target.value)} placeholder="e.g. Juan Dela Cruz" />
              </div>
              <div>
                <label htmlFor="rvReactYearFrom" className="block text-sm font-medium mb-1">Year from</label>
                <input id="rvReactYearFrom" type="number" min="1900" max={config.maxYear} className="form-input w-full" value={filters.year_from} onChange={(e) => update('year_from', e.target.value)} placeholder="2022" />
              </div>
              <div>
                <label htmlFor="rvReactYearTo" className="block text-sm font-medium mb-1">Year to</label>
                <input id="rvReactYearTo" type="number" min="1900" max={config.maxYear} className="form-input w-full" value={filters.year_to} onChange={(e) => update('year_to', e.target.value)} placeholder="2026" />
              </div>
            </div>}
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <button type="button" onClick={clearFilters} className="btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2">🔄 Clear Filters</button>
            <a href={`${config.semanticUrl}${filters.search ? `?q=${encodeURIComponent(filters.search)}` : ''}`} className="btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 no-underline" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)', color: 'white' }}>🧠 Search by Meaning</a>
            <span className="rv-live-status" role="status" aria-live="polite">{loading ? 'Updating library…' : `${pagination.total} paper${pagination.total === 1 ? '' : 's'} found`}</span>
          </div>
        </form>
      </div>

      {error && <div className="rv-library-error">⚠️ {error}</div>}
      <CorrectionNotice corrections={data?.corrections} />

      <div className="modal-research-list space-y-4 rv-library-results">
        {data?.items?.length ? data.items.map((item) => <ResearchCard key={item.id} item={item} />) : (!loading && <div className="text-center py-8" style={{ color: 'var(--text-secondary)' }}><div className="text-5xl mb-4">📭</div><p>No research papers found</p><p className="mt-2">Try adjusting your search filters</p></div>)}
      </div>

      <Pagination page={Number(pagination.page || 1)} totalPages={Number(pagination.total_pages || 1)} onPage={setPage} />
      <div className="text-center mt-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
        Showing {pagination.from || 0} to {pagination.to || 0} of {pagination.total || 0} research papers
      </div>
    </section>
  );
}

if (rootNode) {
  let config = {};
  try {
    config = JSON.parse(rootNode.dataset.config || '{}');
  } catch (error) {
    console.error('[Research Vault] Could not parse research library configuration.', error);
  }
  createRoot(rootNode).render(<LibraryApp config={config} />);
}
