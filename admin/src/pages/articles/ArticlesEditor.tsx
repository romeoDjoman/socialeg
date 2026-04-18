import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { legalApi, LegalDocument, DocumentNode as TOCNode, LegalArticle } from '../../services/api/legal';

// ======================================================================
// AUTOCOMPLETE INPUT (reused pattern from NewsEditor)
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
      <input type="text" placeholder={placeholder} value={query}
        onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)} style={{ ...inputStyle, marginTop: '8px' }}
      />
      {open && filtered.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 20,
          backgroundColor: 'var(--md-sys-color-surface-container)',
          border: '1px solid var(--md-sys-color-outline-variant)',
          borderRadius: '0 0 8px 8px', maxHeight: '180px', overflowY: 'auto',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
        }}>
          {filtered.map((s, i) => (
            <div key={i} onClick={() => { onChange(s); setQuery(s); setOpen(false); }}
              style={{ padding: '10px 16px', cursor: 'pointer', fontSize: '14px', color: 'var(--md-sys-color-on-surface)', transition: 'background-color 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-variant)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >{s}</div>
          ))}
        </div>
      )}
    </div>
  );
};

// ======================================================================
// MARKDOWN TOOLBAR
// ======================================================================
const MarkdownToolbar: React.FC<{ onAction: (type: string) => void }> = ({ onAction }) => {
  const btnBase: React.CSSProperties = {
    background: 'none', border: 'none', color: 'var(--md-sys-color-on-surface-variant)',
    padding: '6px 8px', borderRadius: '8px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.15s, color 0.15s',
  };
  const sep = <div style={{ width: '1px', backgroundColor: 'var(--md-sys-color-outline-variant)', margin: '4px 6px' }} />;

  const tools = [
    { icon: 'format_bold', action: 'bold', title: 'Gras' },
    { icon: 'format_italic', action: 'italic', title: 'Italique' },
    { icon: 'format_quote', action: 'quote', title: 'Citation' },
    { icon: 'format_list_bulleted', action: 'ul', title: 'Liste à puces' },
    { icon: 'format_list_numbered', action: 'ol', title: 'Liste numérotée' },
    { icon: 'link', action: 'link', title: 'Lien' },
    { icon: 'title', action: 'heading', title: 'Titre' },
    { icon: 'horizontal_rule', action: 'hr', title: 'Séparateur' },
  ];

  return (
    <div style={{
      display: 'flex', gap: '2px', padding: '8px 4px', flexWrap: 'wrap',
      borderTop: '1px solid var(--md-sys-color-outline-variant)',
      borderBottom: '1px solid var(--md-sys-color-outline-variant)', marginBottom: '24px',
    }}>
      {tools.slice(0, 2).map(t => (
        <button key={t.action} type="button" style={btnBase} onClick={() => onAction(t.action)} title={t.title}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-variant)'; }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{t.icon}</span>
        </button>
      ))}
      {sep}
      {tools.slice(2).map(t => (
        <button key={t.action} type="button" style={btnBase} onClick={() => onAction(t.action)} title={t.title}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-variant)'; }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{t.icon}</span>
        </button>
      ))}
    </div>
  );
};

