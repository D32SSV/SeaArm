import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAuthData } from "../../../../hooks/useAuthData";
import { updateData } from "../../../../redux/slice/authSlice";
import { createLead } from "../../../../api/eventLeadApi";
import CB2 from "../../../reusableComponents/CB2";
import Loader from "../../../reusableComponents/Loader";
import FileUpload from "../../../reusableComponents/FileUpload";

const EditEvent = ({ isOpen, onClose, event }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const user = useSelector((state) => state.auth.user.name);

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
    estimatedCTC: "",
    remarks: "",
    aPhotoToRemember: "",
    createdBy: user,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    if (event) {
      const updatedFormData = {
        name: event.name || "",
        description: event.description || "",
        location: event.location || "",
        venueName: event.venueName || "",
        duration: {
          from: event.duration?.from || "",
          to: event.duration?.to || "",
        },
        organizers: event.organizers || "",
        attendees: event.attendees || "",
        status: event.status || "",
        pros: event.pros || "",
        cons: event.cons || "",
        wasItWorthIt: event.wasItWorthIt || "",
        estimatedCtc: event.estimatedCtc || "",
        remarks: event.remarks || "",
        aPhotoToRemember:
          event.aPhotoToRemember ||
          "https://images.pexels.com/photos/247851/pexels-photo-247851.jpeg",
        createdBy: event.createdBy || "",
      };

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

  const handleFileUpload = (files) => {
    const file = files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        aPhotoToRemember: URL.createObjectURL(file),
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
      //   const response = await createLead(id, formData, token);
      console.log("THIS IS FORM DATA>>", formData);
      return;
      if (response.success) {
        const updatedLeads = [...(data.leads || []), response.data];
        dispatch(updateData({ leads: updatedLeads }));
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
            <label className="block font-semibold mb-1">Pros</label>
            <input
              type="text"
              name="pros"
              value={formData.pros}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
              placeholder="Add pros"
            />
          </div>
          <div className="mt-4">
            <label className="block font-semibold mb-1">Cons</label>
            <input
              type="text"
              name="cons"
              value={formData.cons}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-pink-300 dark:bg-violet-900"
              placeholder="Add cons"
            />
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
            <FileUpload
              onFileChange={handleFileUpload}
              accept="image/*"
              title={`${
                formData.aPhotoToRemember
                  ? "Update Photo"
                  : "Upload a photo to remember"
              }`}
            />
            {formData.aPhotoToRemember && (
              <div className="w-max relative">
                <img
                  src={formData.aPhotoToRemember}
                  alt="Uploaded Photo"
                  className="max-w-24 rounded"
                />
                <button
                  title="Remove Photo"
                  className="bg-red-500 text-white cursor-pointer rounded-full w-4 h-4 flex items-center justify-center absolute -top-3 -right-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile();
                  }}
                >
                  x
                </button>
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
