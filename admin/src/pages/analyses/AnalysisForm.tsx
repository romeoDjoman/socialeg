import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { analysesApi, Analysis } from '../../services/api/analyses';

const AnalysisForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id && id !== 'new');

  const quillRef = useRef<ReactQuill>(null);

  const [formData, setFormData] = useState<Partial<Analysis>>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    status: 'DRAFT',
  });
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditing && id) {
      fetchAnalysis(id);
    }
  }, [id]);

  const fetchAnalysis = async (analysisId: string) => {
    try {
      const data = await analysesApi.getById(analysisId);
      setFormData(data);
    } catch (err) {
      console.error('Error fetching analysis:', err);
      alert('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'title' && !isEditing) {
        updated.slug = handleCreateSlug(value);
      }
      return updated;
    });
  };

  const handleContentChange = (value: string) => {
    setFormData(prev => ({ ...prev, content: value }));
  };

  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files ? input.files[0] : null;
      if (!file) return;

      const uploadData = new FormData();
      uploadData.append('file', file);

      try {
        const response = await fetch('http://localhost:8080/api/v1/upload', {
          method: 'POST',
          body: uploadData,
        });

        if (!response.ok) throw new Error('Upload failed');
        
        const data = await response.json();
        const url = data.url;

        const quillEditor = quillRef.current?.getEditor();
        if (quillEditor) {
           const range = quillEditor.getSelection(true);
           quillEditor.insertEmbed(range.index, 'image', url);
        }
      } catch (err) {
        console.error('Image upload failed', err);
        alert('Erreur lors du téléversement de l\'image.');
      }
    };
  };

  const modules = useMemo(() => ({
    toolbar: {
      container: [
        [{ header: [2, 3, false] }],
        ['bold', 'italic', 'underline'],
        ['blockquote'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'],
        ['clean']
      ],
      handlers: {
        image: imageHandler
      }
    }
  }), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (isEditing && id) {
        await analysesApi.update(id, formData);
        alert('Publication mise à jour avec succès.');
      } else {
        await analysesApi.create(formData);
        alert('Analyse créée avec succès !');
        navigate('/analyses');
      }
    } catch (err) {
      console.error('Save error:', err);
      alert('Une erreur est survenue lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Chargement de l'éditeur...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h2>{isEditing ? 'Éditer l\'Analyse' : 'Créer une Analyse (Éditeur Visuel)'}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontWeight: 500 }}>Titre de la publication</label>
          <input 
            name="title" 
            value={formData.title} 
            onChange={handleChange}
            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '16px' }}
            required 
          />
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontWeight: 500 }}>Slug (URL friendly)</label>
            <input 
              name="slug" 
              value={formData.slug || ''} 
              onChange={handleChange}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: '#f5f5f5' }}
              required 
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontWeight: 500 }}>Statut</label>
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleChange}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
            >
              <option value="DRAFT">Brouillon</option>
              <option value="IN_REVIEW">En Révision</option>
              <option value="PUBLISHED">Publié (Live)</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontWeight: 500 }}>Extrait (Excerpt)</label>
          <textarea 
            name="excerpt" 
            value={formData.excerpt || ''} 
            onChange={handleChange}
            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', minHeight: '80px', fontFamily: 'inherit' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontWeight: 500 }}>Contenu (Éditeur de blocs WYSIWYG)</label>
            <div style={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
              <ReactQuill 
                ref={quillRef}
                theme="snow" 
                value={formData.content || ''} 
                onChange={handleContentChange}
                modules={modules}
                style={{ height: '400px' }}
                placeholder="Rédigez l'analyse ici. Glissez des images ou utilisez la barre d'outils..."
              />
            </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginTop: '48px' }}>
          <button 
            type="button" 
            onClick={() => navigate('/analyses')}
            style={{ padding: '12px 24px', borderRadius: '100px', border: '1px solid #ccc', background: 'transparent', cursor: 'pointer' }}
          >
            Annuler
          </button>
          <button 
            type="submit" 
            disabled={saving}
            style={{ padding: '12px 32px', borderRadius: '100px', border: 'none', background: 'var(--md-sys-color-primary)', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {saving ? 'Sauvegarde...' : 'Enregistrer la publication'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AnalysisForm;
