import { useEffect, useId, useRef, useState } from "react";
import { convertHeicToJpeg } from "../../utils/convertHeicToJpeg";

const FileUpload = ({
  title = "Upload Attachments If Any",
  maxFiles = 1,
  onFileChange,
  accept = "image/*,.pdf",
  reset = false,
}) => {
  const [previewFile, setPreviewFile] = useState([]);
  const fileRef = useRef(null);

  useEffect(() => {
    if (reset) {
      setPreviewFile([]);
      if (fileRef.current) {
        fileRef.current.value = null;
      }
    }
  }, [reset]);

  const handleFileInput = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length > maxFiles) {
      alert(`You can upload up to ${maxFiles} file${maxFiles > 1 ? "s" : ""}`);
      return;
    }
    const processedFiles = await Promise.all(
      files.map(async (f) => await convertHeicToJpeg(f))
    );
    setPreviewFile(processedFiles);
    onFileChange(processedFiles);
    if (fileRef.current) {
      fileRef.current.value = null;
    }
  };

  const removeFile = () => {
    setPreviewFile([]);
    onFileChange([]);
    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  const inputId = useId();

  return (
    <div className="w-max flex items-start justify-start md:items-center flex-col md:flex-row md:gap-4 gap-6">
      <label
        htmlFor={inputId}
        className="flex flex-col items-center justify-center w-max p-2 h-max border-2 border-dashed border-pink-400 rounded-lg cursor-pointer"
      >
        <div className="flex flex-col items-center justify-center">
          <p className="text-sm text-pink-600">{title}</p>
          <p className="text-xs text-pink-500">
            Up to {maxFiles} file{maxFiles > 1 ? "s" : ""} allowed
          </p>
        </div>
        <input
          ref={fileRef}
          id={inputId}
          type="file"
          accept={accept}
          onChange={handleFileInput}
          className="hidden"
          multiple={maxFiles > 1}
        />
      </label>

      {previewFile.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {previewFile.map((file, idx) => {
            const isImage = file.type.startsWith("image/");
            const isPDF = file.type === "application/pdf";
            return (
              <div
                key={idx}
                className="flex items-center gap-3 rounded w-max relative"
              >
                <button
                  className="bg-red-500 text-white cursor-pointer rounded-full w-4 h-4 flex items-center justify-center absolute -top-3 -right-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile();
                  }}
                >
                  x
                </button>
                {isImage ? (
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${idx + 1}`}
                    className="w-16 h-16 rounded"
                  />
                ) : isPDF ? (
                  <div className="flex items-center gap-2 text-pink-600">
                    <span className="text-sm truncate">
                      {file.name.slice(0, 21) + "...pdf"}
                    </span>
                  </div>
                ) : (
                  <span className="text-sm text-gray-700">{file.name}</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
