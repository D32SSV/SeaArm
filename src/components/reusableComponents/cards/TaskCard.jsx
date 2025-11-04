import { useState } from "react";
import Delete from "../Delete";
import { useAuthData } from "../../../hooks/useAuthData";
import { dateConverter } from "../../../utils/dateConverter";

const TaskCard = ({ handleClick, task }) => {
  const { data } = useAuthData();
  const teams = data.task.team;
  const teamMapping = teams.reduce((accumulator, item) => {
    accumulator[item._id] = item.name;
    return accumulator;
  }, {});
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const presentDate = new Date();
  const taskDate = task?.eta ? new Date(task?.eta) : null;
  return (
    <div
      onClick={handleClick}
      className={`group relative font-jose px-3 pt-3 pb-2 w-[17rem] h-max rounded-md border-l-[0.4rem] border-l-rose-400 dark:border-l-lavendar shadow-lg hover:shadow-xl ${
        taskDate >= presentDate
          ? "dark:shadow-crypto_violet shadow-rose-300"
          : "shadow-red-500"
      }  flex flex-col flex-nowrap gap-5 cursor-pointer`}
    >
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-col flex-nowrap gap-1">
          <p className="w-[4rem] font-normal text-text_violet text-[0.8rem]/3">
            Task
          </p>
          <p className="text-[1rem]/5 font-light">
            {task?.task?.length > 25
              ? task?.task?.slice(0, 25) + "..."
              : task?.task || "N/A"}
          </p>
        </div>
      </div>
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-nowrap gap-1">
          <p className="whitespace-nowrap font-normal text-text_violet text-[0.8rem]/3">
            Assigned To
          </p>
          <p className="text-[0.8rem]/3 font-light">
            {teamMapping[task?.assignedTo] || "N/A"}
          </p>
        </div>
        <div className="flex flex-nowrap gap-1">
          <p className="font-normal text-text_violet text-[0.8rem]/3">ETA</p>
          <p className="text-[0.8rem]/3 font-light capitalize">
            {task?.eta ? dateConverter(task.eta) : "N/A"}
          </p>
        </div>
      </div>
      {/* <div className="opacity-0 absolute top-0 w-full transform translate-x-0 group-hover:opacity-100 group-hover:translate-x-[18.6rem] transition-all duration-300 ease-in-out pt-1">
        <div className="flex items-start justify-start gap-4 flex-col pt-6 font-normal text-xs">
          <button
            className="w-[62.6px] h-[25.44px] rounded-lg whitespace-nowrap flex items-center justify-center gap-1 shadow-custom_shadow px-2 py-1 hover:bg-sd_violet"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit();
            }}
          >
            <img src="/icons/edit.png" alt="edit" className="w-3 h-3" />
          </button>

          <button
            className="w-[62.6px] h-[25.44px] rounded-lg whitespace-nowrap flex items-center justify-center gap-1 shadow-custom_shadow px-2 py-1 hover:bg-sd_violet"
            onClick={(e) => {
              e.stopPropagation();
              setIsDeleteOpen(true);
            }}
          >
            <img src="/icons/trash.png" alt="delete" className="w-4 h-4" />
          </button>
        </div>
      </div> */}

      {isDeleteOpen && (
        <Delete
          onConfirm={(e) => {
            e.stopPropagation();
            handleDelete();
            setIsDeleteOpen(false);
          }}
          onCancel={(e) => {
            e.stopPropagation();
            setIsDeleteOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default TaskCard;
