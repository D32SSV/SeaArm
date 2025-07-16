import { useState } from "react";
import CB2 from "../../../reusableComponents/CB2";
import Loader from "../../../reusableComponents/Loader";

const ViewEvent = ({ isOpen, onClose, event, handleEdit, viewAll = false }) => {
  const tempFormData = {
    name: "React Developers Meetup",
    description: "A gathering to explore React 19 features and best practices.",
    location: "123 Tech Street, San Francisco, CA",
    venueName: "Tech Hub SF",
    duration: {
      from: "2025-07-25T18:00:00",
      to: "2025-07-25T21:00:00",
    },
    organizers: "Alice Johnson, Bob Smith",
    attendees: "Jane Doe, John Lee, Sara Kim",
    status: "Completed",
    pros: "Great networking, insightful talks, good food.",
    cons: "Room was a bit small, started late.",
    wasItWorthIt: "Yes, very much!",
    estimatedCtc: "$500",
    remarks: "Plan for a larger space next time. Invite more panelists.",
    aPhotoToRemember: "https://example.com/photos/react-meetup.jpg",
    createdBy: "user-101",
  };

  const [formData, setFormData] = useState(tempFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
      setFormData(initialFormData);
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 dark:bg-crypto_violet/30 bg-pink-500/30 flex justify-end transition-all duration-300 ease-in-out ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={handleOutSideClick}
    >
      <div
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[60vw] max-[915px]:w-[90vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-start gap-6 transform transition-transform duration-300 ease-in-out overflow-y-auto py-10 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-1 pt-5 pb-3 cursor-pointer hover:bg-red-500 dark:bg-pink-300"
          onClick={() => {
            if (!viewAll) {
              handleEdit(event);
              onClose();
            } else {
              handleRedirectToSource(event);
            }
          }}
        >
          <img
            src="/icons/edit.png"
            alt="edit"
            className="w-7 mb-2 p-1 rounded-lg"
          />
        </button>
        {Object.entries(tempFormData).map(([key, value], index) => {
          return (
            <div
              key={index}
              className="flex items-start justify-between gap-2 w-full resp"
            >
              <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw] capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </p>
              {typeof value === "object" && value !== null ? (
                <div className="font-light text-[20px]/5 mb-[0.4rem] flex flex-col md:flex-row md:gap-8 gap-2 w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {Object.entries(value).map(([subKey, subValue], subIndex) => (
                    <div key={subIndex}>
                      <strong>{subKey}:</strong> {subValue || "N/A"}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {value || "N/A"}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewEvent;
