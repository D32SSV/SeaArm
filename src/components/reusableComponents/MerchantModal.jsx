import ReactDOM from "react-dom";

export const MerchantModal = ({ data, onClose }) => {
  if (!data) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="rounded p-2 w-full h-[90vh] relative shadow-lg">
        <div className="flex items-center justify-between gap-4 max-w-sm">
          <button
            onClick={onClose}
            className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
          >
            Close
          </button>
          <button
            title="Copy to clipboard"
            onClick={() =>
              navigator.clipboard.writeText(JSON.stringify(data, null, 2))
            }
            className="cursor-pointer bg-blue-500 flex items-center justify-center text-white rounded"
          >
            <img
              src="/public/task.png"
              alt="copy to clipboard"
              className="w-8 h-8"
            />
          </button>
        </div>
        <div className="w-max h-max border-0 mt-8 flex items-start justify-center flex-col">
          <p className="mb-4 text-red-500 text-lg">Use the clipboard icon to copy the data !</p>
          {Object.entries(data || {}).map(([key, value], index) => {
            return (
              <div
                key={index}
                className="flex items-start justify-between gap-8 w-full resp"
              >
                <p className="font-normal text-[18px]/4 pb-[0.4rem] sm:w-[38vw] lg:w-[18vw] text-text_violet capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] break-all text-wrap md:w-full rounded-md">
                  {key === "pwd" ? "Hidden" : value || "N/A"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
};
