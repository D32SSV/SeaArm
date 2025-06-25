import { useState } from "react";
import SideBar from "../../SideBar";
import Header from "../../headers/header";

const EnhancedComponentWithHeader = (Wrapped) => {
  return function WithEnhancement(props) {
    const [close, setClose] = useState(false);
    const handleSideBar = () => {
      setClose((prev) => !prev);
    };
    return (
      <div className="flex">
        <SideBar isOpen={close} handleSideBar={handleSideBar} />
        <div className="w-[calc(100vw-238.5px)] max-[986px]:w-[100vw]">
          <Header handleSideBar={handleSideBar} />
          <Wrapped {...props} />
        </div>
      </div>
    );
  };
};

export default EnhancedComponentWithHeader;
