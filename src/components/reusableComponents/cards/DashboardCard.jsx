import React from "react";

const DashboardCard = ({ heading, count, rate = null, amount = null }) => {
  return (
    <div
      className={`relative px-3 pt-3 pb-2 w-[17rem] h-max rounded-md border border-l-[0.4rem] ${
        heading === "Successful"
          ? "border-l-green-600 dark:border-l-green-500 text-green-600"
          : heading === "Total"
          ? "border-l-blue-600 dark:border-l-blue-500 text-blue-600"
          : heading === "Failed"
          ? "border-l-red-600 dark:border-l-red-500 text-red-600"
          : "border-l-yellow-600 dark:border-l-yellow-500 text-yellow-600"
      } shadow-lg hover:shadow-xl shadow-green-600 flex flex-col flex-nowrap gap-2`}
    >
      <div className="flex flex-nowrap items-center justify-between gap-4 ">
        <div className="flex flex-row flex-nowrap gap-1">
          <p className="w-max font-normal text-xl">{heading}</p>
        </div>
        {rate && (
          <div className="flex items-end flex-nowrap gap-1">
            
            <p className="text-[1rem]/3 font-normal">{rate}%</p>
          </div>
        )}
      </div>
      <div className="flex flex-nowrap justify-between gap-4">
        {amount && (
          <div className="flex items-end flex-nowrap gap-1">
            <p className="whitespace-nowrap font-normal text-[0.8rem]/3">
              Amount Worth:
            </p>
            <p className="text-[1.2rem]/3 font-normal">{amount}</p>
          </div>
        )}
        {count && (
          <div className="flex items-end flex-nowrap gap-1">
            <p className="whitespace-nowrap font-normal text-[0.8rem]/3">
              Total :
            </p>
            <p className="text-[1.2rem]/3 font-normal">{count}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
