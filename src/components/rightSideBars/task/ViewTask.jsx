import { useEffect, useState } from "react";
import Delete from "../../reusableComponents/Delete";
import { useNavigate } from "react-router-dom";
import { dateConverter } from "../../../utils/dateConverter";
import { useAuthData } from "../../../hooks/useAuthData";

const ViewTask = ({ isOpen, onClose, task, handleEdit, viewAll = false }) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const navigate = useNavigate();
  const { data } = useAuthData();
  const selectedTask = task;
  const teams = data.task.team||[];
  const teamMapping = teams.reduce((accumulator, item) => {
    accumulator[item._id] = item.name;
    return accumulator;
  }, {});
  console.log("THIS IS THE SELECTED Task", task);

  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    handleDelete(task?._id);
    setDeleteModalOpen(false);
    onClose();
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  const handleRedirectToSource = (task) => {
    let { _id } = task;
    navigate(`/task`, {
      state: { isOpen: true, id: _id },
    });
  };
  return (
    <>
      <div
        className={`fixed inset-0 dark:bg-crypto_violet/30 bg-pink-500/30 flex justify-end transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleOutSideClick}
      >
        <div
          className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto capitalize ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-1 pt-5 pb-3 cursor-pointer hover:bg-red-500 dark:bg-pink-300"
            onClick={() => {
              if (!viewAll) {
                handleEdit(task);
                onClose();
              } else {
                handleRedirectToSource(task);
              }
            }}
          >
            <img
              src="/icons/edit.png"
              alt="edit"
              className="w-7 mb-2 p-1 rounded-lg"
            />
          </button>

          {selectedTask && (
            <>
              <div className="flex flex-col items-start justify-center gap-2">
                <p className="font-normal text-[20px]/5 text-text_violet">
                  Task
                </p>
                <p className="font-light text-[20px]/5 pt-2">
                  {selectedTask?.task || "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 w-full resp">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                  Assigned To
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                  {selectedTask?.assignedTo
                    ? teamMapping[selectedTask?.assignedTo]
                    : "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 w-full resp">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                  ETA
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                  {dateConverter(selectedTask?.eta) || "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 w-full resp">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                  Notes
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                  {selectedTask?.notes || "N/A"}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 w-full resp">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap w-[10vw]">
                  Status
                </p>
                <p className="font-light text-[20px]/5 mb-[0.4rem] w-full">
                  {selectedTask?.status || "N/A"}
                </p>
              </div>
              <button
                className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-2 pt-6 pb-4 hover:bg-sd_violet hidden"
                onClick={() => {
                  if (!viewAll) handleDeleteClick();
                  else {
                    handleRedirectToSource(task);
                  }
                }}
                disabled
              >
                <img src="/icons/trash.png" alt="delete" className="mb-2 w-6" />
              </button>
            </>
          )}
        </div>
      </div>
      {deleteModalOpen && (
        <Delete onConfirm={confirmDelete} onCancel={cancelDelete} />
      )}
    </>
  );
};

export default ViewTask;
