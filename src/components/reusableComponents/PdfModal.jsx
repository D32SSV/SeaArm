import ReactDOM from "react-dom";

export const PDFModal = ({ url, onClose }) => {
  if (!url) return null;

  const fileName = url.split("/").pop()?.split("?")[0] || "document.pdf";

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded p-2 w-full h-[90vh] relative shadow-lg">
        <button
          onClick={onClose}
          className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
        >
          Close
        </button>
        {/* <a
          href={url}
          download={fileName}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-2 right-24 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Download
        </a> */}
        <iframe
          src={url}
          title="PDF Preview"
          className="w-full h-full border-0 mt-8"
        ></iframe>
      </div>
    </div>,
    document.body
  );
};
