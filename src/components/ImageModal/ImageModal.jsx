import Modal from 'react-modal';

const customStyles = {
  overlay: { backgroundColor: 'rgba(0, 0, 0, 0.85)', zIndex: 1200 },
  content: {
    top: '50%', left: '50%', right: 'auto', bottom: 'auto',
    marginRight: '-50%', transform: 'translate(-50%, -50%)',
    padding: 0, border: 'none', background: 'transparent'
  },
};

Modal.setAppElement('#root');

const ImageModal = ({ isOpen, onClose, image }) => {
  if (!image) return null;

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} style={customStyles}>
      <img src={image.urls.regular} alt={image.alt_description} style={{ maxHeight: '90vh' }} />
    </Modal>
  );
};

export default ImageModal;