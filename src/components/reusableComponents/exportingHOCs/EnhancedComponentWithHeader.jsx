import { useState } from "react";
import SideBar from "../../SideBar";
import MobileHeader from "../../headers/mobileHeader";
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
          <MobileHeader handleSideBar={handleSideBar} />
          <Header />
          <Wrapped {...props} />
        </div>
      </div>
    );
  };
};

export default EnhancedComponentWithHeader;
