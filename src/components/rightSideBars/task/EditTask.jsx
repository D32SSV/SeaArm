import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import CB2 from "../../reusableComponents/CB2";
import { editTeam } from "../../../api/teamApi";
import { useAuthData } from "../../../hooks/useAuthData";
import { updateData } from "../../../redux/slice/authSlice";
import Loader from "../../reusableComponents/Loader";
import { updateArray } from "../../../utils/updateArray";
import { editTask } from "../../../api/taskApi";

const EditTask = ({ isOpen, onClose, task }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const teams = data.task.team || [];
  const initialFormData = {
    task: "",
    assignedTo: "",
    eta: "",
    notes: "",
    status: "",
    crmUser: id,
  };
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const arr = [
    { item: "Task", type: "text", name: "task" },
    { item: "Assigned To", type: "text", name: "assignedTo" },
    { item: "ETA", type: "date", name: "eta" },
    { item: "Notes", type: "text", name: "notes" },
    { item: "Status", type: "text", name: "status" },
  ];

  useEffect(() => {
    if (task) {
      const updatedFormData = {
        task: task.task || "",
        assignedTo: task.assignedTo.toLocaleLowerCase() || "",
        eta: task?.eta?.split("T")[0] || "",
        notes: task.notes || "",
        status: task.status || [],
        crmUser: task.crmUser || id || "",
      };
      setFormData(updatedFormData);
    }
  }, [task, isOpen]);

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
    if (!formData.task) {
      setErr("Name is required");
      return;
    }
    setErr("");
    try {
      const updatedData = { ...formData, _id: task._id };
      setIsLoading(true);
      // console.log("THIS IS THE UPDATED DATA", updatedData);
      const response = await editTask(
        formData.crmUser || id,
        updatedData,
        token
      );

      if (response.success) {
        let updatedTask = updateArray(data.task.task, response.data, task._id);
        let teams = data.task.team;
        let payload = { task: updatedTask, team: teams };
        dispatch(
          updateData({
            task: payload,
          })
        );
        setFormData(initialFormData);
        onClose();
        setErr("");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error updating task:", error);
      setErr(
        "Failed to update task. Please try again.",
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
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-center gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <form onSubmit={handleSubmit} className="max-sm:h-full max-sm:mt-8">
          <div className="flex flex-col items-start justify-center gap-2 mb-4">
            <label className="font-normal text-[28px]/7 text-text_violet">
              Task
            </label>
            <input
              autoComplete="off"
              type="text"
              name="task"
              required
              value={formData["task"]}
              onChange={handleChange}
              className="font-light dark:bg-violet-900 bg-pink-300 max-w-[65vw] w-[14rem] focus:outline-none text-[28px]/7  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400 "
              placeholder="Enter Task"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Assigned To
              </label>
              <select
                name="assignedTo"
                value={formData["assignedTo"]}
                onChange={handleChange}
                className="font-light dark:bg-violet-900 bg-pink-300 max-w-[65vw] w-[14rem] focus:outline-none text-[28px]/7 rounded-md px-1 pt-[0.8rem] pb-[0.4rem] text-crypto_violet dark:text-pink-400 capitalize"
              >
                <option
                  className="font-light text-crypto_violet dark:text-pink-400"
                  value=""
                >
                  Select Member
                </option>
                {teams.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-pink-400"
                    key={idx}
                    value={t?._id}
                  >
                    {t?.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                ETA
              </label>
              <input
                autoComplete="off"
                type="date"
                name="eta"
                value={formData["eta"]}
                onChange={handleChange}
                className="font-light dark:bg-violet-900 bg-pink-300 max-w-[65vw] w-[14rem] focus:outline-none text-[28px]/7  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400 "
                placeholder="Enter ETA"
              />
            </div>
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Notes
              </label>
              <textarea
                autoComplete="off"
                type="text"
                name="notes"
                required
                value={formData["notes"]}
                onChange={handleChange}
                className="font-light dark:bg-violet-900 bg-pink-300 focus:outline-none text-[28px]/7 rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400 max-w-[65vw] min-h-[20vh]"
                placeholder="Enter notes, links, related information"
              />
            </div>
            <div className="flex items-center justify-start gap-16 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Status
              </label>
              <select
                name="status"
                value={formData["status"]}
                onChange={handleChange}
                className="font-light capitalize dark:bg-violet-900 bg-pink-300 max-w-[65vw] w-[14rem] focus:outline-none text-[28px]/7 mb-[0.7rem] rounded-md px-1 pt-[0.8rem] pb-[0.4rem] text-crypto_violet dark:text-pink-400"
              >
                <option
                  className="font-light text-crypto_violet dark:text-pink-400"
                  value=""
                >
                  Select Status
                </option>
                {[
                  "not started",
                  "in progress",
                  "on hold",
                  "blocked",
                  "completed",
                ].map((status, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-pink-400"
                    key={idx}
                    value={status}
                  >
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {err && (
            <label className="text-red-500 text-left -mt-4 mb-4">{err}</label>
          )}
          <div className="flex items-center gap-4 resp flex-nowrap mt-2">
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
                setFormData(initialFormData);
              }}
              type="button"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTask;
