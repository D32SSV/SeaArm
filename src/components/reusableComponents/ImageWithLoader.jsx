import { useState } from "react";

import Loader from "./Loader";
import ImagePreviewModal from "./ImagePreviewModal";

const fallbackUrl = "/public/logo.png";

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
        loading="lazy"
      />
      {isPreviewOpen && (
        <ImagePreviewModal
          src={imageSrc}
          alt={alt}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
    </div>
  );
};

export default ImageWithLoader;
