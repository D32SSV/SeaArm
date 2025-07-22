import { dateConverter, isValidDate } from "../../../../utils/dateConverter";
import ImageWithLoader from "../../../reusableComponents/ImageWithLoader";

const ViewLead = ({ isOpen, onClose, lead, handleEdit, viewAll = false }) => {
  const initialFormData = {
    name: "",
    description: "",
    location: "",
    venueName: "",
    duration: {
      from: "",
      to: "",
    },
    organizers: "",
    attendees: "",
    status: "",
    pros: "",
    cons: "",
    wasItWorthIt: "",
    estimatedCtc: "",
    remarks: "",
    aPhotoToRemember: "",
    createdBy: "",
    crmUser: "",
  };
  console.log(lead);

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
              handleEdit(lead);
              onClose();
            } else {
              handleRedirectToSource(lead);
            }
          }}
        >
          <img
            src="/icons/edit.png"
            alt="edit"
            className="w-7 mb-2 p-1 rounded-lg"
          />
        </button>
        {Object.entries(lead || initialFormData)
          .filter(
            ([key]) =>
              ![
                "_id",
                "crmUser",
                "businessCard",
                "contact",
                "event",
                "company",
              ].includes(key)
          )
          .map(([key, value], index) => {
            return (
              <div
                key={index}
                className="flex items-start justify-between gap-2 w-full capitalize resp"
              >
                <p className="font-normal text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>
                {typeof value === "object" &&
                key === "duration" &&
                value !== null ? (
                  <div className="font-light text-[20px]/5 mb-[0.4rem] flex flex-col md:flex-row md:gap-8 gap-2 w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {Object.entries(value).map(
                      ([subKey, subValue], subIndex) => (
                        <div key={subIndex} className="text-base">
                          <small className="text-[20px]/5">{subKey}: </small>
                          {isValidDate(subValue)
                            ? dateConverter(subValue)
                            : subValue || "N/A"}
                        </div>
                      )
                    )}
                  </div>
                ) : typeof value === "object" &&
                  key === "aPhotoToRemember" &&
                  value !== null ? (
                  <img
                    src={`${lead.aPhotoToRemember.url}`}
                    alt={`${lead.aPhotoToRemember.name}`}
                    className="w-16"
                  />
                ) : (
                  <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {value || "N/A"}
                  </p>
                )}
              </div>
            );
          })}
        <hr className="border-b-0 w-full border-b-white" />
        <p>Contact Details:</p>
        {Object.entries(lead?.contact || initialFormData).map(
          ([key, value], index) => {
            return (
              <div
                key={index}
                className="flex items-start justify-between gap-2 w-full capitalize resp"
              >
                <p className="font-normal text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>

                {typeof value === "object" &&
                (key === "telegram" || key === "whatsapp") &&
                value !== null ? (
                  <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {value.sameAsPhone
                      ? lead?.contact.phoneNumber
                      : value?.number || "N/A"}
                  </p>
                ) : typeof value === "object" && value !== null ? (
                  <div className="font-light text-[20px]/5 mb-[0.4rem] flex flex-col md:flex-row md:gap-8 gap-2 w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {Object.entries(value).map(
                      ([subKey, subValue], subIndex) => (
                        <div key={subIndex} className="text-base">
                          <small className="text-[20px]/5">{subKey}: </small>
                          {subValue || "N/A"}
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {value || "N/A"}
                  </p>
                )}
              </div>
            );
          }
        )}
        <hr className="border-b-0 w-full border-b-white" />
        <p>Company Details:</p>
        {Object.entries(lead?.company || initialFormData).map(
          ([key, value], index) => {
            return (
              <div
                key={index}
                className="flex items-start justify-between gap-2 w-full capitalize resp"
              >
                <p className="font-normal text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>
                {typeof value === "object" &&
                key === "duration" &&
                value !== null ? (
                  <div className="font-light text-[20px]/5 mb-[0.4rem] flex flex-col md:flex-row md:gap-8 gap-2 w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {Object.entries(value).map(
                      ([subKey, subValue], subIndex) => (
                        <div key={subIndex} className="text-base">
                          <small className="text-[20px]/5">{subKey}: </small>
                          {isValidDate(subValue)
                            ? dateConverter(subValue)
                            : subValue || "N/A"}
                        </div>
                      )
                    )}
                  </div>
                ) : typeof value === "object" &&
                  key === "aPhotoToRemember" &&
                  value !== null ? (
                  <img
                    src={`${lead.aPhotoToRemember.url}`}
                    alt={`${lead.aPhotoToRemember.name}`}
                    className="w-16"
                  />
                ) : (
                  <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                    {value || "N/A"}
                  </p>
                )}
              </div>
            );
          }
        )}
        {lead?.businessCard?.url && (
          <div className="flex items-start justify-between flex-col gap-2 w-full capitalize resp">
            <p className="font-normal text-[18px]/4 pb-[0.4rem] w-[10vw] text-text_violet whitespace-nowrap  capitalize">
              Business Card
            </p>
            {lead?.businessCard?.url ? (
              <ImageWithLoader
                src={lead.businessCard.url}
                alt={lead.businessCard.name}
                className="w-24 rounded p-1"
              />
            ) : (
              "N/A"
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewLead;
