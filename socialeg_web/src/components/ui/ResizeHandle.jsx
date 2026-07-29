import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

export function SidebarResizeHandle() {
  const { sidebarWidth, setSidebarWidth } = useApp();
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      // Activity bar width is 48px
      const newWidth = Math.max(160, Math.min(550, e.clientX - 48));
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, setSidebarWidth]);

  return (
    <div
      className={`resize-handle-vertical ${isDragging ? 'dragging' : ''}`}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      title="Glissez pour redimensionner le panneau latéral"
    />
  );
}

export function RightSidebarResizeHandle() {
  const { rightSidebarWidth, setRightSidebarWidth } = useApp();
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      // Glissement vers la gauche augmente la largeur, vers la droite diminue la largeur
      const newWidth = Math.max(180, Math.min(550, window.innerWidth - e.clientX));
      setRightSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, setRightSidebarWidth]);

  return (
    <div
      className={`resize-handle-vertical ${isDragging ? 'dragging' : ''}`}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      title="Glissez pour redimensionner le panneau latéral droit"
    />
  );
}

export function TerminalResizeHandle() {
  const { setTerminalHeight } = useApp();
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const newHeight = Math.max(80, Math.min(600, window.innerHeight - e.clientY));
      setTerminalHeight(newHeight);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'row-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, setTerminalHeight]);

  return (
    <div
      className={`resize-handle-horizontal ${isDragging ? 'dragging' : ''}`}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      title="Glissez pour redimensionner le panneau inférieur"
    />
  );
}
