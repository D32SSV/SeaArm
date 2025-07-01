import React, { useState } from "react";
import SearchById from "./txnComponents/SearchById";

const TxnTracking = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  return (
    <div className="relative w-full max-w-[100vw] container">
      <button
        onClick={toggleDropdown}
        className="w-full flex justify-between items-center px-4 py-0 rounded shadow shadow-pink-500 dark:shadow-crypto_violet transition my-5 inverseTheme"
      >
        Search By Id
        <span
          className={`text-4xl transform transition ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out transform 
    ${
      isOpen
        ? "opacity-100 scale-100 pointer-events-auto"
        : "opacity-0 scale-95 pointer-events-none"
    } shadow
    shadow-pink-500 dark:shadow-crypto_violet rounded p-4 `}
      >
        <SearchById />
      </div>
    </div>
  );
};

export default TxnTracking;
