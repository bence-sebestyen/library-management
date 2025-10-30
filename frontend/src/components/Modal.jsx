function Modal({ isOpen, onClose, children }) {
  if (!isOpen) {
    return null;
  }
  return (
    <div className="overlay">
      <div className="popup">
        <button className="btn btn-close" onClick={() => onClose()}></button>
        {children}
      </div>
    </div>
  );
}

export default Modal;
