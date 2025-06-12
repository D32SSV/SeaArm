import { useState } from "react";
import SideBar from "../../reusableComponents/SideBar";
import MobileHeader from "../../headers/mobileHeader";

const EnhancedComponent = (Wrapped) => {
  return function withEnhancement(props) {
    const [close, setClose] = useState(false);
    const handleSideBar = () => {
      setClose((prev) => !prev);
    };

    return (
      <div className="flex">
        <SideBar isOpen={close} handleSideBar={handleSideBar} />
        <div className="w-[calc(100vw-238.5px)] max-[986px]:w-[100vw]">
          <MobileHeader handleSideBar={handleSideBar} />
          <Wrapped {...props} />
        </div>
      </div>
    );
  };
};

export default EnhancedComponent;
