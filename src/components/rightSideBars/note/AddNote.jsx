import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateData } from "../../../redux/slice/authSlice";
import CB2 from "../../reusableComponents/CB2";
import Loader from "../../reusableComponents/Loader";
import { useAuthData } from "../../../hooks/useAuthData";
import { createNote } from "../../../api/noteApi";

const AddNote = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const user = useSelector((state) => state.auth.user.name);
  const initialFormData = {
    title: "",
    createdBy: user,
    note: "",
  };
  const arr = [
    { item: "Title", type: "text", name: "title" },
    { item: "Created By", type: "text", name: "createdBy" },
    { item: "Note", type: "text", name: "note" },
  ];
  const [formData, setFormData] = useState(initialFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.note || !formData.title) {
      setErr("Note & Title are required");
      return;
    }
    try {
      // console.log("DATA>>>", formData);
      setIsLoading(true);
      const response = await createNote(id, formData, token);
      console.log("Note CREATE RESPONSE>>>", response);
      if (response.success) {
        let updatedNotes = [...(data.note || []), response.data];
        let payload =  updatedNotes ;

        dispatch(
          updateData({
            note: payload,
          })
        );

        setFormData(initialFormData);
        setErr("");
        onClose();
        setIsLoading(false);
      } else {
        console.error("API did not return a valid note object");
      }
    } catch (error) {
      console.error(
        "Error creating note:",
        error.response?.data || error.message
      );
      setErr("Failed to add note. Please try again.");
      setIsLoading(false);
    }
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
      if (isLoading) setIsLoading(false);
      setFormData(initialFormData);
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
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <form onSubmit={handleSubmit} className="max-sm:h-full max-sm:mt-8">
          <div className="flex flex-col items-start justify-center gap-2 mb-4">
            <label className="font-normal text-[28px]/7 text-text_violet">
              Title
            </label>
            <input
              autoComplete="off"
              type="text"
              name="title"
              required
              value={formData["title"]}
              onChange={handleChange}
              className="font-light dark:bg-violet-900 bg-pink-300 w-[14rem] focus:outline-none text-[28px]/7  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400 max-w-[65vw]"
              placeholder="Enter Title"
            />
          </div>         
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Note
              </label>
              <textarea
                autoComplete="off"
                type="text"
                name="note"
                required
                value={formData["note"]}
                onChange={handleChange}
                className="font-light dark:bg-violet-900 bg-pink-300 focus:outline-none text-[28px]/7 rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400 min-h-[20vh] max-w-[65vw]"
                placeholder="Enter notes, links, related information"
              />
            </div>
            <div className="flex flex-col gap-2">
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Created By
              </label>
              <span>{user}</span>
            </div>
          </div>
          </div>

          {err && (
            <label className="text-red-500 text-left -mt-4 mb-4">{err}</label>
          )}
          <div className="flex items-center gap-4 resp flex-nowrap mt-2">
            <CB2
              disabled={isLoading}
              title={isLoading ? <Loader /> : "Add"}
              isBordered={true}
              type="submit"
            />
            <CB2
              title="Cancel"
              isBordered={false}
              onClick={() => {
                onClose();
                if (isLoading) {
                  setIsLoading(false);
                }
                setFormData(initialFormData);
              }}
              type="button"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNote;
