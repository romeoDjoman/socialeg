import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toolsApi, Tool } from '../../services/api/tools';

const ToolForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id && id !== 'new');

  const quillRef = useRef<ReactQuill>(null);

  const [formData, setFormData] = useState<Partial<Tool>>({
    title: '',
    category: 'Contrats',
    description: '',
    fileUrl: '',
    fileFormat: '',
    fileSize: '',
  });

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditing && id) {
      fetchTool(id);
    }
  }, [id]);

  const fetchTool = async (toolId: string) => {
    try {
      const data = await toolsApi.getById(parseInt(toolId));
      setFormData(data);
    } catch (err) {
      console.error('Error fetching tool:', err);
      alert('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (value: string) => {
    setFormData(prev => ({ ...prev, description: value }));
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

  const fileUploadHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append('file', file);

    try {
      setSaving(true);
      const response = await fetch('http://localhost:8080/api/v1/upload', {
        method: 'POST',
        body: uploadData,
      });

      if (!response.ok) throw new Error('Upload failed');
      
      const data = await response.json();
      const url = data.url;

      // Extract format and calculate size
      const ext = file.name.split('.').pop()?.toUpperCase() || 'DOCUMENT';
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      
      setFormData(prev => ({ 
        ...prev, 
        fileUrl: url,
        fileFormat: ext,
        fileSize: `${sizeMb} MB`
      }));
      
    } catch (err) {
      console.error('File upload failed', err);
      alert('Erreur lors du téléversement du fichier.');
    } finally {
      setSaving(false);
    }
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
        await toolsApi.update(parseInt(id), formData as Tool);
        alert('Outil mis à jour avec succès.');
        navigate('/tools');
      } else {
        await toolsApi.create(formData as Tool);
        alert('Outil créé avec succès !');
        navigate('/tools');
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
    <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>{isEditing ? 'Éditer l\'Outil' : 'Créer un Outil (Contrat / Modèle / Guide)'}</h2>
        <button 
          onClick={() => navigate('/tools')}
          style={{ backgroundColor: 'transparent', border: '1px solid var(--md-sys-color-outline)', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}
        >
          Retour
        </button>
      </div>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* LIGNE 1 : Titre et Catégorie */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontWeight: 500 }}>Titre de l'outil *</label>
            <input 
              name="title" 
              value={formData.title} 
              onChange={handleChange}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '16px' }}
              required 
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontWeight: 500 }}>Catégorie *</label>
            <select 
              name="category" 
              value={formData.category} 
              onChange={handleChange}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '16px', backgroundColor: 'white' }}
            >
              <option value="Contrats">Contrats</option>
              <option value="Modèles">Modèles</option>
              <option value="Guides pratiques">Guides pratiques</option>
            </select>
          </div>
        </div>

        {/* LIGNE 2 : Fichier Attaché */}
        <div style={{ 
          padding: '24px', 
          backgroundColor: 'var(--md-sys-color-surface-variant)', 
          borderRadius: '12px',
          border: '1px dashed var(--md-sys-color-outline)'
        }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '16px' }}>Fichier joint (Optionnel)</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: 'var(--md-sys-color-on-surface-variant)' }}>
            Uploadez un document Word, Excel, PDF que l'utilisateur pourra télécharger.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <input type="file" onChange={fileUploadHandler} disabled={saving} />
             {formData.fileUrl && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                 <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Fichier actuel :</span>
                 <a href={formData.fileUrl} target="_blank" rel="noreferrer" style={{ fontSize: '14px', color: 'var(--md-sys-color-primary)' }}>
                   {formData.fileUrl.split('/').pop()}
                 </a>
                 <span style={{ fontSize: '12px', color: 'var(--md-sys-color-outline)' }}>
                   Format: {formData.fileFormat} | Taille: {formData.fileSize}
                 </span>
               </div>
             )}
          </div>
        </div>

        {/* LIGNE 3 : Editeur de contenu */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontWeight: 500 }}>Contenu / Instructions de l'outil (Optionnel)</label>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', border: '1px solid #ccc' }}>
            <ReactQuill 
              ref={quillRef}
              theme="snow" 
              value={formData.description || ''} 
              onChange={handleContentChange} 
              modules={modules}
              style={{ height: '300px' }}
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '48px', justifyContent: 'flex-end' }}>
          <button 
            type="submit" 
            disabled={saving}
            style={{ 
              backgroundColor: saving ? '#999' : 'var(--md-sys-color-primary)', 
              color: 'white', 
              padding: '12px 32px', 
              borderRadius: '100px', 
              border: 'none', 
              fontSize: '16px', 
              fontWeight: 'bold', 
              cursor: saving ? 'not-allowed' : 'pointer' 
            }}
          >
            {saving ? 'Sauvegarde...' : (isEditing ? 'Mettre à jour l\'Outil' : 'Publier l\'Outil')}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ToolForm;
