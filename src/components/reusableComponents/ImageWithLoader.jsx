import ReactDom from "react-dom";
import { useState } from "react";
import Loader from "./Loader";

const fallbackUrl = "/fallback-image.png"; // You can replace this with any local or external URL

const ImageWithLoader = ({ src, alt, className }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleLoad = () => {
    setLoading(false);
    setError(false);
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
  };
  const imageSrc = error ? fallbackUrl : src;
  return (
    <div className="relative inline-block">
      {loading && <Loader />}
      <img
        src={imageSrc}
        alt={alt}
        className={`${className} cursor-pointer ${
          loading ? "opacity-0" : "opacity-100"
        } transition-opacity duration-300`}
        onLoad={handleLoad}
        onError={handleError}
        onClick={() => setIsPreviewOpen(true)}
      />
      {isPreviewOpen &&
        ReactDom.createPortal(
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setIsPreviewOpen(false)} // Close on background click
          >
            <div className="absolute">
              <img
                src={imageSrc}
                alt={alt}
                className="max-w-[85vw] max-h-[85vh] rounded shadow-lg"
                onClick={(e) => e.stopPropagation()} // Prevent closing on image click
              />
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="absolute top-2 right-2 text-white bg-red-500 hover:bg-black/80 text-xs p-1 rounded-full cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default ImageWithLoader;
