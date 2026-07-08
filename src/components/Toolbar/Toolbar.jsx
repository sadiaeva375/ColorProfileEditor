import styles from './Toolbar.module.css';

function Toolbar({originalProfile, onProfileChange, activePanel}) {
  return (
    <div className={styles.toolbar}>
      {/* Always visible on desktop, conditionally visible on mobile/tablet */}
      <span className={`${styles.label} ${activePanel !== 'preview' ? styles.activeMobile : styles.hiddenMobile}`}>
        Original: {originalProfile || 'No image loaded'}
      </span>
      <span className={`${styles.label} ${activePanel === 'preview' ? styles.activeMobile : styles.hiddenMobile}`}>
        Preview:
        <select onChange={(e) => onProfileChange(e.target.value)}>
          <option value="">Choose Profile</option>
          <option value="fogra51">Fogra51</option>
          <option value="swop">US Web Coated SWOP v2</option>
          <option value="gracol">GRACoL 2006</option>
        </select>
      </span>
    </div>
  );
}

export default Toolbar;