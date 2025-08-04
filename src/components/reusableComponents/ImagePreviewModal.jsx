import ReactDOM from "react-dom";

const ImagePreviewModal = ({ src, alt, onClose }) => {
  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute">
        <img
          src={src}
          alt={alt}
          className="max-w-[85vw] max-h-[85vh] rounded shadow-lg"
          onClick={(e) => e.stopPropagation()}
          loading="lazy"
        />
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white bg-red-500 hover:bg-black/80 text-xs p-1 rounded-full cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>,
    document.body
  );
};

export default ImagePreviewModal;
