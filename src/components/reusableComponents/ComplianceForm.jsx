import { useEffect, useState } from "react";
import axios from "axios";
import PdfUpload from "./PdfUpload";
import { useParams } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BACKEND_API;

const ComplianceUploadForm = () => {
  const [kycDocs, setKycDocs] = useState({});
  const [kybDocs, setKybDocs] = useState({});
  const [currentlyUploading, setCurrentlyUploading] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState({});
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { token } = useParams();

  const [checkAlreadyUploadedDocs, setCheckAlreadyUploadedDocs] =
    useState(null);

  useEffect(() => {
    setLoading(true);
    const verify = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/compliance/get/${token}`);

        if (res.data.success) {
          // console.log(res.data);

          setCheckAlreadyUploadedDocs(res.data.data);
        }
      } catch (error) {
        setError("Verification failed");
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, []);

  const handleFileChange = (category, key, files) => {
    const setter = category === "kyc" ? setKycDocs : setKybDocs;
    setter((prev) => ({ ...prev, [key]: files[0] }));
  };

  const uploadDocuments = async (docSet, documentCategory) => {
    const entries = Object.entries(docSet).filter(([, file]) => !!file);
    if (entries.length === 0) return;

    const formData = new FormData();
    for (const [documentType, file] of entries) {
      formData.append("file", file);
      formData.append("documentType", documentType);

      formData.append("lead", checkAlreadyUploadedDocs?.lead);

      try {
        // console.log("CURENT DOC", formData);

        // return;
        setCurrentlyUploading(documentType);
        const res = await axios.put(
          `${BASE_URL}/compliance/upload/${token}/?documentCategory=${documentCategory}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        if (res.data.success) {
          setUploadSuccess((prev) => ({
            ...prev,
            [documentType]: true,
          }));
          setErr((prev) => ({ ...prev, [documentType]: null }));
        }
        // console.log(`${documentCategory.toUpperCase()} Upload Success:`);
      } catch (err) {
        const message = err.response?.data?.message || "Upload failed.";
        setErr((prev) => ({ ...prev, [documentType]: message }));
        console.error(
          `${documentCategory.toUpperCase()} Upload Error:`,
          err.response.data
        );
      } finally {
        setCurrentlyUploading(null);
      }
    }
  };

  const kybDocumentList = [
    "Customer application form",
    "Certificate of incorporation (registration)",
    "Memorandum And Article of Association",
    "Certificate of Incumbency",
    "Group Company Structure Chart",
    "Proof of Address (Company)",
    "License",
    "AML Policy",
  ];

  const kycDocumentList = [
    "Proof of Identity (Individual)",
    "Proof of Address (Individual)",
    "PEP Statement",
  ];

  // console.log(uploadSuccess);

  return loading ? (
    <div className="h-screen w-screen bg-gray-500 opacity-25 text-7xl flex items-center justify-center">
      {error ? error : "Loading..."}
    </div>
  ) : (
    <div className="flex items-center justify-start flex-col h-screen w-screen md:w-[80vw] bg-inherit pt-4 px-4">
      {/* KYB */}
      <section className="w-full max-w-3xl text-center mx-auto py-6 md:py-8 border-t-8 border-x-1 rounded-2xl border-b-1 bg-white">
        <h2 className="text-2xl md:text-3xl font-base mb-3">Compliance Form</h2>
        <p className="text-base md:text-lg leading-tight tracking-tighter align-middle">
          Complete your kyc and kyb by uploading the following compliance
          documents.
        </p>
        <p className="text-base md:text-lg leading-tight tracking-tighter align-middle my-8 border-y-1 border-gray-500 py-1 px-2">
          We recommend you to upload all documents at once for seemless
          onboarding.
        </p>
        <p className="text-sm px-4 text-gray-500 -mt-4">
          <span className="text-red-500 text-3xl">*</span>Up to 1 pdf file
          allowed per document, of max size 5 mb
        </p>
      </section>

      <h2 className="text-xl text-center font-semibold mt-8 mb-1">
        KYB – Company Documents
      </h2>
      <div className="bg-inherit w-full max-w-3xl rounded-2xl p-1">
        <div className="grid md:grid-cols-1 gap-6">
          {kybDocumentList.map((doc, index) => (
            <div key={index}>
              <PdfUpload
                handleUpload={(file) => uploadDocuments({ [doc]: file }, "kyb")}
                key={index + 1}
                title={doc}
                maxFiles={1}
                onFileChange={(files) => handleFileChange("kyb", doc, files)}
                disabled={
                  uploadSuccess[doc] ||
                  checkAlreadyUploadedDocs?.kyb?.includes(doc)
                }
                loader={currentlyUploading === doc}
              />
              {err[doc] && (
                <small
                  key={index + ""}
                  className="text-red-500 text-left px-2 my-2"
                >
                  {err[doc]}
                </small>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* KYC */}
      <h2 className="text-xl font-semibold text-center mt-8 mb-1">
        KYC – Individual Documents
      </h2>
      <div className="bg-inherit w-full max-w-3xl rounded-2xl p-1 pb-32">
        <div className="grid md:grid-cols-1 gap-6">
          {kycDocumentList.map((doc, index) => (
            <div key={index}>
              <PdfUpload
                handleUpload={(file) => uploadDocuments({ [doc]: file }, "kyc")}
                key={doc}
                title={doc}
                maxFiles={1}
                onFileChange={(files) => handleFileChange("kyc", doc, files)}
                disabled={
                  uploadSuccess[doc] ||
                  checkAlreadyUploadedDocs?.kyc?.includes(doc)
                }
                loader={currentlyUploading === doc}
              />
              {err[doc] && (
                <small
                  key={index + ""}
                  className="text-red-500 text-left px-2 my-2"
                >
                  {err[doc]}
                </small>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComplianceUploadForm;
