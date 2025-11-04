import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAuthData } from "../../../../hooks/useAuthData";
import { updateData } from "../../../../redux/slice/authSlice";
import CB2 from "../../../reusableComponents/CB2";
import Loader from "../../../reusableComponents/Loader";
import FileUpload from "../../../reusableComponents/FileUpload";
import { useParams } from "react-router-dom";
import { updateLead } from "../../../../api/leadApi";
import { formatDateFromDB } from "../../../../utils/dateConverter";
import { updateArray } from "../../../../utils/updateArray";
import { createComplianceOrUpdateName } from "../../../../api/complianceApi";

const EditLead = ({ isOpen, onClose, lead }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const user = useSelector((state) => state.auth.user.name);
  const eventId = useParams()?.id;
  const alreadyExistingCompliance = data?.compliance?.find(
    (c) => c.lead === lead?._id
  );
  const initialFormData = {
    name: "",
    contact: {
      phoneNumber: "",
      whatsapp: {
        sameAsPhone: true,
        number: "",
      },
      telegram: {
        sameAsPhone: true,
        number: "",
      },
      email: "",
      linkedin: "",
    },
    company: {
      name: "",
      website: "",
      postalAddress: "",
      email: "",
    },
    designation: "",
    industry: "",
    description: "",
    servicesOfInterest: "",
    dateOfMeeting: "",
    leadType: "",
    status: "",
    followUpDate: "",
    createdBy: user,
    event: eventId,
    crmUser: id,
    remarks: "",
    sourceType: "",
    businessCard: "",
    conversionPotential: "",
  };

  const [changesInFormData, setChangesInFormData] = useState(initialFormData);
  const [formData, setFormData] = useState(initialFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resetUpload, setResetUpload] = useState(false);
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    if (lead && isOpen) {
      const updatedFormData = {
        _id: lead._id,
        name: lead?.name || "",
        contact: {
          phoneNumber: lead?.contact?.phoneNumber || "",
          whatsapp: {
            sameAsPhone: lead?.contact?.whatsapp?.sameAsPhone ?? true,
            number: lead?.contact?.whatsapp?.number || "",
          },
          telegram: {
            sameAsPhone: lead?.contact?.telegram?.sameAsPhone ?? true,
            number: lead?.contact?.telegram?.number || "",
          },
          email: lead?.contact?.email || "",
          linkedin: lead?.contact?.linkedin || "",
        },
        company: {
          name: lead?.company?.name || "",
          website: lead?.company?.website || "",
          postalAddress: lead?.company?.postalAddress || "",
          email: lead?.company?.email || "",
        },
        designation: lead?.designation || "",
        industry: lead?.industry || "",
        description: lead?.description || "",
        servicesOfInterest: lead?.servicesOfInterest || "",
        dateOfMeeting: formatDateFromDB(lead?.dateOfMeeting) || "",
        leadType: lead?.leadType || "",
        status: lead?.status || "",
        followUpDate: formatDateFromDB(lead?.followUpDate) || "",
        createdBy: lead?.createdBy || user || "",
        event: lead?.event || eventId || "",
        crmUser: lead?.crmUser || id || "",
        remarks: lead?.remarks || "",
        sourceType: lead?.sourceType || "",
        businessCard: lead?.businessCard || "",
        conversionPotential: lead?.conversionPotential || "",
      };

      const previewFile =
        lead?.businessCard && typeof lead.businessCard === "object"
          ? [lead.businessCard]
          : [];

      setPreviews(previewFile);
      setFormData(updatedFormData);
      setChangesInFormData(lead);
    }
  }, [lead, isOpen]);

  const removeFile = (file) => {
    setPreviews([]);
    setFormData((prev) => ({
      ...prev,
      businessCard: "",
      deleteImage: [...(formData.deleteImage || []), file?.firebaseName],
    }));
  };
  const handleChange = (e, path = null) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    if (name === "phoneNumber" && /[^0-9]/.test(val)) {
      return;
    }

    if (path) {
      setFormData((prev) => ({
        ...prev,
        [path]: {
          ...prev[path],
          [name]: val,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: val }));
    }
  };

  const handleNestedChange = (e, outerKey, innerKey) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [outerKey]: {
        ...prev[outerKey],
        [innerKey]: {
          ...prev[outerKey][innerKey],
          [name]: val,
        },
      },
    }));
  };

  const handleFileUpload = (files) => {
    setResetUpload(false);
    const file = files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        businessCard: file,
      }));
    } else {
      setFormData((prev) => ({ ...prev, businessCard: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) {
      setErr("Name is required");
      return;
    }

    try {
      setIsLoading(true);
      console.log("THIS IS FORM DATA>>", formData);
      if (
        (formData.status === "onboarding" ||
          changesInFormData.name !== formData.name) &&
        formData.name &&
        formData._id &&
        id
      ) {
        let complianceFormData = {
          name: formData.name,
          lead: formData._id,
          crmUser: id,
          changeInNameObserved: changesInFormData.name !== formData.name,
        };
        console.log(
          complianceFormData,
          typeof complianceFormData.changeInNameObserved
        );

        const complianceCard = await createComplianceOrUpdateName(
          id,
          complianceFormData,
          token
        );
        if (complianceCard.success) {
          let payload = [complianceCard.data, ...(data.compliance || [])];
          dispatch(updateData({ compliance: payload }));
        } else {
          setErr("Something went wrong during update");
          return;
        }
      }
      const response = await updateLead(id, formData, token);
      if (response.success) {
        let payload = updateArray(data.lead, response.data, lead._id);

        dispatch(updateData({ lead: payload }));
        setFormData(initialFormData);
        setErr("");
        onClose();
      } else {
        console.error("API Error: ", response);
      }
    } catch (error) {
      console.error("Submit Error: ", error);
      setErr("Failed to add lead. Something went wrong");
    } finally {
      setIsLoading(false);
      setResetUpload(true);
    }
  };
  const handleClose = () => {
    onClose();
    setFormData(initialFormData);
    setIsLoading(false);
    setErr("");
    setResetUpload(true);
  };
  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const selectOptions = {
    conversionPotential: ["High", "Medium", "Low"],
    leadType: ["Cold", "Warm", "Hot"],
    sourceType: ["In-person", "Referral", "Website", "Social Media"],
    status: ["initiated", "converted", "dropped", "onboarding"],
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
        <form
          onSubmit={handleSubmit}
          className="w-full pr-10 children-placeholder-capitalize"
          autoComplete="off"
        >
          <h2 className="text-2xl font-bold mb-6 text-crypto_violet">
            Add Lead
          </h2>

          {/* Name */}
          <div className="mb-4">
            <label className="block font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900 focus:outline-none"
              required
              placeholder="Enter name of lead"
            />
          </div>

          {/* Contact Info */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block font-semibold mb-1">
                Services Interested In
              </label>
              <input
                type="text"
                name="servicesOfInterest"
                value={formData.servicesOfInterest}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                placeholder="Use Comma Separation"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                name="phoneNumber"
                value={formData.contact.phoneNumber}
                onChange={(e) => handleChange(e, "contact")}
                className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                placeholder="Enter phone"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">WhatsApp</label>
              <div className="flex items-center">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="sameAsPhone"
                    checked={formData.contact.whatsapp.sameAsPhone}
                    onChange={(e) =>
                      handleNestedChange(e, "contact", "whatsapp")
                    }
                  />
                  <span>Same as Phone</span>
                </label>
              </div>
              {!formData.contact.whatsapp.sameAsPhone && (
                <input
                  type="text"
                  name="number"
                  value={formData.contact.whatsapp.number}
                  onChange={(e) => handleNestedChange(e, "contact", "whatsapp")}
                  className="mt-2 w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                  placeholder="WhatsApp number"
                />
              )}
            </div>

            <div>
              <label className="block font-semibold mb-1">Telegram</label>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="sameAsPhone"
                    checked={formData.contact.telegram.sameAsPhone}
                    onChange={(e) =>
                      handleNestedChange(e, "contact", "telegram")
                    }
                  />
                  <span>Same as Phone</span>
                </label>
              </div>
              {!formData.contact.telegram.sameAsPhone && (
                <input
                  type="text"
                  name="number"
                  value={formData.contact.telegram.number}
                  onChange={(e) => handleNestedChange(e, "contact", "telegram")}
                  className="mt-2 w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                  placeholder="Telegram number"
                />
              )}
            </div>
            {["email", "linkedin"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  {field}
                </label>
                <input
                  placeholder={`Enter ${
                    field === "email" ? field : field + " Id"
                  }`}
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={formData.contact[field]}
                  onChange={(e) => handleChange(e, "contact")}
                  className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900 "
                />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <InputField
              label="Designation"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
            />
            <InputField
              label="Industry"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
            />
          </div>
          {/* Company Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {["name", "website", "postalAddress", "email"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  Company {field.replace(/([A-Z])/g, " $1")}
                </label>
                <input
                  type="text"
                  name={field}
                  value={formData.company[field]}
                  onChange={(e) => handleChange(e, "company")}
                  placeholder={`Enter ${field}`}
                  className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                />
              </div>
            ))}
          </div>

          {/* Event Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {["followUpDate", "dateOfMeeting"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  {field.replace(/([A-Z])/g, " $1")}
                </label>
                <input
                  type={"date"}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                />
              </div>
            ))}
            {["conversionPotential", "leadType", "sourceType", "status"].map(
              (field) => (
                <div key={field}>
                  <label className="block font-semibold mb-1 capitalize">
                    {field.replace(/([A-Z])/g, " $1")}
                  </label>
                  <select
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900 capitalize"
                  >
                    <option value="">Select</option>
                    {selectOptions[field].map((op, id) => (
                      <option className="" key={id} value={op}>
                        {op}
                      </option>
                    ))}
                  </select>
                </div>
              )
            )}
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900 min-h-[100px]"
              placeholder="Add a brief description of this meet. It can not be changed later."
            />
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-1">Remarks</label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900 min-h-[100px]"
              placeholder="Add any comments or background"
            />
          </div>
          {previews.length === 0 && (
            <FileUpload
              onFileChange={handleFileUpload}
              title="Upload Business Card"
              reset={resetUpload}
            />
          )}
          {formData.businessCard && (
            <div className="w-max relative">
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
                          className="bg-red-500 text-white cursor-pointer rounded-full w-4 h-4 flex items-center justify-center absolute -top-3 -right-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(file);
                          }}
                        >
                          x
                        </button>
                        {isImage ? (
                          <img
                            src={file.url}
                            alt={`Preview ${idx + 1}`}
                            className="w-16 h-16 rounded"
                          />
                        ) : isPDF ? (
                          <div className="flex items-center gap-2 text-rose-600">
                            <span className="text-sm truncate">
                              {file.name.slice(0, 21) + "...pdf"}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-700">
                            {file.name}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* Submit Section */}
          {err && <p className="text-red-500 my-4">{err}</p>}
          <div className="flex items-start md:items-center gap-4 mt-4 flex-col md:flex-row">
            <CB2
              disabled={isLoading}
              title={isLoading ? <Loader /> : "Update Lead"}
              isBordered={true}
              type="submit"
            />
            <CB2
              title="Cancel"
              isBordered={false}
              onClick={() => {
                return handleClose();
              }}
              type="button"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditLead;

const InputField = ({ label, name, value, onChange }) => (
  <div>
    <label className="block font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
      placeholder={`Enter ${name}`}
    />
  </div>
);
