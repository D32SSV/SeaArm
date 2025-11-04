import { useEffect, useId, useRef, useState } from "react";

const PdfUpload = ({
  title = "Upload Attachments If Any, max size 5mb",
  maxFiles = 1,
  onFileChange,
  accept = ".pdf",
  reset = false,
  handleUpload,
  disabled = false,
  loader = false,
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

    setPreviewFile(files);
    onFileChange(files);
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
  const handleClick = () => {
    if (previewFile.length > 0 && typeof handleUpload === "function") {
      handleUpload(previewFile.length > 0 ? previewFile[0] : null, title);
    } else {
      fileRef.current?.click();
    }
  };

  const inputId = useId();

  return disabled ? (
    <p className="text-lg font-medium border-1 rounded-lg bg-white p-2 ">
      {title} : <span className="text-green-600"> Upload successful</span>
    </p>
  ) : (
    <div className="w-full flex items-start justify-start md:items-center flex-col border-1 rounded-lg bg-white">
      <div className="w-full flex items-start justify-between p-2">
        <label
          htmlFor={inputId}
          className="block text-lg font-medium text-gray-700 cursor-pointer"
        >
          {title}
        </label>

        <div>
          <button
            type="button"
            onClick={handleClick}
            className={`px-3 py-1.5 text-sm font-medium text-white ${
              disabled
                ? "bg-gray-400 cursor-not-allowed"
                : previewFile.length > 0
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            } rounded-md`}
            disabled={disabled || loader}
          >
            {loader
              ? "Uploading..."
              : disabled
              ? "Uploaded"
              : previewFile.length > 0
              ? "Upload"
              : "Select"}
          </button>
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
      </div>

      {previewFile.length > 0 && (
        <div className="grid grid-cols-2 gap-3 p-2">
          {previewFile.map((file, idx) => {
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
                {isPDF ? (
                  <div className="flex items-center gap-2 text-rose-600">
                    <span className="text-sm truncate">
                      {file.name.slice(0, 52) + "...pdf"}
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

export default PdfUpload;
