import { useState } from "react";
import Delete from "../Delete";
import { useAuthData } from "../../../hooks/useAuthData";

const NoteCard = ({ handleClick, note }) => {
  const { data } = useAuthData();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const handleDelete = () => {
    console.log("DELTE FROM TASK CARD", note);
  };
  return (
    <div
      onClick={handleClick}
      className="group relative px-3 pt-3 pb-2 w-[17rem] h-max rounded-md border-l-[0.4rem] border-l-pink-400 dark:border-l-lavendar shadow-lg hover:shadow-xl dark:shadow-crypto_violet shadow-pink-300 flex flex-col flex-nowrap gap-2 cursor-pointer"
    >
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-col flex-nowrap gap-1">
          <p className="w-[4rem] font-normal text-[0.8rem]/3">Title</p>
          <p className="text-[1rem]/5 font-light">
            {note?.title?.length > 25
              ? note?.title?.slice(0, 25) + "..."
              : note?.title || "N/A"}
          </p>
        </div>
      </div>
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex items-end flex-nowrap gap-1">
          <p className="whitespace-nowrap font-normal text-[0.8rem]/3">
            By
          </p>
          <p className="text-[0.8rem]/3 font-light">
            {note?.createdBy || "N/A"}
          </p>
        </div>
        <div className="flex flex-nowrap gap-1">
          <button
            className="w-max h-max rounded-lg whitespace-nowrap flex items-center cursor-pointer justify-center gap-1 px-2 py-1 dark:bg-lavendar/60 dark:hover:bg-lavendar hover:bg-pink-300"
            onClick={(e) => {
              e.stopPropagation();
              setIsDeleteOpen(true);
            }}
          >
            <img src="/icons/trash.png" alt="delete" className="w-4 h-4" />
          </button>
        </div>
      </div>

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

export default NoteCard;
