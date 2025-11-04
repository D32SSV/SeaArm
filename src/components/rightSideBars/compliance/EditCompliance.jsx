import React, { useEffect, useState } from "react";
import { useAuthData } from "../../../hooks/useAuthData";
import { useDispatch } from "react-redux";
import {
  deleteCompianceDoc,
  updateComplianceStatus,
} from "../../../api/complianceApi";
import { updateArray } from "../../../utils/updateArray";
import { updateData } from "../../../redux/slice/authSlice";
import CB2 from "../../reusableComponents/CB2";
import Delete from "../../reusableComponents/Delete";

const EditCompliance = ({ isOpen, onClose, compliance }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [docToDelete, setDocToDelete] = useState(null);
  const [err, setErr] = useState("");
  const [formData, setFormData] = useState({ _id: compliance?._id });
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (compliance) {
      let { _id, status } = compliance;
      setFormData({ _id, status });
    }
  }, [compliance]);

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDeleteComplianceDoc = async (doc) => {
    try {
      if (
        !doc ||
        !doc?.file?.firebaseName ||
        !doc.documentCategory ||
        !doc.complianceId
      ) {
        setErr("Missing information to delete the document.");
        return;
      }
      const formData = {
        _id: doc.complianceId,
        firebaseName: doc.file.firebaseName,
        documentCategory: doc.documentCategory,
      };
      setIsLoading(true);
      // console.log("DELETING THIS ", formData);
      // return;
      const response = await deleteCompianceDoc(id, formData, token);
      if (response.success) {
        let payload = updateArray(
          data.compliance,
          response.data,
          compliance._id
        );
        dispatch(updateData({ compliance: payload }));
        setDeleteModalOpen(false);
        onClose();
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "An unknown error occurred during doc creation";
      setErr(message);
    } finally {
      setIsLoading(false);
    }
  };
  const status = ["reviewing", "passed", "failed"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData) {
      setErr("Change status before submitting or press Cancel");
      return;
    }
    try {
      // console.log("DATA>>>", formData);return;
      setIsUpdating(true);
      const response = await updateComplianceStatus(id, formData, token);
      if (response.success) {
        let payload = updateArray(
          data.compliance,
          response.data,
          compliance._id
        );

        dispatch(
          updateData({
            compliance: payload,
          })
        );

        setFormData(null);
        setErr("");
        onClose();
      } else {
        console.error("API did not return a valid compliance object");
      }
    } catch (error) {
      console.error(
        "Error creating compliance:",
        error.response?.data || error.message
      );
      setErr("Failed to add compliance. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 dark:bg-crypto_violet/30 bg-rose-500/30 flex justify-end transition-all duration-300 ease-in-out ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={handleOutSideClick}
    >
      <div
        className={`bg-rose-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[60vw] max-[915px]:w-[90vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-rose-400 pl-6 text-left flex flex-col items-start justify-start gap-6 transform transition-transform duration-300 ease-in-out overflow-y-auto py-10 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {Object.entries(compliance || initialFormData)
          .filter(
            ([key]) =>
              ![
                "_id",
                "crmUser",
                "lead",
                "kyc",
                "kyb",
                "link",
                "status",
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

                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {value || "N/A"}
                </p>
              </div>
            );
          })}
        <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
          <label className="w-[80px] font-normal text-lg py-[0.4rem]">
            Status
          </label>
          <select
            name="status"
            value={formData["status"]}
            onChange={handleChange}
            className="statusCls"
          >
            <option
              className="font-light text-crypto_violet dark:text-rose-400"
              value=""
            >
              Select Status
            </option>
            {status.map((t, idx) => (
              <option
                className="font-light text-crypto_violet dark:text-rose-400"
                key={idx}
                value={t}
              >
                {t}
              </option>
            ))}
          </select>
        </div>
        <hr className="border-b-0 w-full border-b-white" />
        <p>Company Kyb Docs:</p>
        {compliance?.kyb?.map((doc, index) => {
          return (
            <div
              key={index}
              className="flex items-start justify-start gap-2 w-full capitalize resp"
            >
              <p className="font-normal text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                {doc.documentType.replace(/([A-Z])/g, " $1")}
              </p>
              {typeof doc?.file === "object" && doc?.file !== null ? (
                <div className="flex items-center gap-2 sm:ml-6 text-rose-600">
                  <span className="text-sm truncate">
                    {doc.file.name.slice(0, 21) + "...pdf"}
                  </span>{" "}
                  <button
                    className="mx-4"
                    onClick={() => {
                      setDocToDelete({
                        ...doc,
                        documentCategory: "kyb",
                        complianceId: compliance._id,
                      });
                      setDeleteModalOpen(true);
                    }}
                  >
                    <img
                      src="/icons/trash.png"
                      className="w-5 bg-red-800 cursor-pointer rounded hover:bg-red-600"
                    />
                  </button>
                </div>
              ) : (
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {"N/A"}
                </p>
              )}
            </div>
          );
        })}
        <hr className="border-b-0 w-full border-b-white" />
        <p>Kyc Docs:</p>
        {compliance?.kyc?.map((doc, index) => {
          return (
            <div
              key={index}
              className="flex items-start justify-start gap-2 w-full capitalize resp"
            >
              <p className="font-normal text-[18px]/4 pb-[0.4rem] w-[28vw] text-text_violet whitespace-nowrap  capitalize">
                {doc.documentType.replace(/([A-Z])/g, " $1")}
              </p>
              {typeof doc?.file === "object" && doc?.file !== null ? (
                <div className="flex items-center gap-2 sm:ml-6 text-rose-600">
                  <span className="text-sm truncate">
                    {doc.file.name.slice(0, 21) + "...pdf"}{" "}
                  </span>
                  <button
                    className="mx-4"
                    onClick={() => {
                      setDocToDelete({
                        ...doc,
                        documentCategory: "kyc",
                        complianceId: compliance._id,
                      });
                      setDeleteModalOpen(true);
                    }}
                  >
                    <img
                      src="/icons/trash.png"
                      className="w-5 bg-red-800 cursor-pointer rounded hover:bg-red-600"
                    />
                  </button>
                </div>
              ) : (
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {"N/A"}
                </p>
              )}
            </div>
          );
        })}
        <div className="flex md:flex-row flex-col items-start justify-start gap-4">
          <CB2 title={"Update"} onClick={handleSubmit} />
          <CB2 title={"Cancel"} onClick={() => handleOutSideClick()} />
        </div>
        {deleteModalOpen && (
          <Delete
            onConfirm={() => handleDeleteComplianceDoc(docToDelete)}
            onCancel={() => setDeleteModalOpen(false)}
            err={err}
            loader={isLoading}
          />
        )}
      </div>
    </div>
  );
};

export default EditCompliance;
