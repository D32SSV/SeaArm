import { useState } from "react";
import Delete from "../Delete";

const ComplianceCard = ({ handleClick, compliance }) => {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <div
      onClick={handleClick}
      className={`group relative font-jose px-3 pt-3 pb-2 w-[17rem] h-max rounded-md border-l-[0.4rem] shadow-lg hover:shadow-xl ${
        compliance?.status === "completed"
          ? "shadow-green-500 border-l-green-500"
          : compliance?.status === "reviewing"
          ? "shadow-yellow-500 border-l-yellow-500"
          : compliance?.status === "onhold"
          ? "shadow-red-500 border-l-red-500"
          : "dark:shadow-crypto_violet shadow-rose-300 border-l-rose-400 dark:border-l-lavendar"
      } flex flex-col flex-nowrap gap-5 cursor-pointer capitalize`}
    >
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-col flex-nowrap gap-1">
          <p className="w-[4rem] font-normal text-text_violet text-[0.8rem]/3">
            Lead
          </p>
          <p className="text-[1rem]/5 font-light">
            {compliance?.name?.length > 25
              ? compliance?.name?.slice(0, 25) + "..."
              : compliance?.name || "N/A"}
          </p>
        </div>
      </div>
      <div className="flex flex-nowrap justify-between gap-4">
        <div className="flex flex-nowrap gap-1">
          <p className="whitespace-nowrap font-normal text-text_violet text-[0.8rem]/3">
            Status
          </p>
          <p className="text-[0.8rem]/3 font-light">
            {compliance?.status || "N/A"}
          </p>
        </div>
        {/* <div className="flex flex-nowrap gap-1">
          <p className="font-normal text-text_violet text-[0.8rem]/3">
            Potential
          </p>
          <p className="text-[0.8rem]/3 font-light capitalize">
            {compliance?.conversionPotential
              ? compliance.conversionPotential.slice(0, 22)
              : "N/A"}
          </p>
        </div> */}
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

      {/* {isDeleteOpen && (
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
      )} */}
    </div>
  );
};

export default ComplianceCard;
