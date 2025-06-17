import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import lock from "/padlock.png";
import { logout } from "../../redux/slice/authSlice";
const mainWebsiteURL = import.meta.env.VITE_REACT_MAIN_WEBSITE;

const MenuItem = ({ item, selected, onSelect }) => {
  const location = useLocation();

  const formatHeadingToPath = (heading) =>
    heading.toLowerCase().trim().replace(/\s+/g, "-");

  const isPathMatchingChild = item.children?.some((child) => {
    const childPath = `/${formatHeadingToPath(child.heading)}`;
    return location.pathname.toLowerCase().startsWith(childPath);
  });

  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (item.children) {
      const match = item.children.some((child) => {
        const childPath = `/${formatHeadingToPath(child.heading)}`;
        return location.pathname.toLowerCase().startsWith(childPath);
      });

      setIsExpanded(match);
    }
  }, [location.pathname, item]);

  const handleClick = () => {
    if (item.isLocked) return;
    if (item.children) {
      setIsExpanded((prev) => !prev);
    } else {
      onSelect(item);
    }
  };

  return (
    <div className="w-full dark:text-pink-300 text-crypto_violet">
      <div
        onClick={handleClick}
        className={`w-full rounded-md transition-all ${
          selected === item.heading.toLowerCase().replace(/\s+/g, "-")
            ? "dark:bg-sl_violet bg-pink-300"
            : ""
        }`}
      >
        <span
          className={`flex items-center justify-start gap-4 flex-nowrap pb-2 pt-1 pl-7 pr-4 ${
            item.isLocked
              ? ""
              : "hover:cursor-pointer dark:hover:bg-sl_violet hover:bg-pink-300"
          } rounded-md w-full relative left-0`}
        >
          {item.source && (
            <img
              src={item.source}
              alt={item.heading}
              className="w-[1.5rem] h-[1.5rem]"
            />
          )}
          <p
            className={`text-xl pt-1 capitalize ${!item.source ? "ml-4" : ""}`}
          >
            {item.heading}
          </p>
          {item.isLocked && (
            <img src={lock} alt="Locked" className="w-4 h-4 ml-auto" />
          )}
          {item.children && !item.isLocked && (
            <span className="text-lg text-sd_violet w-full flex items-center justify-end">
              <img
                src="/icons/down arrow.png"
                className={`relative right-1 w-4 transition-transform duration-200 ${
                  isExpanded ? "rotate-180" : ""
                }`}
                alt="Toggle"
              />
            </span>
          )}
        </span>
        {isExpanded && item.children && !item.isLocked && (
          <div className="pl-6">
            {item.children.map((child) => (
              <MenuItem
                key={child.heading}
                item={child}
                selected={selected}
                onSelect={onSelect}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const SideBar = ({ isOpen, handleSideBar }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const role = user?.role;
  const permissionsArray = user?.permissions || [];
  const location = useLocation();
  const path = location.pathname.slice(1);
  const isPermitted = role === "admin" || permissionsArray.includes(path);

  const sidebarRef = useRef(null);
  //   const accountType= role || "member";
  const menuKey =
    location.pathname.split("/").filter(Boolean).pop()?.toLowerCase() ||
    "dashboard";

  const [selectedMenuItem, setSelectedMenuItem] = useState(menuKey);
  useEffect(() => {
    setSelectedMenuItem(menuKey);
  }, [menuKey]);

  // Save scroll position before navigating
  const handleSelectMenuItem = (item) => {
    // Save current scroll position to localStorage before navigation
    if (sidebarRef.current) {
      localStorage.setItem(
        "sidebarScrollPosition",
        sidebarRef.current.scrollTop
      );
    }

    setSelectedMenuItem(item.heading.toLowerCase());
    navigate(`/${item.heading.toLowerCase().replace(/\s+/g, "-")}`);
  };

  // Restore scroll position on mount and when location changes
  useEffect(() => {
    const savedScrollPosition = localStorage.getItem("sidebarScrollPosition");

    if (savedScrollPosition && sidebarRef.current) {
      // Use setTimeout to ensure the DOM has updated before setting scroll position
      setTimeout(() => {
        sidebarRef.current.scrollTop = parseInt(savedScrollPosition, 10);
      }, 0);
    }
  }, [location.pathname]); // Re-run when the route changes

  // Save scroll position periodically as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (sidebarRef.current) {
        localStorage.setItem(
          "sidebarScrollPosition",
          sidebarRef.current.scrollTop
        );
      }
    };

    const sidebarElement = sidebarRef.current;
    if (sidebarElement) {
      sidebarElement.addEventListener("scroll", handleScroll);

      return () => {
        sidebarElement.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  const [isTablet, setIsTablet] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth <= 986);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      handleSideBar();
    }
  };

  const logoutHandler = () => {
    // Save scroll position before logging out (optional)
    if (sidebarRef.current) {
      localStorage.setItem(
        "sidebarScrollPosition",
        sidebarRef.current.scrollTop
      );
    }

    dispatch(logout());
    persistor.purge();
    navigate("/");
  };

  //   useEffect(() => {
  //     if (!isAuthenticated) {
  //       navigate("/");
  //     }
  //   }, [isAuthenticated, navigate]);

  const menuItems = [
    { source: "/task.png", isLocked: !isPermitted, heading: "Dashboard" },
    { source: `/merchant.png`, isLocked: !isPermitted, heading: "Merchants" },
    { source: "/cpu.png", isLocked: !isPermitted, heading: "Processors" },
    { source: "/report.png", isLocked: !isPermitted, heading: "Txn tracking" },
    { source: "/price-tag.png", heading: "Pricing", isLocked: !isPermitted },
    {
      source: "/handshake.png",
      heading: "Settlements",
      isLocked: !isPermitted,
    },
    { source: "/compliant.png", isLocked: !isPermitted, heading: "Compliance" },
    { source: "/task.png", isLocked: !isPermitted, heading: "Task" },
    { source: "/notes.png", isLocked: !isPermitted, heading: "Note" },
    { source: "/meeting.png", isLocked: !isPermitted, heading: "Team" },
    { source: "/task.png", isLocked: !isPermitted, heading: "Event Leads" },
    { source: "/task.png", isLocked: !isPermitted, heading: "Invoice" },
    // {
    //   source: "/icons/team.svg",
    //   heading: "Team",
    //   children: [
    //     { heading: "Team Members" },
    //     { heading: "Approval List", isLocked: true },
    //     { heading: "Approval Flow", isLocked: true },
    //     { heading: "Hire Talent", isLocked: true },
    //   ],
    // },
  ];

  return (
    <>
      {isTablet ? (
        <div
          className={`fixed z-10 inset-0 bg-gray-500 bg-opacity-50 flex justify-start transition-all duration-300 ease-in-out ${
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={handleOutSideClick}
        >
          <nav
            ref={sidebarRef}
            className={`noScrollbar absolute z-10 whitespace-nowrap h-screen overflow-x-hidden overflow-y-auto bg-[#fefdff] border-r-[1.65px] border-r-sl_violet font-jose flex-grow-0 min-w-[240px] transform ${
              isOpen ? "translate-x-0" : "-translate-x-full"
            } transition-transform duration-300`}
          >
            <aside className={`flex flex-col h-[100vh]`}>
              <div>
                <div
                  onClick={() =>
                    userId
                      ? navigate("/")
                      : (window.location.href = mainWebsiteURL)
                  }
                  className="flex justify-center items-center whitespace-nowrap flex-nowrap cursor-pointer"
                >
                  <img
                    src="/logo.png"
                    alt="logo"
                    className="pl-10 py-3 h-[4rem]"
                    onClick={handleSideBar}
                  />
                  <p className="pt-3 pb-2 text-3xl text-sl_violet">
                    <span className="text-[#f15252]">Crypto</span>Pool
                  </p>
                </div>
                <p className="bg-sd_violet text-center font-jose py-1 capitalize text-white font-bold text-base">
                  {"GUEST"} Account
                </p>
              </div>
              {/* <div className="">
                <span
                  className="ml-2 flex items-center justify-start flex-nowrap py-2 cursor-pointer"
                  onClick={() => navigate("/account")}
                >
                  <img
                    src={profileimage || profilePic}
                    alt="profile-photo"
                    className="w-[50px] h-[50px] rounded-full mx-4"
                  />
                  <p className="text-2xl capitalize">{username}</p>
                </span>
                <div className="bg-[#e8e8e8] flex flex-col items-start pl-4">
                  <span className="flex items-center justify-start gap-4 flex-nowrap py-1 ml-4 bg-[#e8e8e8]">
                    <img
                      src="/icons/notify.svg"
                      alt="notification"
                      className="w-[1.5rem] h-[1.65rem]"
                    />
                    <p className=" text-xl capitalize">
                      {notifications?.length || 0} Notifications
                    </p>
                  </span>
                </div>
                <div className="mx-1 flex flex-col items-start  gap-[3px]">
                  {menuItems.slice(0, 5).map((item, id) => {
                    return (
                      <MenuItem
                        key={id}
                        id={id}
                        item={item}
                        onClick={item.onClick}
                        onSelect={handleSelectMenuItem}
                        selected={selectedMenuItem}
                      />
                    );
                  })}
                </div>
              </div> */}
              <div className="h-[1px] mx-4 bg-sl_violet text-transparent">
                Shri Ram
              </div>
              <div className=" mx-1 flex flex-col items-start  gap-[3px]">
                {menuItems.slice(5, 11).map((item, id) => {
                  return (
                    <MenuItem
                      key={id}
                      id={id}
                      item={item}
                      onClick={item.onClick}
                      onSelect={handleSelectMenuItem}
                      selected={selectedMenuItem}
                    />
                  );
                })}
              </div>
              <div className="h-[1px] mx-4 bg-sl_violet text-transparent">
                Shri Ram
              </div>
              <div className=" mx-1 flex flex-col items-start  gap-[3px]">
                {menuItems.slice(11, 15).map((item, id) => {
                  return (
                    <MenuItem
                      key={id}
                      id={id}
                      item={item}
                      onClick={item.onClick}
                      onSelect={handleSelectMenuItem}
                      selected={selectedMenuItem}
                    />
                  );
                })}
              </div>
              <div className="h-[1px] mx-4 bg-sl_violet text-transparent">
                Jai Shri Ram
              </div>

              <div className=" mx-1 flex flex-col items-start  gap-[3px]">
                {menuItems.slice(15).map((item, id) => {
                  return (
                    <MenuItem
                      key={id}
                      id={id}
                      item={item}
                      onClick={item.onClick}
                      onSelect={handleSelectMenuItem}
                      selected={selectedMenuItem}
                    />
                  );
                })}
              </div>
            </aside>
          </nav>
        </div>
      ) : (
        <nav
          ref={sidebarRef}
          className={`noScrollbar whitespace-nowrap h-screen overflow-x-hidden overflow-y-auto bg-pink-100 dark:bg-crypto_violet border-r-[1.65px] border-r-sl_violet font-jose flex-grow-0 min-w-[240px]`}
        >
          <aside className={`flex flex-col h-[100vh]`}>
            <div>
              <div
                onClick={() =>
                  userId
                    ? navigate("/")
                    : (window.location.href = mainWebsiteURL)
                }
                className="flex justify-center items-center whitespace-nowrap cursor-pointer flex-nowrap"
              >
                <img
                  src="/logo.png"
                  alt="logo"
                  className="py-3 h-[4rem]"
                  onClick={handleSideBar}
                />
                <p className="pt-3 pb-2 text-3xl text-sl_violet">
                  <span className="text-[#f15252]">Crypto</span>Pool
                </p>
              </div>
              <p className="bg-lime-400 text-center capitalize font-jose pt-1 pb-1 text-crypto_violet font-bold text-base">
                {"GUEST"} Account
              </p>
            </div>
            <div>
              {/* <span
                className="ml-2 flex items-center justify-start flex-nowrap py-2 cursor-pointer"
                onClick={() => navigate("/account")}
              >
                <img
                  src={profileimage || profilePic}
                  alt="profile-photo"
                  className="w-[50px] h-[50px] rounded-full mx-4"
                />
                <p className="text-2xl capitalize">{username}</p>
              </span> */}
              {/* <div className="bg-[#e8e8e8] flex flex-col items-start">
                <span
                  onClick={() => setIsNotificationOpen(true)}
                  className="flex items-center justify-start gap-4 flex-nowrap py-1 ml-8 bg-[#e8e8e8] cursor-pointer"
                >
                  <img
                    src="/icons/notify.svg"
                    alt="notification"
                    className="w-[1.5rem] h-[1.65rem]"
                  />
                  <p className=" text-xl capitalize">
                    {notifications?.length || 0} Notifications
                  </p>
                </span>
                <Notification
                  isOpen={isNotificationOpen}
                  onClose={() => setIsNotificationOpen(false)}
                  handleDelete={handleDeleteNotification}
                  data={formattedNotifications}
                  onNotificationClick={handleNotificationClick}
                />
              </div> */}
              <div className="my-1 mx-1 flex flex-col items-start  gap-[3px]">
                {menuItems.slice(0, 5).map((item, id) => {
                  return (
                    <MenuItem
                      key={id}
                      id={id}
                      item={item}
                      onClick={item.onClick}
                      onSelect={handleSelectMenuItem}
                      selected={selectedMenuItem}
                    />
                  );
                })}
              </div>
            </div>
            <div className="h-[1px] mx-4 bg-sl_violet text-transparent">
              Shri Ram
            </div>
            <div className="my-1 mx-1 flex flex-col items-start  gap-[3px]">
              {menuItems.slice(5, 11).map((item, id) => {
                return (
                  <MenuItem
                    key={id}
                    id={id}
                    item={item}
                    onClick={item.onClick}
                    onSelect={handleSelectMenuItem}
                    selected={selectedMenuItem}
                  />
                );
              })}
            </div>
            <div className="h-[1px] mx-4 bg-sl_violet text-transparent">
              Shri Ram
            </div>
            <div className="my-1 mx-1 flex flex-col items-start  gap-[3px]">
              {menuItems.slice(11, 15).map((item, id) => {
                return (
                  <MenuItem
                    key={id}
                    id={id}
                    item={item}
                    onClick={item.onClick}
                    onSelect={handleSelectMenuItem}
                    selected={selectedMenuItem}
                  />
                );
              })}
            </div>
            <div className="h-[1px] mx-4 bg-sl_violet text-transparent">
              Shri Ram
            </div>
            <div className="my-1 mx-1 flex flex-col items-start  gap-[3px]">
              {menuItems.slice(15).map((item, id) => {
                return (
                  <MenuItem
                    key={id}
                    id={id}
                    item={item}
                    onClick={item.onClick}
                    onSelect={handleSelectMenuItem}
                    selected={selectedMenuItem}
                  />
                );
              })}
            </div>
          </aside>
        </nav>
      )}
    </>
  );
};

export default SideBar;
