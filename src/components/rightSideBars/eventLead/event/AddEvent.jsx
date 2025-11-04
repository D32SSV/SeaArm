import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAuthData } from "../../../../hooks/useAuthData";
import { updateData } from "../../../../redux/slice/authSlice";
import { createEvent } from "../../../../api/eventApi";
import CB2 from "../../../reusableComponents/CB2";
import Loader from "../../../reusableComponents/Loader";
import FileUpload from "../../../reusableComponents/FileUpload";

const AddEvent = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const user = useSelector((state) => state.auth.user.name);

  const initialFormData = {
    name: "",
    description: "",
    location: "",
    venue: "",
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
    crmUser: id,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resetUpload, setResetUpload] = useState(false);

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

    let tempDuration = { ...formData.duration, [innerKey]: val };

    if (tempDuration.from && tempDuration.to) {
      const startDate = new Date(tempDuration.from);
      const endDate = new Date(tempDuration.to);

      if (startDate > endDate)
        setErr("Start date of event cannot be after end date.");
      else setErr("");
    }

    setFormData((prev) => ({
      ...prev,
      [outerKey]: {
        ...prev[outerKey],
        [innerKey]: val,
      },
    }));
  };

  const handleFileUploadFromAddEvent = (files) => {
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
    let tempDuration = { ...formData.duration };

    if (tempDuration.from && tempDuration.to) {
      const startDate = new Date(tempDuration.from);
      const endDate = new Date(tempDuration.to);

      if (startDate > endDate) {
        setErr("Start date of event cannot be after end date.");
        return;
      } else setErr("");
    }

    try {
      setIsLoading(true);
      // console.log("THIS IS FORM DATA>>", formData); return;
      const response = await createEvent(id, formData, token);
      if (!response.success) {
        setErr(response);
      } else if (response.success) {
        let payload = [response.data, ...(data.event || [])];

        dispatch(updateData({ event: payload }));
        setFormData(initialFormData);
        setErr("");
        onClose();
      }
    } catch (error) {
      console.error("Submit Error: ", error);
      setErr("Failed to add event, ");
    } finally {
      setResetUpload(true);
      setIsLoading(false);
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
    status: ["Will Join", "May Be", "Will Not Go"],
    wasItWorthIt: ["Yes", "No", "May be a little"],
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
            Add Event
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
              placeholder="Enter name of the Event"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block font-semibold mb-1">Venue</label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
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
                className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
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
                  className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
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
                  value={formData.duration[field]}
                  onChange={(e) => handleNestedChange(e, "duration", field)}
                  className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
                />
              </div>
            ))}
            {/* DropDowns */}
            {["status"].map((field) => (
              <div key={field}>
                <label className="block font-semibold mb-1 capitalize">
                  {field.replace(/([A-Z])/g, " $1")}
                </label>
                <select
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900"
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
          <div className="mb-4">
            <label className="block font-semibold mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-rose-300 dark:bg-fuchsia-900 min-h-[100px]"
              placeholder="Add a brief description of this meet."
            />
          </div>
          <FileUpload
            onFileChange={handleFileUploadFromAddEvent}
            accept="image/*"
            title="A photo to remember"
            reset={resetUpload}
          />

          {/* Submit Section */}
          {err && <p className="text-red-500 my-4">{err}</p>}
          <div className="flex items-start md:items-center gap-4 mt-4 flex-col md:flex-row">
            <CB2
              disabled={isLoading}
              title={isLoading ? <Loader /> : "Add Event"}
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

export default AddEvent;
