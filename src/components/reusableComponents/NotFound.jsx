import React from "react";
import { useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();
  const path = location.pathname.slice(1);
  console.log(path);

  return (
    <div className="text-center text-4xl flex items-center justify-center text-amber-300">
      NotFound
    </div>
  );
};

export default NotFound;
