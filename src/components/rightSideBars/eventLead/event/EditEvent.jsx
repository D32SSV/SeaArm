import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAuthData } from "../../../../hooks/useAuthData";
import { updateData } from "../../../../redux/slice/authSlice";
import { updateEvent } from "../../../../api/eventApi";
import CB2 from "../../../reusableComponents/CB2";
import Loader from "../../../reusableComponents/Loader";
import FileUpload from "../../../reusableComponents/FileUpload";
import { updateArray } from "../../../../utils/updateArray";
import { formatDateFromDB } from "../../../../utils/dateConverter";

const EditEvent = ({ isOpen, onClose, event }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const user = useSelector((state) => state.auth.user.name);
  // console.log("DATAA??", data);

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
    createdBy: user,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [resetUpload, setResetUpload] = useState(false);

  useEffect(() => {
    if (event) {
      const updatedFormData = {
        _id: event?._id,
        name: event?.name || "",
        description: event?.description || "",
        location: event?.location || "",
        venueName: event?.venueName || "",
        duration: {
          from: formatDateFromDB(event?.duration?.from) || "",
          to: formatDateFromDB(event?.duration?.to) || "",
        },
        organizers: event?.organizers || "",
        attendees: event?.attendees || "",
        status: event?.status || "",
        pros: event?.pros || "",
        cons: event?.cons || "",
        wasItWorthIt: event?.wasItWorthIt || "",
        estimatedCtc: event?.estimatedCtc || "",
        remarks: event?.remarks || "",
        aPhotoToRemember: event.aPhotoToRemember || "",
        createdBy: event?.createdBy || user || "",
        deleteImage: [],
      };
      const previewFile =
        event.aPhotoToRemember && typeof event.aPhotoToRemember === "object"
          ? [event.aPhotoToRemember]
          : [];
      setPreviews(previewFile);
      setFormData(updatedFormData);
    }
  }, [event, isOpen]);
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

  const removeFile = (file) => {
    setPreviews([]);
    setFormData((prev) => ({
      ...prev,
      aPhotoToRemember: "",
      deleteImage: [...(formData.deleteImage || []), file?.firebaseName],
    }));
  };

  const handleFileUploadFromEdit = (files) => {
    setResetUpload(false);
    const file = files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        aPhotoToRemember: file,
      }));
    } else {
      setFormData((prev) => ({ ...prev, aPhotoToRemember: "" }));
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
      // return;
      const response = await updateEvent(id, formData, token);
      if (response.success) {
        let payload = updateArray(data.event, response.data, event._id);
        dispatch(updateData({ event: payload }));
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
      setResetUpload(!false);
      setIsLoading(false);
    }
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
      setFormData(initialFormData);
      setIsLoading(false);
    }
  };

  const selectOptions = {
    status: ["Will Join", "May Be", "Will Not Go"],
    wasItWorthIt: ["Yes", "No", "May be a little"],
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
        <form
          onSubmit={handleSubmit}
          className="w-full pr-10 children-placeholder-capitalize"
          autoComplete="off"
        >
          <h2 className="text-2xl font-bold mb-6 text-crypto_violet">
            Update Event
          </h2>

          {/* Name */}
          <div className="mb-4">
            <label className="block font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900 focus:outline-none"
              required
              placeholder="Enter name of the Event"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block font-semibold mb-1">Venue Name</label>
              <input
                type="text"
                name="venueName"
                value={formData.venueName}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
                placeholder="Brief description about the event"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
                placeholder="Add postal Address or location"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {["organizers", "attendees"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  {field.replace(/([A-Z])/g, " $1")}
                </label>
                <input
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={(e) => handleChange(e)}
                  placeholder={`Enter ${field}`}
                  className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
                />
              </div>
            ))}
          </div>

          {/* Dates Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {["from", "to"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  {field.replace(/([A-Z])/g, " $1")}
                </label>
                <input
                  type={"date"}
                  name={field}
                  value={formData[field]}
                  onChange={(e) => handleNestedChange(e, "duration", field)}
                  className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
                />
              </div>
            ))}
            {/* DropDowns */}
            {["status", "wasItWorthIt"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  {field.replace(/([A-Z])/g, " $1")}
                </label>
                <select
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
                >
                  <option value="">Select</option>
                  {selectOptions[field].map((op, id) => (
                    <option key={id} value={op}>
                      {op}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="block font-semibold mb-1">Estimated Cost</label>
            <input
              type="text"
              name="estimatedCtc"
              value={formData.estimatedCtc}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
              placeholder="Cost in currency"
            />
          </div>
          <div className="mt-4">
            <label className="block font-semibold mb-1">Pros</label>
            <textarea
              name="pros"
              value={formData.pros}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900 min-h-[100px]"
              placeholder="Add pros"
            />
          </div>
          <div className="mt-4">
            <label className="block font-semibold mb-1">Cons</label>
            <textarea
              name="cons"
              value={formData.cons}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900 min-h-[100px]"
              placeholder="Add shortcomings"
            />
          </div>

          <div className="my-4">
            <label className="block font-semibold mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900 min-h-[100px]"
              placeholder="Add a brief description of this meet."
            />
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-1">Remarks</label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900 min-h-[100px]"
              placeholder="Add any comments or background"
            />
          </div>
          <div className="flex flex-col items-start justify-start md:flex-row gap-4">
            {previews.length === 0 && (
              <FileUpload
                onFileChange={handleFileUploadFromEdit}
                accept="image/*"
                title={`${
                  formData.aPhotoToRemember
                    ? "Update Photo"
                    : "Upload a photo to remember"
                }`}
                reset={resetUpload}
              />
            )}
            {formData.aPhotoToRemember && (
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
                            <div className="flex items-center gap-2 text-pink-600">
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
          </div>
          {/* Submit Section */}
          {err && <p className="text-red-500 my-4">{err}</p>}
          <div className="flex items-start md:items-center gap-4 mt-4 flex-col md:flex-row">
            <CB2
              disabled={isLoading}
              title={isLoading ? <Loader /> : "Update Event"}
              isBordered={true}
              type="submit"
            />
            <CB2
              title="Cancel"
              isBordered={false}
              onClick={() => {
                onClose();
                setFormData(initialFormData);
                setIsLoading(false);
              }}
              type="button"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEvent;

const InputField = ({ label, name, value, onChange }) => (
  <div>
    <label className="block font-semibold mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
      placeholder={`Enter ${name}`}
    />
  </div>
);
