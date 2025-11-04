import { useState } from "react";
import Delete from "../../reusableComponents/Delete";
import { useNavigate } from "react-router-dom";
import { useAuthData } from "../../../hooks/useAuthData";
import { deleteNote } from "../../../api/noteApi";
import { useDispatch } from "react-redux";
import { updateData } from "../../../redux/slice/authSlice";
import { dateConverter } from "../../../utils/dateConverter";
const ViewNote = ({ isOpen, onClose, note, handleEdit, viewAll = false }) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const navigate = useNavigate();
  const { id, data, token } = useAuthData();
  const selectedNote = note;

  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };
  const deleteObject = { _id: note?._id, crmUser: id };

  const confirmDelete = async () => {
    setIsLoading(true);
    const response = await deleteNote(note.crmUser || id, deleteObject, token);
    if (response.success) {
      let updatedNote = data.note.filter((t) => t._id !== note._id);
      let payload = updatedNote;
      dispatch(
        updateData({
          note: payload,
        })
      );
      if (err) {
        setErr("");
      }
      setDeleteModalOpen(false);
      setIsLoading(!true);
      onClose();
    } else if (!response.success) {
      setErr(response.message + " Try Later");
      setTimeout(() => {
        setIsLoading(!true);
        setDeleteModalOpen(false);
        onClose();
        setErr("");
      }, 2000);
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  const handleRedirectToSource = (note) => {
    let { _id } = note;
    navigate(`/note`, {
      state: { isOpen: true, id: _id },
    });
  };
  // console.log(">>>><<<<<", note);

  return (
    <>
      <div
        className={`fixed inset-0 dark:bg-crypto_violet/30 bg-rose-500/30 flex justify-end transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleOutSideClick}
      >
        <div
          className={`bg-rose-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-rose-400 pl-6 py-8 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto capitalize ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-1 pt-5 pb-3 cursor-pointer hover:bg-red-500 dark:bg-rose-300"
            onClick={() => {
              if (!viewAll) {
                handleEdit(note);
                onClose();
              } else {
                handleRedirectToSource(note);
              }
            }}
          >
            <img
              src="/icons/edit.png"
              alt="edit"
              className="w-7 mb-2 p-1 rounded-lg"
            />
          </button>

          {selectedNote && (
            <>
              <div className="flex flex-col items-start justify-center gap-2">
                <p className="font-normal text-[20px]/5 text-text_violet">
                  Title
                </p>
                <p className="font-light text-[20px]/5 pt-2">
                  {selectedNote?.title || "N/A"}
                </p>
              </div>
              <div className="flex items-start justify-between gap-2 w-full resp">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                  Note
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full max-w-[65vw] lg:mr-8 max-h-[20vh] rounded-md overflow-y-auto">
                  {selectedNote?.note ? selectedNote?.note : "N/A"}
                </p>
              </div>
              {selectedNote?.updatedBy && (
                <div className="flex items-center justify-between gap-2 w-full resp">
                  <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                    Updated By
                  </p>
                  <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                    {selectedNote?.updatedBy ? selectedNote?.updatedBy : "N/A"},
                    On
                    {selectedNote?.updatedAt
                      ? " " + dateConverter(selectedNote?.updatedAt)
                      : "N/A"}
                  </p>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 w-full resp">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                  Created By
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                  {selectedNote?.createdBy ? selectedNote?.createdBy : "N/A"},
                  On
                  {selectedNote?.createdAt
                    ? " " + dateConverter(selectedNote?.createdAt)
                    : "N/A"}
                </p>
              </div>
              <button
                className={`h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-2 pt-6 pb-4 hover:bg-red-500 dark:bg-rose-300`}
                onClick={() => {
                  if (!viewAll) handleDeleteClick();
                  else {
                    handleRedirectToSource(note);
                  }
                }}
              >
                <img src="/icons/trash.png" alt="delete" className="mb-2 w-6" />
              </button>
            </>
          )}
        </div>
      </div>
      {deleteModalOpen && (
        <Delete onConfirm={confirmDelete} onCancel={cancelDelete} err={err} />
      )}
    </>
  );
};

export default ViewNote;
