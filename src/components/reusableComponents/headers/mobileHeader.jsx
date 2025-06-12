import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MobileHeader = ({ handleSideBar }) => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUserData = localStorage.getItem("userData");

    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    }
  }, []);
  const username =
    userData?.username || localStorage.getItem("username") || "no user found";

  return (
    <div className="w-full text-white font-jose min-[986px]:hidden">
      <div className="w-full flex items-center justify-between">
        <img
          onClick={() => navigate("/")}
          src="/logo.png"
          alt="logo"
          className="w-16 m-2"
        />
      </div>
      <div className="bg-sd_violet flex items-center justify-between px-2 dark:text-white text-black">
        <div className="flex justify-around ">
          <span className=" flex items-center justify-start flex-nowrap py-2">
            <button onClick={handleSideBar}><img src="/icons/hamburger.png" className="w-6"/></button>
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb"
              alt="profile-photo"
              className="w-[50px] h-[50px] rounded-full mx-1"
            />
            <p className="text-md capitalize">{"username"}</p>
          </span>
        </div>

        <p>Creator Account</p>
      </div>
    </div>
  );
};

export default MobileHeader;
