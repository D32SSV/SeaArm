import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateData } from "../../../redux/slice/authSlice";
import CB2 from "../../reusableComponents/CB2";
import Loader from "../../reusableComponents/Loader";
import { useAuthData } from "../../../hooks/useAuthData";
import { createProcessor } from "../../../api/processorApi";

const AddProcessor = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { id, token, data } = useAuthData();
  const initialFormData = {
    name: "",
    crmUser: id,
    website: "",
    documentation: "",
    dashboard: "",
    integrationStatus: "",
    integrationRemarks: "",
    testingStatus: "",
    testingRemarks: "",
    productionStatus: "",
    postProductionRemarks: "",
    minOrderAmount: "",
    maxOrderAmount: "",
    finalRemarks: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      setErr("Name is required");
      return;
    }
    try {
      //   console.log("DATA>>>", formData);return
      setIsLoading(true);
      const response = await createProcessor(id, formData, token);
      if (response.success) {
        let payload = [response.data, ...(data.processor || [])];

        dispatch(
          updateData({
            processor: payload,
          })
        );

        setFormData(initialFormData);
        setErr("");
        onClose();
        setIsLoading(false);
      } else {
        console.error("API did not return a valid processor object");
      }
    } catch (error) {
      console.error(
        "Error creating processor:",
        error.response?.data || error.message
      );
      setErr("Failed to add processor. Please try again.");
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOutSideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
      if (isLoading) setIsLoading(false);
      setFormData(initialFormData);
    }
  };

  const status = ["Integrating", "On Hold", "Dropped", "Completed"];
  const testing = ["Pending", "On Going", "Dropped", "On Hold", "Completed"];
  const prod = ["Active", "Suspended"];

  return (
    <div
      className={`fixed inset-0 dark:bg-crypto_violet/30 bg-pink-500/30 flex justify-end transition-all duration-300 ease-in-out ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={handleOutSideClick}
    >
      <div
        className={`bg-pink-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] capitalize dark:border-crypto_violet border-pink-400 pl-6 text-left flex flex-col items-start justify-start gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-start justify-center"
        >
          <div className="flex flex-col items-start justify-center gap-2 my-4">
            <label className="font-normal md:text-[28px]/7 text-text_violet">
              Name
            </label>
            <input
              autoComplete="off"
              type="text"
              name="name"
              required
              value={formData["name"]}
              onChange={handleChange}
              className="font-light dark:bg-violet-900 bg-pink-300 w-full max-w-md focus:outline-none md:text-[20px]/8  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-pink-400"
              placeholder="Enter Name"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Website Link
              </label>
              <input
                autoComplete="off"
                type="text"
                name="website"
                value={formData["website"]}
                onChange={handleChange}
                className="inputCls"
                placeholder="Enter website"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                documentation link
              </label>
              <input
                autoComplete="off"
                type="text"
                name="documentation"
                value={formData["documentation"]}
                onChange={handleChange}
                className="inputCls"
                placeholder="Enter documentation link"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Min Order Amount
              </label>
              <input
                autoComplete="off"
                type="number"
                name="minOrderAmount"
                value={formData["minOrderAmount"]}
                onChange={handleChange}
                className="inputCls"
                placeholder="Enter Min Order Amount"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Max Order Amount
              </label>
              <input
                autoComplete="off"
                type="text"
                name="maxOrderAmount"
                value={formData["maxOrderAmount"]}
                onChange={handleChange}
                className="inputCls"
                placeholder="Enter Max Order Amount"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                dashboard link
              </label>
              <input
                autoComplete="off"
                type="text"
                name="dashboard"
                value={formData["dashboard"]}
                onChange={handleChange}
                className="inputCls"
                placeholder="Enter dashboard link"
              />
            </div>
            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Integration Status
              </label>
              <select
                name="integrationStatus"
                value={formData["integrationStatus"]}
                onChange={handleChange}
                className="statusCls"
              >
                <option
                  className="font-light text-crypto_violet dark:text-pink-400"
                  value=""
                >
                  Select Status
                </option>
                {status.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-pink-400"
                    key={idx}
                    value={t}
                  >
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Integration Remarks
              </label>
              <textarea
                autoComplete="off"
                type="text"
                name="integrationRemarks"
                value={formData["integrationRemarks"]}
                onChange={handleChange}
                className="textar"
                placeholder="Enter notes, issues, etc. faced while integrating"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Testing Status
              </label>
              <select
                name="testingStatus"
                value={formData["testingStatus"]}
                onChange={handleChange}
                className="statusCls"
              >
                <option
                  className="font-light text-crypto_violet dark:text-pink-400"
                  value=""
                >
                  Select Status
                </option>
                {testing.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-pink-400"
                    key={idx}
                    value={t}
                  >
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Testing Remarks
              </label>
              <textarea
                autoComplete="off"
                type="text"
                name="testingRemarks"
                value={formData["testingRemarks"]}
                onChange={handleChange}
                className="textar"
                placeholder="Enter notes, issues, etc. faced while testing"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Production Status
              </label>
              <select
                name="productionStatus"
                value={formData["productionStatus"]}
                onChange={handleChange}
                className="statusCls"
              >
                <option
                  className="font-light text-crypto_violet dark:text-pink-400"
                  value=""
                >
                  Select Status
                </option>
                {prod.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-pink-400"
                    key={idx}
                    value={t}
                  >
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Post Prod Remarks
              </label>
              <textarea
                autoComplete="off"
                type="text"
                name="postProductionRemarks"
                value={formData["postProductionRemarks"]}
                onChange={handleChange}
                className="textar"
                placeholder="Enter notes, issues, etc. faced post production"
              />
            </div>
            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Final Remarks
              </label>
              <textarea
                autoComplete="off"
                type="text"
                name="finalRemarks"
                value={formData["finalRemarks"]}
                onChange={handleChange}
                className="textar"
                placeholder="Enter notes, links, related information"
              />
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
                if (isLoading) {
                  setIsLoading(false);
                }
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

export default AddProcessor;

/**
 * email: "",
    password: "",
    fullName: "",
    role: "",
    organization: "",
    provider: "",
    mdr: "",
    fixedFee: "",
    settlementCost: "",
    settlementTime: "",
    refundCharge: "",
    rollingReserve: "",
    minFees: "",
    chargeback: "",
    complianceDocs: "",
 */