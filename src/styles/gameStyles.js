export const styles = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    maxWidth: '960px',
    margin: '0 auto',
    padding: '20px',
    color: '#1e293b',
  },

  header: {
    textAlign: 'center',
    marginBottom: '24px',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '12px',
  },

  title: {
    margin: 0,
    color: '#14532d',
    fontSize: '1.6rem',
  },

  subtitle: {
    margin: '4px 0 0',
    color: '#64748b',
  },

  card: {
    background: '#fff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },

  textMuted: {
    color: '#475569',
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
    color: '#334155',
  },

  input: {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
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
    background: '#0f172a',
    color: '#fff',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },

  turnBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#fff',
    padding: '12px 14px',
    borderRadius: '10px',
    marginBottom: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    gap: '8px',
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
    border: '2px solid #cbd5e1',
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
    background: '#fff',
    maxWidth: '480px',
    width: '100%',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
  },

  effectBox: {
    background: '#f8fafc',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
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
    background: '#eff6ff',
    borderLeft: '4px solid #2563eb',
    fontSize: '0.88rem',
    color: '#1e3a8a',
    borderRadius: '4px',
  },

  debriefingBox: {
    background: '#f0fdf4',
    padding: '16px',
    borderRadius: '8px',
    borderLeft: '4px solid #16a34a',
    margin: '16px 0',
  },

  btnSecondary: {
    whiteSpace: 'nowrap',
    background: '#f1f5f9',
    color: '#475569',
    border: '1px solid #cbd5e1',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '0.88rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};
