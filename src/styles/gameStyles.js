const temas = {
  claro: {
    bodyFundo: '#f8fafc',
    containerTexto: '#1e293b',
    headerBorda: '#e2e8f0',
    titleCor: '#14532d',
    subtitleCor: '#64748b',
    cardFundo: '#ffffff',
    textMutedCor: '#475569',
    labelCor: '#334155',
    inputBorda: '#cbd5e1',
    inputFundo: '#ffffff',
    btnActionFundo: '#0f172a',
    btnActionTexto: '#ffffff',
    effectBoxFundo: '#f8fafc',
    realDataFundo: '#eff6ff',
    realDataTexto: '#1e3a8a',
    debriefingFundo: '#f0fdf4',
    btnSecFundo: '#f1f5f9',
    btnSecTexto: '#475569',
  },
  escuro: {
    bodyFundo: '#0f172a',
    containerTexto: '#f1f5f9',
    headerBorda: '#334155',
    titleCor: '#4ade80',
    subtitleCor: '#94a3b8',
    cardFundo: '#1e293b',
    textMutedCor: '#cbd5e1',
    labelCor: '#e2e8f0',
    inputBorda: '#475569',
    inputFundo: '#0f172a',
    btnActionFundo: '#16a34a',
    btnActionTexto: '#ffffff',
    effectBoxFundo: '#0f172a',
    realDataFundo: '#172554',
    realDataTexto: '#bfdbfe',
    debriefingFundo: '#052e16',
    btnSecFundo: '#334155',
    btnSecTexto: '#e2e8f0',
  },
};

export const getStyles = (darkMode = false) => {
  const cor = darkMode ? temas.escuro : temas.claro;

  return {
    container: {
      fontFamily: 'system-ui, sans-serif',
      maxWidth: '960px',
      width: '100%',
      boxSizing: 'border-box',
      margin: '0 auto',
      padding: '12px', 
      color: cor.containerTexto,
      transition: 'color 0.3s ease',
    },

    header: {
      textAlign: 'center',
      marginBottom: '24px',
      borderBottom: `2px solid ${cor.headerBorda}`,
      paddingBottom: '12px',
    },

    title: {
      margin: 0,
      color: cor.titleCor,
      fontSize: '1.6rem',
    },

    subtitle: {
      margin: '4px 0 0',
      color: cor.subtitleCor,
    },

    card: {
      background: cor.cardFundo,
      padding: '16px', 
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      transition: 'background 0.3s ease',
    },

    textMuted: {
      color: cor.textMutedCor,
      marginBottom: '16px',
      lineHeight: '1.5',
    },

    gridInputs: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '12px',
      marginBottom: '20px',
    },

    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
    },

    label: {
      fontSize: '0.85rem',
      fontWeight: 'bold',
      marginBottom: '4px',
      color: cor.labelCor,
    },

    input: {
      padding: '8px 12px',
      borderRadius: '6px',
      border: `1px solid ${cor.inputBorda}`,
      background: cor.inputFundo,
      color: cor.containerTexto,
      fontSize: '1rem',
    },

    btnPrimary: {
      background: '#15803d',
      color: '#fff',
      border: 'none',
      padding: '12px 20px',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
    },

    btnAction: {
      whiteSpace: 'nowrap',
      background: cor.btnActionFundo,
      color: cor.btnActionTexto,
      border: 'none',
      padding: '10px 16px',
      borderRadius: '8px',
      fontSize: '0.9rem',
      fontWeight: 'bold',
      cursor: 'pointer',
    },

    turnBar: {
      display: 'flex',
      flexWrap: 'wrap', 
      justifyContent: 'space-between',
      alignItems: 'center',
      background: cor.cardFundo,
      padding: '12px 14px',
      borderRadius: '10px',
      marginBottom: '16px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      gap: '10px',
    },

    badgeTurn: {
      background: '#dcfce7',
      color: '#166534',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '0.85rem',
      fontWeight: 'bold',
    },

    territoryTag: {
      whiteSpace: 'nowrap',
      marginLeft: '6px',
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '0.78rem',
      fontWeight: 'bold',
    },

    board: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },

    trackRow: {
      padding: '14px',
      borderRadius: '8px',
      boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
      transition: 'all 0.3s',
    },

    playerInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '8px',
    },

    cellsContainer: {
      display: 'flex',
      gap: '4px',
      overflowX: 'auto',
    },

    cell: {
      flex: 1,
      minWidth: '32px',
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '6px',
      border: `2px solid ${cor.inputBorda}`,
      fontSize: '0.85rem',
      fontWeight: 'bold',
    },

    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      zIndex: 100,
    },

    modal: {
      background: cor.cardFundo,
      color: cor.containerTexto,
      maxWidth: '480px',
      width: '100%',
      maxHeight: '88vh',
      overflowY: 'auto',  
      boxSizing: 'border-box',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    },


    effectBox: {
      background: cor.effectBoxFundo,
      padding: '12px',
      borderRadius: '8px',
      border: `1px solid ${cor.headerBorda}`,
      marginTop: '12px',
    },

    btnLink: {
      background: 'none',
      border: 'none',
      color: '#2563eb',
      textDecoration: 'underline',
      cursor: 'pointer',
      padding: 0,
      fontSize: '0.9rem',
      fontWeight: 'bold',
    },

    realDataBox: {
      marginTop: '8px',
      padding: '10px',
      background: cor.realDataFundo,
      borderLeft: '4px solid #2563eb',
      fontSize: '0.88rem',
      color: cor.realDataTexto,
      borderRadius: '4px',
    },

    debriefingBox: {
      background: cor.debriefingFundo,
      padding: '16px',
      borderRadius: '8px',
      borderLeft: '4px solid #16a34a',
      margin: '16px 0',
    },

    btnSecondary: {
      whiteSpace: 'nowrap',
      background: cor.btnSecFundo,
      color: cor.btnSecTexto,
      border: `1px solid ${cor.inputBorda}`,
      padding: '10px 14px',
      borderRadius: '8px',
      fontSize: '0.88rem',
      fontWeight: 'bold',
      cursor: 'pointer',
    },
  };
};

export const styles = getStyles(false);