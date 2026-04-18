import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Tabs,
  Tab,
  Paper
} from '@mui/material';
import { 
  CloudUpload as CloudUploadIcon,
  Code as CodeIcon,
  TableChart as TableChartIcon,
  Notes as NotesIcon
} from '@mui/icons-material';

interface ImportDialogProps {
  open: boolean;
  onClose: () => void;
  onImport: (content: string, format: string, clear: boolean) => Promise<void>;
}

type ImportFormat = 'markdown' | 'json' | 'csv';

const FORMAT_TEMPLATES = {
  markdown: `# LIVRE I : ...\n## TITRE I : ...\n### CHAPITRE 1 : ...\n#### Article 1 : ...\nContenu...`,
  json: `{\n  "nodes": [\n    {\n      "levelType": "LIVRE",\n      "title": "LIVRE I",\n      "children": [],\n      "articles": [\n        { "number": "Article 1", "content": "..." }\n      ]\n    }\n  ]\n}`,
  csv: `Livre,Titre,Chapitre,Section,ArticleNumber,ArticleTitle,ArticleContent\nLIVRE I,TITRE I,CHAPITRE 1,,Article 1,Champ d'application,Contenu...`
};

const ImportDialog: React.FC<ImportDialogProps> = ({ open, onClose, onImport }) => {
  const [content, setContent] = useState('');
  const [format, setFormat] = useState<ImportFormat>('markdown');
  const [clear, setClear] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImport = async () => {
    if (!content.trim()) return;
    
    try {
      setLoading(true);
      setError(null);
      await onImport(content, format, clear);
      onClose();
      setContent('');
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'importation");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setContent(event.target?.result as string);
      
      // Auto-detect format by extension
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'json') setFormat('json');
      else if (ext === 'csv') setFormat('csv');
      else setFormat('markdown');
    };
    reader.readAsText(file);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CloudUploadIcon color="primary" />
          Importation Massive de Données
        </Box>
        <Button
          component="label"
          variant="outlined"
          startIcon={<CloudUploadIcon />}
          size="small"
          disabled={loading}
        >
          Uploader un fichier
          <input type="file" hidden accept=".md,.txt,.json,.csv" onChange={handleFileUpload} />
        </Button>
      </DialogTitle>
      
      <Tabs 
        value={format} 
        onChange={(_, val) => setFormat(val)} 
        sx={{ px: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab icon={<NotesIcon />} label="Markdown" value="markdown" />
        <Tab icon={<CodeIcon />} label="JSON" value="json" />
        <Tab icon={<TableChartIcon />} label="CSV (Excel)" value="csv" />
      </Tabs>

      <DialogContent dividers>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {format === 'markdown' && "Format hiérarchique avec balises #. Idéal pour les textes semi-structurés."}
            {format === 'json' && "Format technique hautement précis. Pour les intégrations entre systèmes."}
            {format === 'csv' && "Format plat compatible Excel. Colonnes : Livre, Titre, Chapitre, Section, ArticleNumber, ArticleTitle, ArticleContent."}
          </Typography>
          
          <Paper variant="outlined" sx={{ p: 1.5, bgcolor: 'grey.50', cursor: 'pointer' }} onClick={() => setContent(FORMAT_TEMPLATES[format])}>
            <Typography variant="caption" color="primary" sx={{ display: 'block', mb: 0.5, fontWeight: 'bold' }}>
              EXEMPLE DE FORMAT (Cliquez pour utiliser) :
            </Typography>
            <Box sx={{ fontFamily: 'monospace', fontSize: '0.75rem', whiteSpace: 'pre-wrap', color: 'text.secondary' }}>
              {FORMAT_TEMPLATES[format]}
            </Box>
          </Paper>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          multiline
          rows={12}
          fullWidth
          variant="outlined"
          placeholder="Collez vos données ici..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={loading}
          sx={{ '& textarea': { fontFamily: 'monospace', fontSize: '0.85rem' } }}
        />

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <FormControlLabel
            control={<Checkbox checked={clear} onChange={(e) => setClear(e.target.checked)} />}
            label="Nettoyer la structure actuelle avant import"
            disabled={loading}
          />
          <Typography variant="caption" color="text.disabled">
            Support UTF-8 requis pour le CSV
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} disabled={loading} color="inherit">Annuler</Button>
        <Button 
          onClick={handleImport} 
          variant="contained" 
          disabled={loading || !content.trim()}
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <CloudUploadIcon />}
          sx={{ borderRadius: '8px', px: 4 }}
        >
          {loading ? 'Importation...' : 'Lancer l\'importation'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ImportDialog;
