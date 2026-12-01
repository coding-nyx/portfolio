import './cyberpunkOverlay.css';
import { useTheme } from './useTheme.js';

const CyberpunkOverlay = () => {
  const { theme } = useTheme();

  if (theme !== 'cyberpunk') return null;

  return (
    <div className="cyberpunk-overlay" aria-hidden="true">
      <div className="cyberpunk-vignette" />
      <div className="cyberpunk-scanlines" />
      <div className="cyberpunk-moving-line" />
      <div className="cyberpunk-crt-flicker" />
    </div>
  );
};

export default CyberpunkOverlay;