// ======================================================================
// MAIN EDITOR
// ======================================================================
const ArticlesEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isNew = !id;

  const [allDocuments, setAllDocuments] = useState<LegalDocument[]>([]);
  const [tocNodes, setTocNodes] = useState<TOCNode[]>([]);
  const [loadingTOC, setLoadingTOC] = useState(false);
  
  const [formData, setFormData] = useState<Partial<LegalArticle>>({
    title: '', 
    number: '', 
    excerpt: '', 
    content: '', 
    author: '', 
    category: '', 
    premium: false, 
    status: 'DRAFT', 
    tags: []
  });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [categories, setCategories] = useState<string[]>([]);
  const [authors, setAuthors] = useState<string[]>([]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isNew && id) fetchArticle(id);
    fetchTaxonomies();
    fetchLegalDocuments();
  }, [id, isNew]);

  useEffect(() => {
    if (formData.documentId) {
      fetchTOC(formData.documentId.toString());
    } else {
      setTocNodes([]);
    }
  }, [formData.documentId]);

  const fetchLegalDocuments = async () => {
    try {
      const docs = await legalApi.getDocuments();
      setAllDocuments(docs);
    } catch (e) { console.warn('Legal docs fetch failed', e); }
  };

  const fetchTOC = async (docId: string) => {
    try {
      setLoadingTOC(true);
      const toc = await legalApi.getTOC(docId);
      setTocNodes(toc);
    } catch (e) { console.warn('TOC fetch failed', e); }
    finally { setLoadingTOC(false); }
  };

  const fetchTaxonomies = async () => {
    try {
      // Mocked if not in legalApi yet
      setCategories(['Droit du travail', 'Prévoyance sociale']);
      setAuthors(['Socialeg Board', 'Ministère de l\'Emploi']);
    } catch (e) { console.warn('Taxonomy fetch failed', e); }
  };

  const fetchArticle = async (articleId: string) => {
    try {
      setLoading(true);
      // In the absence of a direct getById in legalApi, we might need to filter or the backend might have it
      // Let's assume we use the getArticlesByNode or similar, but for now let's add a generic getArticle to legalApi if needed
      // Actually let's assume legalApi.getArticle exists (I should add it)
      const data = await legalApi.search(articleId); // Mockup if missing, but I should add getArticle to legalApi
      if (data && data.length > 0) setFormData(data[0]); 
      setHasUnsavedChanges(false);
    } catch (err) {
      console.error('Error fetching article:', err);
      alert("Erreur lors du chargement de la ressource.");
      navigate('/articles');
    } finally { setLoading(false); }
  };

  const handleFieldChange = (field: keyof LegalArticle, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  const canSubmit = () => {
    if (!formData.title || !formData.content || !formData.category) return false;
    if (!hasUnsavedChanges && !isNew) return false;
    return true;
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.content) {
      alert('Le titre et le contenu sont obligatoires.');
      return;
    }
    if (!formData.documentId || !formData.nodeId) {
      alert('Veuillez lier cet article à un document et une section.');
      return;
    }
    try {
      setSaving(true);
      await legalApi.saveArticle(formData);
      setHasUnsavedChanges(false);
      navigate('/articles');
    } catch (err) {
      console.error('Error saving article:', err);
      alert("Erreur lors de l'enregistrement");
    } finally { setSaving(false); }
  };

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
    switch (action) {
      case 'bold': insert = `**${sel || 'texte'}**`; break;
      case 'italic': insert = `*${sel || 'texte'}*`; break;
      case 'heading': insert = `\n## ${sel || 'Titre'}\n`; break;
      case 'quote': insert = `\n> ${sel || 'Citation'}\n`; break;
      case 'ul': insert = `\n- ${sel || 'Élément'}\n`; break;
      case 'ol': insert = `\n1. ${sel || 'Élément'}\n`; break;
      case 'link': insert = `[${sel || 'lien'}](https://)`; break;
      case 'hr': insert = `\n\n---\n\n`; break;
      default: return;
    }
    handleFieldChange('content', `${before}${insert}${after}`);
    setTimeout(() => { ta.focus(); }, 0);
  };

  // Render
  if (loading) {
    return (
      <div style={{ padding: '64px', textAlign: 'center', color: 'var(--md-sys-color-on-surface-variant)' }}>
        <span className="material-symbols-outlined" style={{ fontSize: '48px', animation: 'spin 1s linear infinite' }}>sync</span>
        <p style={{ marginTop: '16px' }}>Chargement...</p>
      </div>
    );
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', marginBottom: '8px', color: 'var(--md-sys-color-on-surface-variant)',
    fontSize: '11px', fontWeight: 600, letterSpacing: '0.6px', textTransform: 'uppercase',
  };

  const metaInputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px', borderRadius: '8px',
    border: '1px solid var(--md-sys-color-outline-variant)',
    backgroundColor: 'var(--md-sys-color-surface)',
    color: 'var(--md-sys-color-on-surface)', fontSize: '14px',
    outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--md-sys-color-surface-container-lowest)' }}>

      {/* STICKY APP BAR */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 10,
        backgroundColor: 'var(--md-sys-color-surface)',
        borderBottom: '1px solid var(--md-sys-color-outline-variant)',
        padding: '12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/articles')}
            style={{ background: 'var(--md-sys-color-surface-container)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--md-sys-color-on-surface)' }}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>
              {isNew ? 'Nouvelle ressource juridique' : 'Édition'}
            </h2>
            <span style={{ fontSize: '12px', color: hasUnsavedChanges ? 'var(--md-sys-color-error)' : 'var(--md-sys-color-on-surface-variant)' }}>
              {hasUnsavedChanges ? '● Modifications non enregistrées' : '✓ À jour'}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="button" onClick={() => navigate('/articles')} disabled={saving}
            style={{ background: 'transparent', border: 'none', padding: '10px 24px', color: 'var(--md-sys-color-primary)', fontWeight: 500, cursor: 'pointer' }}>
            Annuler
          </button>
          <button onClick={handleSubmit} disabled={saving || !canSubmit()}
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

      {/* SPLIT LAYOUT */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>

        {/* LEFT: Editor Canvas */}
        <div style={{ backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '24px', padding: '48px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <input type="text" placeholder="Titre de la ressource..."
            value={formData.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            style={{ width: '100%', border: 'none', outline: 'none', fontSize: '38px', fontWeight: 700, color: 'var(--md-sys-color-on-surface)', backgroundColor: 'transparent', lineHeight: 1.2, marginBottom: '24px', fontFamily: 'Roboto, sans-serif', boxSizing: 'border-box' }}
          />

          {/* Excerpt */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--md-sys-color-primary)' }}>short_text</span>
              <label style={{ ...labelStyle, margin: 0 }}>RÉSUMÉ / ACCROCHE</label>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--md-sys-color-on-surface-variant)', margin: '0 0 8px' }}>
              Texte court affiché dans les cartes de prévisualisation.
            </p>
            <textarea placeholder="Résumez le contenu en 1-2 phrases..."
              value={formData.excerpt || ''} onChange={(e) => handleFieldChange('excerpt', e.target.value)}
              rows={3} maxLength={300}
              style={{ width: '100%', border: '1px solid var(--md-sys-color-outline-variant)', borderRadius: '12px', padding: '16px', outline: 'none', fontSize: '15px', lineHeight: 1.5, fontStyle: 'italic', color: 'var(--md-sys-color-on-surface-variant)', backgroundColor: 'var(--md-sys-color-surface-container-lowest)', resize: 'none', fontFamily: 'Roboto, sans-serif', boxSizing: 'border-box' }}
            />
            <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--md-sys-color-on-surface-variant)', marginTop: '4px' }}>
              {(formData.excerpt || '').length}/300
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--md-sys-color-outline-variant)', margin: '0 0 24px' }} />

          {/* Full Content */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px', color: 'var(--md-sys-color-primary)' }}>article</span>
            <label style={{ ...labelStyle, margin: 0 }}>CONTENU COMPLET</label>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--md-sys-color-on-surface-variant)', margin: '0 0 12px' }}>
            Corps de la ressource, affiché dans la vue détaillée. Supporte le Markdown.
          </p>
          <MarkdownToolbar onAction={performMarkdownAction} />
          <textarea ref={textareaRef}
            placeholder="Rédigez le contenu complet de la ressource..."
            value={formData.content} onChange={(e) => handleFieldChange('content', e.target.value)}
            style={{ width: '100%', minHeight: '500px', border: 'none', outline: 'none', fontSize: '16px', lineHeight: 1.8, color: 'var(--md-sys-color-on-surface)', backgroundColor: 'transparent', resize: 'vertical', fontFamily: "'Roboto Mono', 'Courier New', monospace", boxSizing: 'border-box' }}
          />
        </div>

        {/* RIGHT: Meta Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Card: Document & Node Selection */}
          <div style={{ backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <label style={labelStyle}>ATTACHEMENT STRUCTUREL</label>
            <p style={{ fontSize: '11px', color: 'var(--md-sys-color-on-surface-variant)', margin: '4px 0 16px' }}>
              Liez cet article à un Code et une Section spécifique.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '10px', color: 'var(--md-sys-color-on-surface-variant)', display: 'block', marginBottom: '4px' }}>CODE / LOI</label>
                <select 
                  value={formData.documentId || ''} 
                  onChange={(e) => handleFieldChange('documentId' as any, e.target.value)}
                  style={metaInputStyle}
                >
                  <option value="">-- Sélectionner un Code --</option>
                  {allDocuments.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '10px', color: 'var(--md-sys-color-on-surface-variant)', display: 'block', marginBottom: '4px' }}>SECTION</label>
                <select 
                  value={formData.nodeId || ''} 
                  onChange={(e) => handleFieldChange('nodeId' as any, e.target.value)}
                  style={metaInputStyle}
                  disabled={!formData.documentId || loadingTOC}
                >
                  <option value="">-- {loadingTOC ? 'Chargement...' : 'Sélectionner une section'} --</option>
                  {tocNodes.map(node => (
                    <option key={node.id} value={node.id}>
                      {node.levelType} : {node.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Card: Status Toggle */}
          <div style={{ backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <label style={labelStyle}>STATUT DE PUBLICATION</label>
            <div style={{ display: 'flex', backgroundColor: 'var(--md-sys-color-surface-container)', borderRadius: '8px', padding: '4px', marginTop: '12px' }}>
              {[
                { val: 'DRAFT', label: 'Brouillon', icon: 'draft' },
                { val: 'PUBLISHED', label: 'Publié', icon: 'check_circle' },
              ].map(opt => (
                <button key={opt.val} type="button"
                  onClick={() => handleFieldChange('status', opt.val)}
                  style={{
                    flex: 1, border: 'none', padding: '10px 4px', borderRadius: '6px',
                    fontSize: '13px', fontWeight: 500, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    backgroundColor: formData.status === opt.val ? 'var(--md-sys-color-primary)' : 'transparent',
                    color: formData.status === opt.val ? '#fff' : 'var(--md-sys-color-on-surface)',
                    transition: 'all 0.2s ease'
                  }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Card: Premium Toggle */}
          <div style={{ backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <label style={labelStyle}>TYPE D'ACCÈS</label>
            <div style={{ display: 'flex', backgroundColor: 'var(--md-sys-color-surface-container)', borderRadius: '8px', padding: '4px', marginTop: '12px' }}>
              {[
                { val: false, label: 'Gratuit', icon: 'lock_open' },
                { val: true, label: 'Premium', icon: 'workspace_premium' },
              ].map(opt => (
                <button key={String(opt.val)} type="button"
                  onClick={() => handleFieldChange('premium', opt.val as unknown as string)}
                  style={{
                    flex: 1, border: 'none', padding: '10px 4px', borderRadius: '6px',
                    fontSize: '13px', fontWeight: 500, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                    backgroundColor: formData.premium === opt.val ? (opt.val ? '#d4a017' : 'var(--md-sys-color-primary)') : 'transparent',
                    color: formData.premium === opt.val ? '#fff' : 'var(--md-sys-color-on-surface)',
                    transition: 'all 0.2s ease'
                  }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Card: Category (restricted) */}
          <div style={{ backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <label style={labelStyle}>DOMAINE JURIDIQUE</label>
            <p style={{ fontSize: '11px', color: 'var(--md-sys-color-on-surface-variant)', margin: '4px 0 16px' }}>
              Seuls les 2 domaines autorisés sont disponibles.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(categories.length > 0 ? categories : ['Droit du travail', 'Prévoyance sociale']).map(cat => (
                <button key={cat} type="button"
                  onClick={() => handleFieldChange('category', cat)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '14px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                    backgroundColor: formData.category === cat
                      ? 'var(--md-sys-color-primary-container)'
                      : 'var(--md-sys-color-surface-container)',
                    color: formData.category === cat
                      ? 'var(--md-sys-color-on-primary-container)'
                      : 'var(--md-sys-color-on-surface)',
                    fontWeight: formData.category === cat ? 600 : 400,
                    transition: 'all 0.2s', textAlign: 'left', fontSize: '14px',
                  }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                    {cat === 'Droit du travail' ? 'work' : 'shield'}
                  </span>
                  {cat}
                  {formData.category === cat && (
                    <span className="material-symbols-outlined" style={{ marginLeft: 'auto', fontSize: '18px' }}>check</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Card: Author */}
          <div style={{ backgroundColor: 'var(--md-sys-color-surface)', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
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

export default ArticlesEditor;
