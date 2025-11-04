import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import CB2 from "../../reusableComponents/CB2";
import { useAuthData } from "../../../hooks/useAuthData";
import { updateData } from "../../../redux/slice/authSlice";
import Loader from "../../reusableComponents/Loader";
import { updateArray } from "../../../utils/updateArray";
import { editNote } from "../../../api/noteApi";
import { dateConverter } from "../../../utils/dateConverter";

const EditNote = ({ isOpen, onClose, note }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const user = useSelector((state) => state.auth.user.name);
  const initialFormData = {
    title: "",
    createdBy: "",
    note: "",
    createdAt: "",
    updatedBy: "",
  };
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const arr = [
    { item: "Title", type: "text", name: "title" },
    { item: "Created By", type: "text", name: "createdBy" },
    { item: "Updated By", type: "text", name: "updatedBy" },
    { item: "Note", type: "text", name: "note" },
  ];

  useEffect(() => {
    if (note) {
      const updatedFormData = {
        note: note.note || "",
        title: note.title || "",
        createdBy: note.createdBy || "",
        createdAt: note.createdAt || "",
        updatedBy: user || "",
      };
      setFormData(updatedFormData);
    }
  }, [note, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormChanged()) {
      return;
    }
    if (!formData.note || !formData.title) {
      setErr("Note & Title are required");
      return;
    }
    setErr("");
    try {
      const updatedData = { ...formData, _id: note._id };
      setIsLoading(true);
      // console.log("THIS IS THE UPDATED DATA", updatedData);
      const response = await editNote(id, updatedData, token);

      if (response.success) {
        let payload = updateArray(data.note, response.data, note._id);
        dispatch(
          updateData({
            note: payload,
          })
        );
        setFormData(initialFormData);
        onClose();
        setErr("");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error updating note:", error);
      setErr(
        "Failed to update note. Please try again.",
        error.response?.data || error.message
      );
      setIsLoading(false);
    }
  };
  const isFormChanged = () => {
    return JSON.stringify(formData) !== JSON.stringify(initialFormData);
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget && !isFormChanged()) {
      onClose();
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
        className={`bg-rose-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-rose-400 pl-6 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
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
              className="font-light dark:bg-fuchsia-900 bg-rose-300 max-w-[65vw] w-[14rem] focus:outline-none text-[28px]/7  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-rose-400 "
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
                className="font-light dark:bg-fuchsia-900 bg-rose-300 focus:outline-none text-[28px]/7 mb-2 rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-rose-400 min-h-[20vh] max-w-[65vw]"
                placeholder="Enter note, links, related information"
              />
            </div>
            <div className="flex items-start justify-between gap-2 flex-col w-full resp">
              <p className="font-normal text-[18px]/4 pb-[0.4rem] whitespace-nowrap w-[10vw]">
                Created By
              </p>
              <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                {formData?.createdBy ? formData?.createdBy : "N/A"}, On
                {formData?.createdAt
                  ? " " + dateConverter(formData?.createdAt)
                  : "N/A"}
              </p>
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

export default EditNote;
