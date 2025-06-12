import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Breadcrumb from "../BreadCrumbNavigation";
import { logout } from "../../../redux/slice/authSlice";
import { persistor } from "../../../redux/store";
import ThemeToggler from "../ToggleTheme";
const appURL = import.meta.env.VITE_REACT_APP;

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleHamburgerMenu = () => setHamburgerOpen(!hamburgerOpen);

  const accountMenuRef = useRef(null);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // const handleSearch = (event) => {
  //   const query = event.target.value.toLowerCase();
  //   setSearchQuery(query);

  //   if (query.length > 0 && alluserdataById) {
  //     const filteredResults = [
  //       ...alluserdataById.posts
  //         ?.filter((item) => item?.title?.toLowerCase().includes(query))
  //         .map((item) => ({ title: item.title, link: `/post/${item._id}` })),

  //       ...alluserdataById.shoot
  //         ?.filter((item) => item?.title?.toLowerCase().includes(query))
  //         .map((item) => ({ title: item.title, link: `/shoot/${item._id}` })),

  //       ...alluserdataById.collaboration
  //         ?.filter((item) => item?.brandName?.toLowerCase().includes(query))
  //         .map((item) => ({
  //           title: item.brandName,
  //           link: `/collaboration/${item._id}`,
  //         })),

  //       ...alluserdataById.tasks
  //         ?.filter((item) => item?.task?.toLowerCase().includes(query))
  //         .map((item) => ({ title: item.task, link: `/task/${item._id}` })),

  //       ...alluserdataById.meetings
  //         ?.filter((item) => item?.title?.toLowerCase().includes(query))
  //         .map((item) => ({ title: item.title, link: `/meeting/${item._id}` })),

  //       ...alluserdataById.content
  //         ?.filter((item) => item?.title?.toLowerCase().includes(query))
  //         .map((item) => ({ title: item.title, link: `/content/${item._id}` })),

  //       ...alluserdataById.notes
  //         ?.filter((item) => item?.title?.toLowerCase().includes(query))
  //         .map((item) => ({ title: item.title, link: `/note/${item._id}` })),
  //     ];

  //     setSearchResults(filteredResults);
  //   } else {
  //     setSearchResults([]);
  //   }
  // };

  const handleSearchResultClick = (result) => {
    const [, entity, id] = result.link.split("/");
    navigate(`/${entity}`, {
      state: { isOpen: true, id },
    });
  };

  const logoutHandler = () => {
    dispatch(logout());
    persistor.purge();
    window.location.href = appURL;
  };

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     navigate("/");
  //   }
  // }, [isAuthenticated, navigate]);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target)
      ) {
        setIsAccountMenuOpen(false);
      }
    };

    if (isAccountMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAccountMenuOpen]);

  const handleLogout = () => {
    dispatch(logout());
    persistor.purge().then(() => {
      console.log("NAVIGATOR");
      navigate("/");
    });
    console.log("LOGGED OUT");
  };

  return (
    <header className="font-jose flex-auto pb-4 px-4 w-full bg-pink-300 dark:bg-lavendar dark:text-sdl">
      <div className="">
        <Breadcrumb />

        <div className="header-searchbar w-full pt-2">
          <p className="whitespace-nowrap text-[32px]/8 max-md:text-[24px]/6 font-normal">
            Welcome{" "}
            <span className="text-sd_violet capitalize">{"UserName"}</span>
          </p>
          <div className="flex items-end justify-end gap-2 flex-nowrap">
            <div className="relative max-[1214px]:right-0 flex items-center justify-between flex-nowrap w-[21rem] px-[1rem] py-[0.5rem] rounded-full shadow-custom_shadow border">
              <input
                autoComplete="off"
                type="text"
                className="w-full focus:outline-none"
                onFocus={() => setIsOpen(true)}
                value={searchQuery}
                onChange={()=>{}}
              />
              <button className="p-1">
                <img
                  src="/icons/search.png"
                  alt="search"
                  className="w-[1.5rem]"
                />
              </button>
            </div>
            {isOpen && searchQuery && (
              // <div className="search-dropdown"
              // >
              <div
                ref={dropdownRef}
                className="absolute px-2 py-2 right-22 top-12 mt-2 w-[20rem] bg-white border border-gray-300 rounded-lg shadow-lg z-50"
              >
                {searchResults.length > 0 ? (
                  searchResults.map((result, index) => {
                    const category = result.link.split("/")[1];

                    const categoryNames = {
                      post: "Post",
                      shoot: "Shoot",
                      collaboration: "Collaboration",
                      team: "Team",
                      content: "Content",
                      wizard: "Wizard",
                    };
                    const pageName = categoryNames[category] || category;

                    return (
                      <div
                        key={index}
                        className="search-result-item"
                        onClick={() => handleSearchResultClick(result)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>{result.title}</span>
                        <span style={{ fontStyle: "italic", color: "#888" }}>
                          {pageName}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="no-results">No results found</div>
                )}
              </div>
            )}
            <div ref={accountMenuRef} className="">
              <button
                onClick={() => setIsAccountMenuOpen((prev) => !prev)}
                className="cursor-pointer relative w-8"
              >
                <img src="/icons/account.png" className="w-full" />
              </button>
              <div
                className={`
          absolute right-0 mt-3 w-40 dark:bg-crypto_violet dark:text-pink-300 bg-pink-200 text-crypto_violet rounded-xl shadow-md p-1 z-10
          transition-all duration-300 ease-in-out origin-top
          ${
            isAccountMenuOpen
              ? "opacity-100 scale-y-100 max-h-96"
              : "opacity-0 scale-y-0 max-h-0 pointer-events-none"
          }
        `}
                style={{ transformOrigin: "top" }}
              >
                <div
                  onClick={() => navigate("/account")}
                  className="flex items-center gap-3 cursor-pointer hover:bg-light_violet p-2 rounded-md hover:opacity-80"
                >
                  <img
                    src="/icons/account.png"
                    alt="Account"
                    className="w-5 h-5"
                  />
                  <span>Account</span>
                </div>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-light_violet p-2 rounded-md hover:opacity-80">
                  <ThemeToggler />
                </div>
                {/* <div
                  onClick={() => navigate("/settings")}
                  className="flex items-center gap-3 cursor-pointer hover:bg-light_violet p-2 rounded-md hover:opacity-80"
                >
                  <img
                    src="/icons/setting.png"
                    alt="Settings"
                    className="w-5 h-5"
                  />
                  <span>Settings</span>
                </div> */}
                <div
                  // onClick={() => navigate("/logout")}
                  onClick={handleLogout}
                  className="flex items-center gap-3 cursor-pointer hover:bg-light_violet p-2 rounded-md hover:opacity-80"
                >
                  <img
                    src="/icons/logout.svg"
                    alt="Logout"
                    className="w-5 h-5"
                  />
                  <span>Logout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
