import React, { useEffect, useState } from "react";
import { PDFModal } from "../../reusableComponents/PdfModal";
import { useAuthData } from "../../../hooks/useAuthData";
const BASE_URL = import.meta.env.VITE_FRONTEND_URL;

const ViewCompliance = ({
  isOpen,
  onClose,
  compliance,
  handleEdit,
  viewAll = false,
}) => {
  const { id } = useAuthData();
  const initialFormData = {
    name: "",
    link: "",
    status: "",
    kyb: [
      { documentType: "Customer application form" },
      { documentType: "Certificate of incorporation (registration)" },
      { documentType: "Memorandum And Article of Association" },
      { documentType: "Certificate of Incumbency" },
      { documentType: "Group Company Structure Chart" },
      { documentType: "Proof of Address (Company)" },
      { documentType: "License" },
      { documentType: "AML Policy" },
    ],
    kyc: [
      { documentType: "Proof of Identity (Individual)" },
      { documentType: "Proof of Address (Individual)" },
      { documentType: "PEP Statement" },
    ],
  };
  const [formData, setFormData] = useState(initialFormData);
  const [copy, setCopy] = useState({
    link: "Form Link",
    complianceId: "Compliance Id",
  });

  useEffect(() => {
    if (!compliance) return;
    const mergeDocs = (existing, received) => {
      return existing.map((doc) => {
        const receivedDoc = received.find(
          (d) => d.documentType === doc.documentType
        );
        return receivedDoc ? { ...doc, ...receivedDoc } : doc;
      });
    };
    setFormData((prev) => ({
      ...prev,
      name: compliance.name || prev.name,
      link: compliance.link || prev.link,
      status: compliance.status || prev.status,
      kyb: mergeDocs(initialFormData.kyb, compliance.kyb || []),
      kyc: mergeDocs(initialFormData.kyc, compliance.kyc || []),
    }));
  }, [compliance]);
  const [selectedPDF, setSelectedPDF] = useState(null);

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  console.log(compliance);

  const handleCopyClick = (link = false) => {
    if (link) {
      setCopy((prev) => ({ ...prev, link: "Copied !" }));
      setTimeout(
        () => setCopy((prev) => ({ ...prev, link: "Form Link" })),
        1000
      );
    } else {
      setCopy((prev) => ({ ...prev, complianceId: "Copied !" }));
      setTimeout(
        () => setCopy((prev) => ({ ...prev, complianceId: "Compliance Id" })),
        1000
      );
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
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[60vw] max-[915px]:w-[90vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 px-6 text-left flex flex-col items-start justify-start gap-6 transform transition-transform duration-300 ease-in-out overflow-y-auto py-10 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-sm md:text-[18px]/4 flex items-center justify-center gap-1 px-1 pt-5 pb-3 cursor-pointer hover:bg-red-500 dark:bg-pink-300"
          onClick={() => {
            if (!viewAll) {
              handleEdit(compliance);
              onClose();
            } else {
              handleRedirectToSource(compliance);
            }
          }}
        >
          <img
            src="/icons/edit.png"
            alt="edit"
            className="w-7 mb-2 p-1 rounded-lg"
          />
        </button>
        <div className="flex items-start justify-start gap-2">
          <button
            title="Copy compliance form link"
            className="p-1 rounded-md border cursor-pointer hover:bg-red-700"
            onClick={() => {
              navigator.clipboard.writeText(compliance?.link);
              handleCopyClick(true);
            }}
          >
            {copy.link}
          </button>
          <button
            title="Copy compliance id"
            className="p-1 rounded-md border cursor-pointer hover:bg-red-700"
            onClick={() => {
              navigator.clipboard.writeText(compliance?._id);
              handleCopyClick();
            }}
          >
            {copy.complianceId}
          </button>
        </div>
        {Object.entries(compliance || initialFormData)
          .filter(
            ([key]) =>
              !["_id", "crmUser", "lead", "kyc", "kyb", "link"].includes(key)
          )
          .map(([key, value], index) => {
            return (
              <div
                key={index}
                className="flex items-start justify-between gap-2 w-full capitalize resp"
              >
                <p className="font-normal text-sm md:text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>

                <p className="font-light text-md md:text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {value || "N/A"}
                </p>
              </div>
            );
          })}
        <hr className="border-b-0 w-full border-b-white" />
        <p className="text-center w-full -my-4">Kyb Docs:</p>
        <hr className="border-b-0 w-full border-b-white" />
        {formData?.kyb?.map((doc, index) => {
          return (
            <div
              key={index}
              className="flex items-start justify-start gap-2 w-full capitalize resp"
            >
              <p className="font-normal text-sm md:text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                {doc.documentType.replace(/([A-Z])/g, " $1")}
              </p>
              {typeof doc?.file === "object" && doc?.file !== null ? (
                <div
                  className="flex items-center gap-2 sm:ml-6 text-pink-600 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPDF(doc.file.viewUrl);
                  }}
                >
                  <span className="text-sm truncate">
                    {doc.file.name.slice(0, 21) + "...pdf"}
                  </span>{" "}
                  <a
                    href={doc.file.downloadUrl}
                    download={doc.documentType}
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-white p-1 text-sm py-0 rounded dark:hover:bg-crypto_violet dark:bg-sdl bg-pink-800 hover:bg-pink-600"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Download
                  </a>
                </div>
              ) : (
                <p className="font-light text-md md:text-[20px]/5 mb-[0.4rem] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {"N/A"}
                </p>
              )}
            </div>
          );
        })}
        <hr className="border-b-0 w-full border-b-white" />
        <p className="text-center w-full -my-4">Kyc Docs:</p>
        <hr className="border-b-0 w-full border-b-white" />

        {formData?.kyc?.map((doc, index) => {
          return (
            <div
              key={index}
              className="flex items-start justify-start gap-2 w-full capitalize resp"
            >
              <p className="font-normal text-sm md:text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                {doc.documentType.replace(/([A-Z])/g, " $1")}
              </p>
              {typeof doc?.file === "object" && doc?.file !== null ? (
                <div
                  className="flex items-center gap-2 sm:ml-6 text-pink-600 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPDF(doc.file.viewUrl);
                  }}
                >
                  <span className="text-sm truncate">
                    {doc.file.name.slice(0, 21) + "...pdf"}{" "}
                    <a
                      href={doc.file.downloadUrl}
                      download={doc.documentType}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white p-1 rounded dark:hover:bg-crypto_violet dark:bg-sdl bg-pink-800 hover:bg-pink-600"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Download
                    </a>
                  </span>
                </div>
              ) : (
                <p className="font-light text-md md:text-[20px]/5 mb-[0.4rem]  lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {"N/A"}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {selectedPDF && (
        <PDFModal url={selectedPDF} onClose={() => setSelectedPDF(null)} />
      )}
    </div>
  );
};

export default ViewCompliance;
