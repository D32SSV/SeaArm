import { useEffect, useState } from "react";
import Delete from "../../reusableComponents/Delete";
import { useNavigate } from "react-router-dom";

const ViewTeam = ({
  isOpen,
  onClose,
  team,
  handleEdit,
  handleDelete,
  teamId,
  viewAll = false,
}) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const navigate = useNavigate();
  const selectedTeam = team;

  console.log("THIS IS THE SELECTED TEAM", team);

  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    handleDelete(teamId);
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
  const handleRedirectToSource = (team) => {
    let { _id } = team;
    navigate(`/team-members`, {
      state: { isOpen: true, id: _id },
    });
  };
  return (
    <>
      <div
        className={`fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-end transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleOutSideClick}
      >
        <div
          className={`bg-white fixed top-0 right-0 font-jose w-[50vw] max-md:w-[90vw] h-screen border-l-[10px] border-l_blue pl-6 py-8 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-2 pt-5 pb-4 hover:bg-sd_violet"
            onClick={() => {
              onClose();
              if (!viewAll) handleEdit(team);
              else {
                handleRedirectToSource(team);
              }
            }}
          >
            <img src="/icons/edit.svg" alt="edit" className="mb-2" />
            Edit
          </button>

          {selectedTeam && (
            <>
              <div className="flex flex-col items-start justify-center gap-2">
                <p className="font-normal text-[28px]/7 text-text_violet">
                  Name
                </p>
                <p className="font-light text-[28px]/7 pt-2">
                  {selectedTeam?.name || "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-0 w-full">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap max-md:w-[80vw] md:w-[25vw] lg:w-[12vw]">
                  Role
                </p>
                <p className="font-light text-[28px]/7 mb-[0.4rem] w-full">
                  {selectedTeam?.role === "Other"
                    ? selectedTeam.custom_role
                    : selectedTeam?.role
                      ? selectedTeam?.role
                      : "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-0 w-full">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap max-md:w-[80vw] md:w-[25vw] lg:w-[12vw]">
                  Phone No.
                </p>
                <p className="font-light text-[28px]/7 mb-[0.4rem] w-full">
                  {selectedTeam?.phoneNo || "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-0 w-full">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap max-md:w-[80vw] md:w-[25vw] lg:w-[12vw]">
                  Email
                </p>
                <p className="font-light text-[28px]/7 mb-[0.4rem] w-full">
                  {selectedTeam?.email || "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between gap-0 w-full">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap max-md:w-[80vw] md:w-[25vw] lg:w-[12vw]">
                  Member ID
                </p>
                <p className="font-light text-[28px]/7 mb-[0.4rem] w-full">
                  {selectedTeam?.memberId || "N/A"}
                </p>
              </div>
              <div className="flex items-center justify-between gap-0 w-full">
                <p className="font-normal text-[18px]/4 pb-[0.4rem] text-text_violet whitespace-nowrap max-md:w-[80vw] md:w-[25vw] lg:w-[12vw]">
                  Permissions
                </p>
                <p className="font-light text-[28px]/7 mb-[0.4rem] w-full whitespace-nowrap">
                  {selectedTeam?.permissions &&
                  selectedTeam.permissions.length > 0
                    ? selectedTeam.permissions.join(", ")
                    : "N/A"}
                </p>
              </div>

              <div className="flex items-center flex-nowrap gap-1 py-2 hover:bg-light_violet rounded px-2">
                <img src="icons/notify.svg" alt="notify" />
                <p className="text-lg font-medium">Notify</p>
              </div>

              <button
                className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-2 pt-6 pb-4 hover:bg-sd_violet"
                onClick={() => {
                  if (!viewAll) handleDeleteClick();
                  else {
                    handleRedirectToSource(team);
                  }
                }}
              >
                <img src="/icons/trash.svg" alt="delete" className="mb-2" />
                Delete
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

export default ViewTeam;
