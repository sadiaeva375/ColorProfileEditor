import styles from './ImagePanel.module.css';

function ImagePanel({ onImageUpload, uploadedImage }) {
  function handleFileChange(e) {
    const file = e.target.files[0];
    if (file) {
      onImageUpload(file);
    }
  }

  return (
    <div className={styles.panel}>
      {uploadedImage ? (
        <img src={uploadedImage} alt="Uploaded" className={styles.image} />
      ) : (
        <label className={styles.uploadLabel}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className={styles.hiddenInput}
          />
          <p>+ Upload Image</p>
    </label>
    )}
    </div>
  );
}

export default ImagePanel;