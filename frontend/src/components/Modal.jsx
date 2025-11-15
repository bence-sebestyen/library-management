import ReactDOM from "react-dom";

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) {
    return null;
  }
  return ReactDOM.createPortal(
    <div className="overlay">
      <div className="popup">
        <button className="btn btn-close" onClick={() => onClose()}></button>
        {children}
      </div>
    </div>,
    document.body
  );
}

export default Modal;
