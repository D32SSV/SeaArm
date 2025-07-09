import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import CB2 from "../../reusableComponents/CB2";
import { editTeam } from "../../../api/teamApi";
import { permisionArr, roleEnum } from "./AddTeam";
import { useAuthData } from "../../../hooks/useAuthData";
import { updateData } from "../../../redux/slice/authSlice";
import Loader from "../../reusableComponents/Loader";
import { updateArray } from "../../../utils/updateArray";

const EditTeam = ({ isOpen, onClose, team }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const initialFormData = {
    name: "",
    role: "",
    phoneNo: "",
    username: "",
    permissions: [],
    password: "",
    user: "",
  };
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const arr = [
    { item: "Name", type: "String", name: "name" },
    { item: "Role", type: "String", name: "role", enum: roleEnum },
    { item: "Phone No.", type: "phone", name: "phoneNo" },
    { item: "Username", type: "username", name: "username" },
    { item: "Reset Password", type: "text", name: "password" },
    { item: "Permissions", type: "checkbox", name: "permissions" },
  ];
  // console.log("FROM EDIT TEAM", team);

  useEffect(() => {
    if (team) {
      const updatedFormData = {
        name: team.name || "",
        role: team.role.toLocaleLowerCase() || "",
        phoneNo: team.phoneNo || "",
        username: team.username || "",
        permissions: team.permissions || [],
        user: team.user || id || "",
      };
      setFormData(updatedFormData);
    }
  }, [team, isOpen]);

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
          ? prev.permissions.filter((p) => p !== selectedPermission)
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
    if (!isFormChanged()) {
      return;
    }
    // if (formData.phoneNo.length !== 0 && formData.phoneNo.length !== 10) {
    //   setErr("Phone No must be of 10 digits");
    //   return;
    // }
    if (!formData.name) {
      setErr("Name is required");
      return;
    }
    setErr("");
    try {
      const updatedData = { ...formData, _id: team._id };
      setIsLoading(true);
      // console.log("THIS IS THE UPDATED DATA", updatedData);
      const response = await editTeam(updatedData, token);

      if (response.success) {
        dispatch(
          updateData({
            team: updateArray(data.team, response.data, team._id),
          })
        );
        setFormData(initialFormData);
        onClose();
        setErr("");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error updating team:", error);
      setErr(
        "Failed to update team. Please try again.",
        error.response?.data || error.message
      );
      setIsLoading(false);
    }
  };
  const isFormChanged = () => {
    return JSON.stringify(formData) !== JSON.stringify(initialFormData);
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget && !isFormChanged()) {
      onClose();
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
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto capitalize ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col items-start justify-center gap-2 mb-4">
            <p className="font-normal text-[28px]/7 text-text_violet">Name</p>
            <input
              autoComplete="off"
              type="text"
              name="name"
              value={formData["name"] ?? ""}
              onChange={handleChange}
              className="font-light text-[28px]/7 pt-[0.8rem] pb-[0.4rem]  max-w-[19rem] focus:outline-none rounded-md my-1 placeholder-crypto_violet dark:placeholder-pink-400 dark:bg-violet-900 bg-pink-300"
              placeholder="Enter Title"
            />
          </div>

          <div>
            {arr.slice(1).map((item, id) => (
              // <div key={id} className="flex items-center justify-start gap-16 whitespace-nowrap">

              <div
                key={id}
                className="flex items-center justify-start gap-16 whitespace-nowrap mb-4"
              >
                <p className="w-[80px] font-normal text-lg text-text_violet py-[0.4rem]">
                  {item.item}
                </p>
                {item.enum ? (
                  <select
                    name={item.name}
                    value={formData[item.name] ?? ""}
                    onChange={handleChange}
                    className="font-light text-[20px]/5 p-[0.4rem]  max-w-[10rem] focus:outline-none rounded-md my-1 capitalize dark:bg-violet-900 bg-pink-300 text-crypto_violet dark:text-pink-400 "
                  >
                    <option value="" disabled>
                      Select {item.item}
                    </option>
                    {Object.values(item.enum).map((option, idx) => (
                      <option
                        className="font-light placeholder:text-black text-[28px]/7 mb-[0.7rem] px-1 pt-[0.8rem] pb-[0.4rem] rounded-md"
                        key={idx}
                        value={option.toLocaleLowerCase()}
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                ) : item.type === "Number" ? (
                  <input
                    autoComplete="off"
                    type="number"
                    name={item.name}
                    value={formData[item.name] ?? ""}
                    onChange={handleChange}
                    className="font-light text-[20px]/5 p-[0.4rem]  max-w-[10rem] focus:outline-none rounded-md my-1 placeholder-crypto_violet dark:placeholder-pink-400 dark:bg-violet-900 bg-pink-300"
                    placeholder={`Enter ${item.item}`}
                  />
                ) : item.type === "phone" ? (
                  <input
                    autoComplete="off"
                    type="tel"
                    name={item.name}
                    value={formData[item.name] ?? ""}
                    onChange={handleChange}
                    className="font-light text-[20px]/5 p-[0.4rem]  max-w-[10rem] focus:outline-none rounded-md my-1 placeholder-crypto_violet dark:placeholder-pink-400 dark:bg-violet-900 bg-pink-300"
                    placeholder={`Enter ${item.item}`}
                  />
                ) : item.name === "permissions" ? (
                  <div className="grid grid-cols-2 gap-1 mt-3">
                    {permisionArr.map((p, i) => (
                      <label key={i} className="cursor-pointer space-x-1">
                        <input
                          type={item.type}
                          name={item.name}
                          value={p}
                          checked={formData.permissions.includes(p)}
                          onChange={handleChange}
                          className=""
                        />
                        <span className="text-md font-normal text-text_violet">
                          {p.toUpperCase()}
                        </span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <input
                    autoComplete="off"
                    type="text"
                    name={item.name}
                    value={formData[item.name] ?? ""}
                    onChange={handleChange}
                    className={`font-light text-[20px]/5 p-[0.4rem] ${
                      item.name === "username" ? "cursor-not-allowed" : ""
                    }  max-w-[10rem] focus:outline-none rounded-md my-1 placeholder-crypto_violet dark:placeholder-pink-400 dark:bg-violet-900 bg-pink-300`}
                    placeholder={`Enter ${item.item}`}
                    readOnly={item.name === "username"}
                  />
                )}
              </div>
            ))}
          </div>
          {err && <p className="text-red-500">{err}</p>}
          <div className="flex items-center gap-4 flex-nowrap mt-6">
            <CB2
              title={isLoading ? <Loader /> : "Save"}
              isBordered={true}
              type="submit"
              disabled={isLoading}
            />
            <CB2
              title={"Cancel"}
              isBordered={false}
              type="button"
              onClick={() => {
                setErr("");
                onClose();
              }}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTeam;
