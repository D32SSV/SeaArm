import React from "react";
import SemiCircleProgress from "../reusableComponents/SemiCircularProgressBar";

const Dashboard = () => {
  const totalMaxValue = 50000;
  return (
    <div className="outer">
      <div className="flex flex-col items-center justify-center relative w-[170px] h-[90px] mx-auto">
        <div className="text-center overflow-hidden relative">
          <SemiCircleProgress value={50000} max={totalMaxValue * 1000} />
        </div>

        <div className="absolute bottom-[10px] mt-6 text-[12px] font-bold text-center">
          {"1"} - {"31"}
          <br />
          {"July"}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
