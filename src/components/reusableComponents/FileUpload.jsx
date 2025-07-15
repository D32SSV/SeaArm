import { useState } from "react";

const FileUpload = ({
  maxFiles = 1,
  onFileChange = null,
  accept = "image/*,.pdf",
}) => {
  const [previews, setPreviews] = useState([]);

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > maxFiles) {
      alert(`You can upload up to ${maxFiles} file${maxFiles > 1 ? "s" : ""}`);
      return;
    }

    setPreviews(files); // store File objects for logic
    onFileChange(files); // send files to parent
  };

  const removeFile = () => {
    setPreviews([]);
    onFileChange(null);
  };

  return (
    <div className="w-full flex items-start justify-start md:items-center flex-col md:flex-row md:gap-4 gap-6">
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center w-max p-2 h-max border-2 border-dashed border-pink-400 rounded-lg cursor-pointer"
      >
        <div className="flex flex-col items-center justify-center">
          <p className="text-sm text-pink-600">
            Upload Business Card If Any
          </p>
          <p className="text-xs text-pink-500">
            Up to {maxFiles} file{maxFiles > 1 ? "s" : ""} allowed
          </p>
        </div>
        <input
          id="file-upload"
          type="file"
          accept={accept}
          onChange={handleFileInput}
          className="hidden"
          multiple={maxFiles > 1}
        />
      </label>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {previews.map((file, idx) => {
            const isImage = file.type.startsWith("image/");
            const isPDF = file.type === "application/pdf";

            return (
              <div
                key={idx}
                className="flex items-center gap-3 rounded w-max relative"
              >
                <button
                  className="bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center absolute -top-3 -right-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log("JAI Shri Ram");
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
