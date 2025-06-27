import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateData } from "../../../redux/slice/authSlice";
import { createTeam } from "../../../api/teamApi";
import CB2 from "../../reusableComponents/CB2";
import Loader from "../../reusableComponents/Loader";
import { useAuthData } from "../../../hooks/useAuthData";

export const roleEnum = ["Tech", "BD", "Finance", "Compliance"];
export const permisionArr = [
  "merchants",
  "processors",
  "txn-tracking",
  "pricing",
  "settlements",
  "task",
  // "team",
  "event-leads",
  "invoice",
  "note",
  "compliance",
  "dashboard"
];

const AddTeam = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { id, token } = useAuthData();
  const data = useSelector((state) => state.auth.data);

  const arr = [
    { item: "Name", type: "text", name: "name" },
    { item: "Role", type: "text", name: "role" },
    { item: "Phone No.", type: "tel", name: "phoneNo" },
    { item: "Username", type: "text", name: "username" },
    { item: "Password", type: "text", name: "password" },
    { item: "Permissions", type: "checkbox", name: "permissions" },
  ];
  const [formData, setFormData] = useState({
    user: id,
    name: "",
    role: "",
    username: "",
    password: "",
    phoneNo: "",
    permissions: [],
  });
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phoneNo") {
      const digitsOnly = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, phoneNo: digitsOnly }));
    } else if (name === "permissions") {
      const selectedPermission = e.target.value;
      setFormData((prev) => ({
        ...prev,
        permissions: prev.permissions.includes(selectedPermission)
          ? prev.permissions.filter((label) => label !== selectedPermission)
          : [...prev.permissions, selectedPermission],
      }));
    } else
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
        ...(name === "role" && value !== "Other" ? { custom_role: "" } : {}),
      }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username) {
      setErr("Email is required");
      return;
    }
    try {
      setIsLoading(true);
      const response = await createTeam(formData, token);
      console.log("TEAM CREATE RESPONSE>>>", response);
      if (response.success) {
        // await sendInvite(response);

        dispatch(
          updateData({
            team: [...data.team, response.data],
          })
        );

        setFormData({
          user: id,
          name: "",
          role: "",
          username: "",
          password: "",
          phoneNo: "",
          permissions: [],
        });
        setErr("");
        onClose();
        setIsLoading(false);
      } else {
        console.error("API did not return a valid team member object");
      }
    } catch (error) {
      console.error(
        "Error creating team member:",
        error.response?.data || error.message
      );
      setErr("Failed to add team member. Please try again.");
      setIsLoading(false);
    }
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
      setFormData({
        user: id,
        name: "",
        role: "",
        username: "",
        password: "",
        phoneNo: "",
        permissions: [],
      });
    }
  };

  return (
    <div
      className={`fixed inset-0 dark:bg-crypto_violet/30 bg-pink-500/30 flex justify-end transition-all duration-300 ease-in-out ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={handleOutSideClick}
    >
      <div
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <form onSubmit={handleSubmit} className="max-sm:h-full max-sm:mt-8">
          <div className="flex flex-col items-start justify-center gap-2 mb-8 max-sm:mb-4">
            <label className="font-normal text-[28px]/7 text-text_violet">
              Name
            </label>
            <input
              autoComplete="off"
              type="text"
              name="name"
              required
              value={formData["name"]}
              onChange={handleChange}
              className="font-light dark:bg-violet-900 bg-pink-300 max-w-[14rem] w-[14rem] focus:outline-none text-[28px]/7  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400 "
              placeholder="Enter Name"
            />
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Role
              </label>
              <select
                name="role"
                value={formData["role"]}
                onChange={handleChange}
                className="font-light dark:bg-violet-900 bg-pink-300 max-w-[14rem] w-[14rem] focus:outline-none text-[28px]/7 mb-[0.7rem] rounded-md px-1 pt-[0.8rem] pb-[0.4rem] text-crypto_violet dark:text-pink-400"
              >
                <option
                  className="font-light text-crypto_violet dark:text-pink-400"
                  value=""
                >
                  Select Role
                </option>
                {roleEnum.map((role, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-pink-400"
                    key={idx}
                    value={role.toLocaleLowerCase()}
                  >
                    {role}
                  </option>
                ))}
              </select>
            </div>
            {arr
              .slice(1)
              .filter((f) => f.name !== "role")
              .map((item, id) => (
                <div
                  key={id}
                  className="flex items-start justify-start gap-16 whitespace-nowrap resp"
                >
                  <label className="w-[80px] font-normal text-lg text-text_violet py-[0.4rem]">
                    {item.item}
                  </label>
                  {item.name === "permissions" ? (
                    <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-1 mt-3">
                      {permisionArr.map((label, i) => (
                        <label key={i} className="cursor-pointer space-x-1">
                          <input
                            type={item.type}
                            name={item.name}
                            value={label}
                            checked={formData.permissions.includes(label)}
                            onChange={handleChange}
                            className=""
                          />
                          <span className="text-md font-normal text-text_violet">
                            {label.toUpperCase()}
                          </span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input
                      required
                      autoComplete="off"
                      type={item.type}
                      name={item.name}
                      value={formData[item.name]}
                      onChange={handleChange}
                      className="font-light dark:bg-violet-900 bg-pink-300 max-w-[14rem] w-[14rem] focus:outline-none text-[28px]/7 mb-[0.7rem] rounded-md px-1 pt-[0.8rem] pb-[0.4rem] placeholder-crypto_violet dark:placeholder-pink-400 "
                      placeholder={`Add ${item.item}`}
                    />
                  )}
                </div>
              ))}
          </div>
          {err && (
            <label className="text-red-500 text-left -mt-4 mb-4">{err}</label>
          )}
          <div className="flex items-center gap-4 resp flex-nowrap">
            <CB2
              disabled={isLoading}
              title={isLoading ? <Loader /> : "Add"}
              isBordered={true}
              type="submit"
            />
            <CB2
              title="Cancel"
              isBordered={false}
              onClick={() => {
                onClose();
                setFormData({
                  user: id,
                  name: "",
                  role: "",
                  username: "",
                  password: "",
                  phoneNo: "",
                  permissions: [],
                });
              }}
              type="button"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTeam;
