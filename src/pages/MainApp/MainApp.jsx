import { useState } from 'react';
import styles from './MainApp.module.css';
import Toolbar from '../../components/Toolbar/Toolbar';
import ImagePanel from '../../components/ImagePanel/ImagePanel';
import { extractICCProfile } from '../../utils/iccParser';

function MainApp() {
  const [selectedProfile, setSelectedProfile] = useState('');
  const [originalProfile, setOriginalProfile] = useState('');
  const [activePanel, setActivePanel] = useState('upload');
  const [uploadedImage, setUploadedImage] = useState(null);

  async function handleImageUpload(file) {
    const imageUrl = URL.createObjectURL(file);
    setUploadedImage(imageUrl);
    setActivePanel('preview');

    const detectedProfile = await extractICCProfile(file);
    setOriginalProfile(detectedProfile);
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.appTitle}>Color Profile Editor</h1>
      <div className={styles.container}>
        <Toolbar
          originalProfile={originalProfile}
          onProfileChange={setSelectedProfile}
          activePanel={activePanel}
        />
        <div className={styles.panels}>
          <ImagePanel
            onImageUpload={handleImageUpload}
            uploadedImage={uploadedImage}
          />
          <div className={styles.panel}>
            {uploadedImage ? (
              <img src={uploadedImage} alt="Preview" className={styles.previewImage} />
            ) : (
              <p>Preview will show here</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainApp;