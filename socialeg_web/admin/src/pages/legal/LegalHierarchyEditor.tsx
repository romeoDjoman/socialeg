import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  List, 
  IconButton, 
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  CircularProgress,
  Breadcrumbs,
  Link,
  Divider,
  Stack
} from '@mui/material';
import { 
  Add as AddIcon, 
  ChevronRight,
  Home,
  MenuBook,
  AccountTree,
  CloudUpload as CloudUploadIcon
} from '@mui/icons-material';

import { useParams, useNavigate } from 'react-router-dom';
import { legalApi, DocumentNode, LegalDocument } from '../../services/api/legal';
import LegalNodeItem from '../../components/legal/LegalNodeItem';
import ImportDialog from '../../components/legal/ImportDialog';

const HierarchyManager: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const documentId = id ? parseInt(id) : 0;
  
  const [document, setDocument] = useState<LegalDocument | null>(null);
  const [nodes, setNodes] = useState<DocumentNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [openImportDialog, setOpenImportDialog] = useState(false);
  const [editingNode, setEditingNode] = useState<Partial<DocumentNode> | null>(null);

  useEffect(() => {
    if (documentId) {
      fetchData();
    }
  }, [documentId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [docData, tocData] = await Promise.all([
        legalApi.getDocument(documentId.toString()),
        legalApi.getTOC(documentId.toString())
      ]);
      setDocument(docData);
      setNodes(tocData);
    } catch (e) {
      console.error('Fetch data failed', e);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async (content: string, clear: boolean) => {
    if (!documentId) return;
    await legalApi.importStructure(documentId.toString(), content, clear);
    await fetchData();
  };

  const handleAddNode = (parentId: number | null = null) => {
    setEditingNode({ 
      documentId, 
      parentNodeId: parentId || undefined, 
      levelType: 'SECTION' as const, 
      title: '',
      orderIndex: nodes.length
    });
    setOpenDialog(true);
  };

  const handleEditNode = (node: DocumentNode) => {
    setEditingNode(node);
    setOpenDialog(true);
  };

  const handleDeleteNode = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette section et tout son contenu ?')) {
      try {
        await legalApi.deleteNode(id);
        fetchData();
      } catch (e) {
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleSaveNode = async () => {
    if (!editingNode || !editingNode.title) return;
    try {
      await legalApi.saveNode(editingNode);
      setOpenDialog(false);
      fetchData();
    } catch (e) {
      alert("Erreur lors de l'enregistrement");
    }
  };

  const handleAddArticle = (nodeId: number) => {
    navigate(`/articles/new`, { 
      state: { 
        documentId, 
        nodeId 
      } 
    });
  };

  const handleEditArticle = (articleId: number) => {
    navigate(`/articles/${articleId}`);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const rootNodes = nodes.filter(n => n.parentNodeId === null || n.parentNodeId === 0);

  return (
    <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
      {/* Header & Breadcrumbs */}
      <Stack spacing={2} sx={{ mb: 4 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
            onClick={() => navigate('/legal')}
          >
            <Home sx={{ mr: 0.5 }} fontSize="inherit" />
            Ressources Juridiques
          </Link>
          <Typography
            sx={{ display: 'flex', alignItems: 'center' }}
            color="text.primary"
          >
            <MenuBook sx={{ mr: 0.5 }} fontSize="inherit" />
            {document?.title}
          </Typography>
        </Breadcrumbs>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
              Structure du Document
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Gérez la hiérarchie et les articles de : <strong>{document?.officialSource}</strong>
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              onClick={() => setOpenImportDialog(true)}
              sx={{ borderRadius: '100px', px: 3 }}
            >
              Importation Massive
            </Button>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              onClick={() => handleAddNode(null)}
              sx={{ borderRadius: '100px', px: 3 }}
            >
              Nouvelle Division Racine
            </Button>
          </Box>
        </Box>
      </Stack>

      <Divider sx={{ mb: 4 }} />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 3 }}>
        <Paper 
          elevation={0} 
          variant="outlined" 
          sx={{ 
            p: 3, 
            borderRadius: '24px', 
            minHeight: '400px',
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          {rootNodes.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <AccountTree sx={{ fontSize: 64, color: 'divider', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">Aucune structure définie</Typography>
              <Typography variant="body2" color="text.disabled" sx={{ mb: 3 }}>
                Commencez par ajouter un Livre ou utilisez l'importation massive.
              </Typography>
              <Button variant="outlined" startIcon={<AddIcon />} onClick={() => handleAddNode(null)}>
                Ajouter le premier élément
              </Button>
            </Box>
          ) : (
            <List disablePadding>
              {rootNodes.map(node => (
                <LegalNodeItem 
                  key={node.id} 
                  node={node} 
                  allNodes={nodes} 
                  level={0}
                  onAddSubNode={handleAddNode}
                  onEditNode={handleEditNode}
                  onDeleteNode={handleDeleteNode}
                  onAddArticle={handleAddArticle}
                  onEditArticle={handleEditArticle}
                />
              ))}
            </List>
          )}
        </Paper>
      </Box>

      {/* Import Dialog */}
      <ImportDialog 
        open={openImportDialog}
        onClose={() => setOpenImportDialog(false)}
        onImport={handleImport}
      />

      {/* Editor Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)}
        PaperProps={{ sx: { borderRadius: '20px', width: '100%', maxWidth: 500 } }}
      >
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>
          {editingNode?.id ? 'Modifier la division' : 'Nouvelle division'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 3, display: 'block' }}>
            Définissez le niveau hiérarchique et le titre de cette section.
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
            <TextField
              select
              label="Niveau Hiérarchique"
              fullWidth
              value={editingNode?.levelType || 'SECTION'}
              onChange={(e) => setEditingNode(prev => ({ ...prev, levelType: e.target.value as any }))}
            >
              <MenuItem value="LIVRE">LIVRE (Général)</MenuItem>
              <MenuItem value="TITRE">TITRE (Thématique)</MenuItem>
              <MenuItem value="CHAPITRE">CHAPITRE (Spécifique)</MenuItem>
              <MenuItem value="SECTION">SECTION (Détaillée)</MenuItem>
            </TextField>
            <TextField 
              label="Titre de la section" 
              placeholder="Ex: TITRE II : DU CONTRAT DE TRAVAIL"
              fullWidth 
              value={editingNode?.title || ''} 
              onChange={(e) => setEditingNode(prev => ({ ...prev, title: e.target.value }))}
              autoFocus
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit">Annuler</Button>
          <Button variant="contained" onClick={handleSaveNode} sx={{ borderRadius: '10px', px: 4 }}>
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HierarchyManager;
