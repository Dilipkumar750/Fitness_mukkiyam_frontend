import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaExternalLinkAlt } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';
import ImageWithFallback from '../../Components/ImageWithFallback';

const BLOG_CATEGORIES = ['Training Science', 'Home Nutrition', 'Mobility & Yoga', 'Consistency'];

const EMPTY_SECTION = () => ({ heading: '', body: '' });

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: 'Training Science',
  author: 'Coach Karthik Raja',
  date: '',
  readTime: '5 min read',
  image: '/src/assets/images/program_hiit_strength_1796481094490.jpg',
  relatedPlan: '8-Week Metabolic Fat Blast',
  status: 'published',
  excerpt: '',
  keyTakeawaysText: '',
  sections: [EMPTY_SECTION()],
};

export default function BlogsManager({ onNotify, onDataChanged }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All Articles');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getBlogs({ includeDrafts: 'true' });
      setBlogs(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load blogs', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getBlogs({ includeDrafts: 'true' })
      .then((res) => {
        if (active) setBlogs(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load blogs', 'error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    });
    setModalOpen(true);
  };

  const openEdit = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title || '',
      slug: post.slug || '',
      category: post.category || 'Training Science',
      author: post.author || '',
      date: post.date || '',
      readTime: post.readTime || '5 min read',
      image: post.image || '/src/assets/images/program_hiit_strength_1796481094490.jpg',
      relatedPlan: post.relatedPlan || '',
      status: post.status === 'draft' ? 'draft' : 'published',
      excerpt: post.excerpt || '',
      keyTakeawaysText: (post.keyTakeaways || []).join('\n'),
      sections:
        Array.isArray(post.sections) && post.sections.length > 0
          ? post.sections
          : [EMPTY_SECTION()],
    });
    setModalOpen(true);
  };

  const updateSection = (idx, field, value) => {
    setForm((prev) => {
      const next = [...prev.sections];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, sections: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title,
      slug: form.slug,
      category: form.category,
      author: form.author,
      date: form.date,
      readTime: form.readTime,
      image: form.image,
      relatedPlan: form.relatedPlan,
      status: form.status,
      excerpt: form.excerpt,
      keyTakeaways: form.keyTakeawaysText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      sections: form.sections.filter((s) => s.heading.trim() || s.body.trim()),
    };

    try {
      if (editingId) {
        await api.updateBlog(editingId, payload);
        onNotify('Blog article updated.');
      } else {
        await api.createBlog(payload);
        onNotify('Blog article published.');
      }
      setModalOpen(false);
      await loadBlogs();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save article', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post) => {
    if (!window.confirm(`Delete blog "${post.title}"?`)) return;
    try {
      await api.deleteBlog(post.id);
      onNotify(`Deleted "${post.title}".`);
      await loadBlogs();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const visible =
    categoryFilter === 'All Articles'
      ? blogs
      : blogs.filter((b) => b.category === categoryFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">05 / FITNESS JOURNAL</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Blogs Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Write, edit, and organize coach articles, key takeaways, and sections for /blogs.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Write Article</span>
        </button>
      </div>

      <div className="inline-flex flex-wrap border border-white/15 bg-[#0E0E0E]">
        {['All Articles', ...BLOG_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
              categoryFilter === cat
                ? 'bg-[#FF5A00] text-white'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading blog articles...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#0E0E0E]">
          {visible.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between border-b border-white/15"
            >
              <div>
                <div className="aspect-[16/9] bg-[#141414] border-b border-white/15 overflow-hidden relative">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    fallbackTitle={post.category}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 font-mono text-[10px] uppercase px-2.5 py-1 font-bold ${
                      post.status === 'draft'
                        ? 'bg-yellow-500 text-black'
                        : 'bg-[#FF5A00] text-white'
                    }`}
                  >
                    {post.status === 'draft' ? 'Draft' : 'Published'}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400">
                    <span className="text-[#FF5A00] font-semibold">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-white leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <p className="font-mono text-[11px] text-neutral-500 pt-1">
                    {post.author} · {post.date}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-white/15 bg-[#141414] flex items-center justify-between gap-2">
                <a
                  href={`/blogs/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-neutral-300 hover:text-[#FF5A00] inline-flex items-center gap-1.5"
                >
                  <span>Preview</span>
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(post)}
                    className="px-3.5 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FaEdit />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post)}
                    className="px-3.5 py-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FaTrash />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Blog Article' : 'Publish New Article'}
        subtitle="Blogs CMS"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-mono text-xs text-neutral-300 mb-1">
                ARTICLE TITLE *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">
                URL SLUG (OPTIONAL)
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="auto-generated-from-title"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">CATEGORY</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              >
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">AUTHOR</label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">DATE</label>
              <input
                type="text"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">READ TIME</label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">STATUS</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">
                RELATED TRAINING PLAN
              </label>
              <input
                type="text"
                value={form.relatedPlan}
                onChange={(e) => setForm({ ...form, relatedPlan: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">COVER IMAGE</label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">EXCERPT *</label>
            <textarea
              rows="2"
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">
              KEY TAKEAWAYS (ONE PER LINE)
            </label>
            <textarea
              rows="3"
              value={form.keyTakeawaysText}
              onChange={(e) => setForm({ ...form, keyTakeawaysText: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
            />
          </div>

          <div className="space-y-3 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">ARTICLE SECTIONS</span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, sections: [...prev.sections, EMPTY_SECTION()] }))
                }
                className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5A00] text-xs font-semibold text-white"
              >
                + Add Section
              </button>
            </div>

            {form.sections.map((sec, idx) => (
              <div key={idx} className="p-4 bg-[#141414] border border-white/15 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-neutral-400">SECTION #{idx + 1}</span>
                  {form.sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          sections: prev.sections.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Section heading"
                  value={sec.heading}
                  onChange={(e) => updateSection(idx, 'heading', e.target.value)}
                  className="w-full px-3 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                />
                <textarea
                  rows="3"
                  placeholder="Section paragraph..."
                  value={sec.body}
                  onChange={(e) => updateSection(idx, 'body', e.target.value)}
                  className="w-full px-3 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                />
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/15 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 border border-white/20 text-xs font-bold text-neutral-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Article'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
