import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Collapse, 
  IconButton, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Typography,
  Chip,
  Button,
  Divider
} from '@mui/material';
import { 
  ChevronRight, 
  ExpandMore, 
  Folder as FolderIcon, 
  Article as ArticleIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MenuBook
} from '@mui/icons-material';
import { DocumentNode, LegalArticle, legalApi } from '../../services/api/legal';

interface LegalNodeItemProps {
  node: DocumentNode;
  allNodes: DocumentNode[];
  level: number;
  onAddSubNode: (parentId: number) => void;
  onEditNode: (node: DocumentNode) => void;
  onDeleteNode: (id: number) => void;
  onAddArticle: (nodeId: number) => void;
  onEditArticle: (articleId: number) => void;
}

const LegalNodeItem: React.FC<LegalNodeItemProps> = ({ 
  node, 
  allNodes, 
  level,
  onAddSubNode,
  onEditNode,
  onDeleteNode,
  onAddArticle,
  onEditArticle
}) => {
  const [expanded, setExpanded] = useState(false);
  const [articles, setArticles] = useState<LegalArticle[]>([]);
  const [loadingArticles, setLoadingArticles] = useState(false);

  // Find children nodes
  const childNodes = allNodes.filter(n => n.parentNodeId === node.id);

  const handleToggle = () => {
    setExpanded(!expanded);
    if (!expanded && articles.length === 0) {
      fetchArticles();
    }
  };

  const fetchArticles = async () => {
    try {
      setLoadingArticles(true);
      const data = await legalApi.getArticlesByNode(node.id!.toString());
      setArticles(data);
    } catch (e) {
      console.error('Failed to fetch articles for node', node.id, e);
    } finally {
      setLoadingArticles(false);
    }
  };

  const colors = [
    'primary.main',
    'secondary.main',
    'info.main',
    'warning.main',
    'success.main'
  ];

  const nodeColor = colors[level % colors.length];

  return (
    <Box sx={{ mb: 1 }}>
      <ListItem
        disablePadding
        sx={{
          borderRadius: '12px',
          bgcolor: expanded ? 'rgba(0,0,0,0.02)' : 'transparent',
          '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' },
          transition: 'background-color 0.2s'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', py: 1, px: 2 }}>
          <IconButton size="small" onClick={handleToggle} sx={{ mr: 1 }}>
            {expanded ? <ExpandMore /> : <ChevronRight />}
          </IconButton>
          
          <ListItemIcon sx={{ minWidth: 40 }}>
            {node.levelType === 'LIVRE' ? <MenuBook sx={{ color: nodeColor }} /> : <FolderIcon sx={{ color: nodeColor }} />}
          </ListItemIcon>

          <ListItemText 
            primary={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: expanded ? nodeColor : 'text.primary' }}>
                  {node.title}
                </Typography>
                <Chip 
                  label={node.levelType} 
                  size="small" 
                  variant="outlined" 
                  sx={{ fontSize: '10px', height: 20, borderColor: nodeColor, color: nodeColor, opacity: 0.7 }} 
                />
              </Box>
            }
          />

          <Box className="node-actions" sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton size="small" onClick={() => onAddSubNode(node.id!)} title="Ajouter une sous-section">
              <AddIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => onAddArticle(node.id!)} title="Ajouter un article" color="primary">
              <ArticleIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => onEditNode(node)} title="Modifier">
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => onDeleteNode(node.id!)} title="Supprimer" color="error">
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </ListItem>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <Box sx={{ ml: 4, mt: 0.5, borderLeft: '2px solid', borderColor: 'divider', pl: 2 }}>
          {/* Render Child Nodes */}
          {childNodes.length > 0 && (
            <List disablePadding>
              {childNodes.map(child => (
                <LegalNodeItem 
                  key={child.id} 
                  node={child} 
                  allNodes={allNodes} 
                  level={level + 1}
                  onAddSubNode={onAddSubNode}
                  onEditNode={onEditNode}
                  onDeleteNode={onDeleteNode}
                  onAddArticle={onAddArticle}
                  onEditArticle={onEditArticle}
                />
              ))}
            </List>
          )}

          {/* Render Articles */}
          {articles.length > 0 && (
            <Box sx={{ mt: 1, mb: 1 }}>
              <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, ml: 2 }}>
                Articles
              </Typography>
              <List disablePadding>
                {articles.map((art) => (
                  <ListItem 
                    key={art.id} 
                    sx={{ 
                      borderRadius: '8px', 
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.03)' },
                      cursor: 'pointer'
                    }}
                    secondaryAction={
                      <IconButton edge="end" size="small" onClick={() => onEditArticle(art.id!)}>
                        <EditIcon fontSize="inherit" />
                      </IconButton>
                    }
                  >
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <ArticleIcon sx={{ fontSize: 18, color: 'text.disabled' }} />
                    </ListItemIcon>
                    <ListItemText 
                      primary={`${art.number}: ${art.title}`} 
                      primaryTypographyProps={{ variant: 'body2', sx: { fontWeight: 500 } }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {childNodes.length === 0 && articles.length === 0 && !loadingArticles && (
            <Typography variant="caption" sx={{ color: 'text.disabled', fontStyle: 'italic', ml: 2 }}>
              Aucun contenu
            </Typography>
          )}
        </Box>
      </Collapse>
    </Box>
  );
};

export default LegalNodeItem;
