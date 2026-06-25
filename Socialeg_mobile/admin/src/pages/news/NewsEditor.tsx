import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { newsApi, News } from '../../services/api/news';

// ======================================================================
// IMAGE DIMENSION CONSTANTS
// ======================================================================
const IMAGE_MIN_WIDTH = 1200;
const IMAGE_MIN_HEIGHT = 675;
const IMAGE_ASPECT_LABEL = '16:9';

// ======================================================================
// AUTOCOMPLETE INPUT COMPONENT
// ======================================================================
interface AutocompleteInputProps {
  value: string;
  onChange: (val: string) => void;
  suggestions: string[];
  placeholder: string;
  label: string;
  labelStyle: React.CSSProperties;
  inputStyle: React.CSSProperties;
}

const AutocompleteInput: React.FC<AutocompleteInputProps> = ({
  value, onChange, suggestions, placeholder, label, labelStyle, inputStyle
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => { setQuery(value); }, [value]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = suggestions.filter(s =>
    s.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div ref={ref} style={{ position: 'relative', marginBottom: '24px' }}>
      <label style={labelStyle}>{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        style={{ ...inputStyle, marginTop: '8px' }}
      />
      {open && filtered.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 20,
          backgroundColor: 'var(--md-sys-color-surface-container)',
          border: '1px solid var(--md-sys-color-outline-variant)',
          borderRadius: '0 0 8px 8px',
          maxHeight: '180px', overflowY: 'auto',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
        }}>
          {filtered.map((s, i) => (
            <div key={i}
              onClick={() => { onChange(s); setQuery(s); setOpen(false); }}
              style={{
                padding: '10px 16px', cursor: 'pointer', fontSize: '14px',
                color: 'var(--md-sys-color-on-surface)',
                backgroundColor: 'transparent',
                transition: 'background-color 0.15s'
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-variant)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ======================================================================
// MARKDOWN TOOLBAR COMPONENT
// ======================================================================
interface MarkdownToolbarProps {
  onAction: (type: string) => void;
}

const MarkdownToolbar: React.FC<MarkdownToolbarProps> = ({ onAction }) => {
  const btnBase: React.CSSProperties = {
    background: 'none', border: 'none',
    color: 'var(--md-sys-color-on-surface-variant)',
    padding: '6px 8px', borderRadius: '8px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'background-color 0.15s, color 0.15s',
  };
  const sep = <div style={{ width: '1px', backgroundColor: 'var(--md-sys-color-outline-variant)', margin: '4px 6px' }} />;

  const tools: { icon: string; action: string; title: string }[] = [
    { icon: 'format_bold', action: 'bold', title: 'Gras (Ctrl+B)' },
    { icon: 'format_italic', action: 'italic', title: 'Italique (Ctrl+I)' },
    { icon: 'format_underlined', action: 'underline', title: 'Souligné' },
    { icon: 'strikethrough_s', action: 'strikethrough', title: 'Barré' },
  ];
  const tools2: { icon: string; action: string; title: string }[] = [
    { icon: 'title', action: 'heading', title: 'Titre (## )' },
    { icon: 'format_quote', action: 'quote', title: 'Citation' },
    { icon: 'code', action: 'code', title: 'Code inline' },
  ];
  const tools3: { icon: string; action: string; title: string }[] = [
    { icon: 'format_list_bulleted', action: 'ul', title: 'Liste à puces' },
    { icon: 'format_list_numbered', action: 'ol', title: 'Liste numérotée' },
  ];
  const tools4: { icon: string; action: string; title: string }[] = [
    { icon: 'link', action: 'link', title: 'Lien' },
    { icon: 'image', action: 'image', title: 'Image en ligne' },
    { icon: 'horizontal_rule', action: 'hr', title: 'Séparateur' },
  ];

  const renderGroup = (group: typeof tools) => group.map(t => (
    <button key={t.action} type="button" style={btnBase}
      onClick={() => onAction(t.action)} title={t.title}
      onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-variant)'; e.currentTarget.style.color = 'var(--md-sys-color-primary)'; }}
      onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--md-sys-color-on-surface-variant)'; }}
    >
      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{t.icon}</span>
    </button>
  ));

  return (
    <div style={{
      display: 'flex', gap: '2px', padding: '8px 4px', flexWrap: 'wrap',
      borderTop: '1px solid var(--md-sys-color-outline-variant)',
      borderBottom: '1px solid var(--md-sys-color-outline-variant)',
      marginBottom: '24px',
    }}>
      {renderGroup(tools)}{sep}{renderGroup(tools2)}{sep}{renderGroup(tools3)}{sep}{renderGroup(tools4)}
    </div>
  );
};

// ======================================================================
// MAIN EDITOR COMPONENT
// ======================================================================
const NewsEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isNew = !id;

  const [formData, setFormData] = useState<Partial<News>>({
    title: '', excerpt: '', status: 'draft', content: '',
    colorHex: '#4A7FC1', category: '', author: '', imageUrl: ''
  });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Taxonomy state
  const [categories, setCategories] = useState<string[]>([]);
  const [authors, setAuthors] = useState<string[]>([]);

  // Image validation state
  const [imageStatus, setImageStatus] = useState<'idle' | 'loading' | 'valid' | 'error'>('idle');
  const [imageError, setImageError] = useState('');
  const [imageDims, setImageDims] = useState<{ w: number; h: number } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // ------------------------------------------------------------------
  // Data fetching
  // ------------------------------------------------------------------
  useEffect(() => {
    if (!isNew && id) fetchNewsDetail(id);
    fetchTaxonomies();
  }, [id, isNew]);

  const fetchTaxonomies = async () => {
    try {
      const [cats, auths] = await Promise.all([
        newsApi.getCategories(),
        newsApi.getAuthors()
      ]);
      setCategories(cats);
      setAuthors(auths);
    } catch (e) { console.warn('Taxonomy fetch failed', e); }
  };

  const fetchNewsDetail = async (newsId: string) => {
    try {
      setLoading(true);
      const data = await newsApi.getById(newsId);
      setFormData(data);
      setHasUnsavedChanges(false);
      if (data.imageUrl) validateImageUrl(data.imageUrl);
    } catch (err) {
      console.error('Error fetching news details:', err);
      alert("Erreur lors du chargement de l'actualité.");
      navigate('/news');
    } finally { setLoading(false); }
  };

  // ------------------------------------------------------------------
  // Field change helper
  // ------------------------------------------------------------------
  const handleFieldChange = (field: keyof News, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  // ------------------------------------------------------------------
  // Image validation
  // ------------------------------------------------------------------
  const validateImageUrl = useCallback((url: string) => {
    if (!url || !url.startsWith('http')) {
      setImageStatus('idle'); setImageError(''); setImageDims(null);
      return;
    }
    setImageStatus('loading'); setImageError(''); setImageDims(null);

    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      setImageDims({ w, h });
      if (w < IMAGE_MIN_WIDTH || h < IMAGE_MIN_HEIGHT) {
        setImageStatus('error');
        setImageError(
          `Dimensions insuffisantes : ${w}×${h}px. Minimum requis : ${IMAGE_MIN_WIDTH}×${IMAGE_MIN_HEIGHT}px (${IMAGE_ASPECT_LABEL}).`
        );
      } else {
        setImageStatus('valid');
        setImageError('');
      }
    };
    img.onerror = () => {
      setImageStatus('error');
      setImageError("Impossible de charger l'image. Vérifiez l'URL.");
      setImageDims(null);
    };
    img.src = url;
  }, []);

  // Debounced image validation on URL change
  const imageDebounceRef = useRef<ReturnType<typeof setTimeout>>();
  const handleImageUrlChange = (url: string) => {
    handleFieldChange('imageUrl', url);
    clearTimeout(imageDebounceRef.current);
    imageDebounceRef.current = setTimeout(() => validateImageUrl(url), 600);
  };

  // ------------------------------------------------------------------
  // Submit
  // ------------------------------------------------------------------
  const canSubmit = () => {
    if (!formData.title || !formData.content) return false;
    if (imageStatus === 'error') return false;
    if (!hasUnsavedChanges && !isNew) return false;
    return true;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.title || !formData.content) {
      alert('Le titre et le contenu sont obligatoires.');
      return;
    }
    if (imageStatus === 'error') {
      alert("L'image ne respecte pas les dimensions requises. Corrigez avant de sauvegarder.");
      return;
    }
    try {
      setSaving(true);
      if (isNew) { await newsApi.create(formData as News); }
      else if (id) { await newsApi.update(id, formData as News); }
      setHasUnsavedChanges(false);
      navigate('/news');
    } catch (err) {
      console.error('Error saving news:', err);
      alert("Erreur lors de l'enregistrement");
    } finally { setSaving(false); }
  };

  // ------------------------------------------------------------------
  // Markdown toolbar actions
  // ------------------------------------------------------------------
  const performMarkdownAction = (action: string) => {
    const ta = textareaRef.current;
    if (!ta) return;

    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const text = formData.content || '';
    const sel = text.substring(start, end);
    const before = text.substring(0, start);
    const after = text.substring(end);

    let insert = '';
    let cursorOffset = 0;

    switch (action) {
      case 'bold':      insert = `**${sel || 'texte en gras'}**`; cursorOffset = 2; break;
      case 'italic':    insert = `*${sel || 'texte en italique'}*`; cursorOffset = 1; break;
      case 'underline': insert = `<u>${sel || 'texte souligné'}</u>`; cursorOffset = 3; break;
      case 'strikethrough': insert = `~~${sel || 'texte barré'}~~`; cursorOffset = 2; break;
      case 'heading':   insert = `\n## ${sel || 'Titre'}\n`; cursorOffset = 4; break;
      case 'quote':     insert = `\n> ${sel || 'Citation'}\n`; cursorOffset = 3; break;
      case 'code':      insert = `\`${sel || 'code'}\``; cursorOffset = 1; break;
      case 'ul':        insert = `\n- ${sel || 'Élément'}\n- \n- \n`; cursorOffset = 3; break;
      case 'ol':        insert = `\n1. ${sel || 'Élément'}\n2. \n3. \n`; cursorOffset = 4; break;
      case 'link': {
        const linkText = sel || 'texte du lien';
        insert = `[${linkText}](https://)`; cursorOffset = linkText.length + 3;
        break;
      }
      case 'image': {
        const alt = sel || "description de l'image";
        insert = `![${alt}](https://)`; cursorOffset = alt.length + 4;
        break;
      }
      case 'hr':        insert = `\n\n---\n\n`; cursorOffset = 5; break;
      default:          return;
    }

    const newContent = `${before}${insert}${after}`;
    handleFieldChange('content', newContent);

    setTimeout(() => {
      ta.focus();
      const pos = start + cursorOffset;
      ta.setSelectionRange(pos, pos + (sel.length || insert.length - cursorOffset * 2));
    }, 0);
  };

  // Keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'b') { e.preventDefault(); performMarkdownAction('bold'); }
      if (e.key === 'i') { e.preventDefault(); performMarkdownAction('italic'); }
      if (e.key === 'k') { e.preventDefault(); performMarkdownAction('link'); }
    }
  };

  // ------------------------------------------------------------------
  // RENDER
  // ------------------------------------------------------------------
  if (loading) {
    return (
      <div style={{ padding: '64px', textAlign: 'center', color: 'var(--md-sys-color-on-surface-variant)' }}>
        <span className="material-symbols-outlined" style={{ fontSize: '48px', animation: 'spin 1s linear infinite' }}>sync</span>
        <p style={{ marginTop: '16px' }}>Chargement de l'éditeur...</p>
      </div>
    );
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', marginBottom: '8px',
    color: 'var(--md-sys-color-on-surface-variant)',
    fontSize: '11px', fontWeight: 600, letterSpacing: '0.6px',
    textTransform: 'uppercase',
  };

  const metaInputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px', borderRadius: '8px',
    border: '1px solid var(--md-sys-color-outline-variant)',
    backgroundColor: 'var(--md-sys-color-surface)',
    color: 'var(--md-sys-color-on-surface)', fontSize: '14px',
    outline: 'none', transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--md-sys-color-surface-container-lowest)' }}>

      {/* ============================================================ */}
      {/* STICKY TOP APP BAR                                           */}
      {/* ============================================================ */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 10,
        backgroundColor: 'var(--md-sys-color-surface)',
        borderBottom: '1px solid var(--md-sys-color-outline-variant)',
        padding: '12px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/news')}
            style={{
              background: 'var(--md-sys-color-surface-container)', border: 'none', borderRadius: '50%',
              width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--md-sys-color-on-surface)'
            }}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>
              {isNew ? 'Nouvelle publication' : 'Édition'}
            </h2>
            <span style={{ fontSize: '12px', color: hasUnsavedChanges ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)' }}>
              {hasUnsavedChanges ? '● Modifications non enregistrées' : '✓ À jour'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {imageStatus === 'error' && (
            <span style={{ fontSize: '12px', color: 'var(--md-sys-color-error)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>warning</span>
              Image invalide
            </span>
          )}
          <button type="button" onClick={() => navigate('/news')} disabled={saving}
            style={{ background: 'transparent', border: 'none', padding: '10px 24px', color: 'var(--md-sys-color-primary)', fontWeight: 500, cursor: 'pointer' }}>
            Annuler
          </button>
          <button onClick={() => handleSubmit()} disabled={saving || !canSubmit()}
            style={{
              backgroundColor: canSubmit() ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-surface-variant)',
              color: canSubmit() ? 'var(--md-sys-color-on-primary)' : 'var(--md-sys-color-on-surface-variant)',
              border: 'none', padding: '10px 24px', borderRadius: '100px',
              cursor: canSubmit() ? 'pointer' : 'not-allowed', fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
            }}>
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
              {saving ? 'sync' : 'publish'}
            </span>
            {saving ? 'Enregistrement...' : (isNew ? 'Publier' : 'Mettre à jour')}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* SPLIT LAYOUT                                                 */}
      {/* ============================================================ */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px',
        maxWidth: '1400px', margin: '0 auto', padding: '32px'
      }}>

        {/* ---------------------------------------------------------- */}
        {/* LEFT PANE: Editor Canvas                                    */}
        {/* ---------------------------------------------------------- */}
        <div style={{
          backgroundColor: 'var(--md-sys-color-surface)',
          borderRadius: '24px', padding: '48px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
        }}>
          {/* Title */}
          <input type="text" placeholder="Titre de l'article..."
            value={formData.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            style={{
              width: '100%', border: 'none', outline: 'none',
              fontSize: '38px', fontWeight: 700, color: 'var(--md-sys-color-on-surface)',
              backgroundColor: 'transparent', lineHeight: 1.2, marginBottom: '24px',
              fontFamily: 'Roboto, sans-serif', boxSizing: 'border-box'
            }}
          />

          {/* Excerpt / Teaser */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--md-sys-color-primary)' }}>short_text</span>
              <label style={{ ...labelStyle, margin: 0 }}>ACCROCHE / RÉSUMÉ</label>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--md-sys-color-on-surface-variant)', margin: '0 0 8px', lineHeight: 1.4 }}>
              Texte court affiché dans les cartes d'aperçu et les listes d'articles.
            </p>
            <textarea
              placeholder="Résumez votre article en 1-2 phrases pour les cartes de prévisualisation..."
              value={formData.excerpt || ''}
              onChange={(e) => handleFieldChange('excerpt', e.target.value)}
              rows={3}
              maxLength={300}
              style={{
                width: '100%', border: '1px solid var(--md-sys-color-outline-variant)',
                borderRadius: '12px', padding: '16px', outline: 'none',
                fontSize: '15px', lineHeight: 1.5, fontStyle: 'italic',
                color: 'var(--md-sys-color-on-surface-variant)',
                backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                resize: 'none', fontFamily: 'Roboto, sans-serif',
                boxSizing: 'border-box', transition: 'border-color 0.2s',
              }}
            />
            <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--md-sys-color-on-surface-variant)', marginTop: '4px' }}>
              {(formData.excerpt || '').length}/300
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', backgroundColor: 'var(--md-sys-color-outline-variant)', margin: '0 0 24px' }} />

          {/* Full Content + Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--md-sys-color-primary)' }}>article</span>
            <label style={{ ...labelStyle, margin: 0 }}>CONTENU COMPLET</label>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--md-sys-color-on-surface-variant)', margin: '0 0 12px', lineHeight: 1.4 }}>
            Corps de l'article affiché dans la vue détaillée. Supporte le Markdown.
          </p>

          <MarkdownToolbar onAction={performMarkdownAction} />

          <textarea
            ref={textareaRef}
            placeholder="Rédigez le contenu complet de votre article ici...&#10;&#10;Utilisez la barre d'outils ci-dessus ou les raccourcis : Ctrl+B (gras), Ctrl+I (italique), Ctrl+K (lien)."
            value={formData.content}
            onChange={(e) => handleFieldChange('content', e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: '100%', minHeight: '500px', border: 'none', outline: 'none',
              fontSize: '16px', lineHeight: 1.8, color: 'var(--md-sys-color-on-surface)',
              backgroundColor: 'transparent', resize: 'vertical',
              fontFamily: "'Roboto Mono', 'Courier New', monospace",
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* ---------------------------------------------------------- */}
        {/* RIGHT PANE: Meta Sidebar                                    */}
        {/* ---------------------------------------------------------- */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* ---- Card: Publication Status ---- */}
          <div style={{
            backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px',
            padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
          }}>
            <label style={labelStyle}>ÉTAT DE PUBLICATION</label>
            <div style={{
              display: 'flex', backgroundColor: 'var(--md-sys-color-surface-container)',
              borderRadius: '8px', padding: '4px', marginTop: '12px'
            }}>
              {[
                { id: 'draft', label: 'Brouillon', icon: 'edit_note' },
                { id: 'published', label: 'Publié', icon: 'public' },
                { id: 'archived', label: 'Archivé', icon: 'archive' }
              ].map(opt => (
                <button key={opt.id} type="button"
                  onClick={() => handleFieldChange('status', opt.id)}
                  style={{
                    flex: 1, border: 'none', padding: '8px 4px', borderRadius: '6px',
                    fontSize: '12px', fontWeight: 500, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                    backgroundColor: formData.status === opt.id ? 'var(--md-sys-color-primary)' : 'transparent',
                    color: formData.status === opt.id ? 'var(--md-sys-color-on-primary)' : 'var(--md-sys-color-on-surface)',
                    transition: 'all 0.2s ease'
                  }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* ---- Card: Cover Image ---- */}
          <div style={{
            backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px',
            padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
          }}>
            <label style={labelStyle}>IMAGE DE COUVERTURE</label>
            <p style={{ fontSize: '11px', color: 'var(--md-sys-color-on-surface-variant)', margin: '4px 0 16px', lineHeight: 1.4 }}>
              Min. {IMAGE_MIN_WIDTH}×{IMAGE_MIN_HEIGHT}px ({IMAGE_ASPECT_LABEL}). Utilisée pour les cartes et la vue détaillée.
            </p>

            {/* Preview */}
            <div style={{
              width: '100%', height: '186px', backgroundColor: 'var(--md-sys-color-surface-container)',
              borderRadius: '12px', marginBottom: '12px', overflow: 'hidden',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: imageStatus === 'error'
                ? '2px solid var(--md-sys-color-error)'
                : imageStatus === 'valid'
                  ? '2px solid var(--md-sys-color-primary)'
                  : '2px dashed var(--md-sys-color-outline-variant)',
              position: 'relative', transition: 'border-color 0.3s',
            }}>
              {imageStatus === 'loading' && (
                <span className="material-symbols-outlined" style={{ fontSize: '32px', color: 'var(--md-sys-color-on-surface-variant)', animation: 'spin 1s linear infinite' }}>sync</span>
              )}
              {formData.imageUrl && imageStatus !== 'loading' && imageStatus !== 'idle' && (
                <img src={formData.imageUrl} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: imageStatus === 'error' ? 0.4 : 1 }} />
              )}
              {(!formData.imageUrl || imageStatus === 'idle') && imageStatus !== 'loading' && (
                <div style={{ textAlign: 'center', color: 'var(--md-sys-color-on-surface-variant)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>image</span>
                  <p style={{ margin: '8px 0 0', fontSize: '11px' }}>Collez une URL ci-dessous</p>
                </div>
              )}
              {/* Dimension badge */}
              {imageDims && (
                <div style={{
                  position: 'absolute', bottom: '8px', right: '8px',
                  backgroundColor: imageStatus === 'valid' ? 'var(--md-sys-color-primary-container)' : 'var(--md-sys-color-error-container)',
                  color: imageStatus === 'valid' ? 'var(--md-sys-color-on-primary-container)' : 'var(--md-sys-color-on-error-container)',
                  padding: '4px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: 600,
                }}>
                  {imageDims.w}×{imageDims.h}px
                </div>
              )}
            </div>

            {/* Error message */}
            {imageStatus === 'error' && imageError && (
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: '8px',
                padding: '10px 12px', borderRadius: '8px', marginBottom: '12px',
                backgroundColor: 'var(--md-sys-color-error-container)',
                color: 'var(--md-sys-color-on-error-container)', fontSize: '12px', lineHeight: 1.4
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>error</span>
                {imageError}
              </div>
            )}

            {/* Valid message */}
            {imageStatus === 'valid' && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 12px', borderRadius: '8px', marginBottom: '12px',
                backgroundColor: 'var(--md-sys-color-primary-container)',
                color: 'var(--md-sys-color-on-primary-container)', fontSize: '12px'
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>check_circle</span>
                Dimensions valides ({imageDims?.w}×{imageDims?.h}px)
              </div>
            )}

            <input type="text" placeholder="https://example.com/image.jpg"
              value={formData.imageUrl || ''}
              onChange={(e) => handleImageUrlChange(e.target.value)}
              style={{ ...metaInputStyle, borderColor: imageStatus === 'error' ? 'var(--md-sys-color-error)' : undefined }}
            />
          </div>

          {/* ---- Card: Color Theme ---- */}
          <div style={{
            backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px',
            padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
          }}>
            <label style={labelStyle}>COULEUR DOMINANTE</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                backgroundColor: formData.colorHex || '#4A7FC1',
                border: '2px solid var(--md-sys-color-outline-variant)',
                flexShrink: 0, position: 'relative', overflow: 'hidden',
              }}>
                <input type="color" value={formData.colorHex || '#4A7FC1'}
                  onChange={(e) => handleFieldChange('colorHex', e.target.value)}
                  style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    opacity: 0, cursor: 'pointer'
                  }}
                />
              </div>
              <input type="text" value={formData.colorHex || '#4A7FC1'}
                onChange={(e) => handleFieldChange('colorHex', e.target.value)}
                style={{ ...metaInputStyle, flex: 1, fontFamily: 'monospace', letterSpacing: '1px' }}
              />
            </div>
          </div>

          {/* ---- Card: Taxonomy ---- */}
          <div style={{
            backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px',
            padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
          }}>
            <AutocompleteInput
              label="CATÉGORIE" placeholder="Ex: Droit numérique"
              value={formData.category || ''}
              onChange={(v) => handleFieldChange('category', v)}
              suggestions={categories}
              labelStyle={labelStyle} inputStyle={metaInputStyle}
            />
            <AutocompleteInput
              label="AUTEUR" placeholder="Nom de l'auteur..."
              value={formData.author || ''}
              onChange={(v) => handleFieldChange('author', v)}
              suggestions={authors}
              labelStyle={labelStyle} inputStyle={metaInputStyle}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default NewsEditor;
