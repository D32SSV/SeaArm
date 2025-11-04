import { useEffect, useState } from "react";

const ViewProcessor = ({
  isOpen,
  onClose,
  processor,
  handleEdit,
  viewAll = false,
}) => {
  const initialFormData = {
    name: "",
    crmUser: "",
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
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (processor) setFormData(processor);
  }, [processor]);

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
      className={`fixed inset-0 dark:bg-crypto_violet/30 bg-rose-500/30 flex justify-end transition-all duration-300 ease-in-out ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={handleOutSideClick}
    >
      <div
        className={`bg-rose-200 dark:bg-sdl fixed top-0 right-0 font-jose w-[50vw] max-[915px]:w-[80vw] border-r-4 h-screen border-l-[10px] capitalize dark:border-crypto_violet border-rose-400 pl-6 py-12 text-left flex flex-col items-start justify-start gap-8 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="h-[25.44px] rounded-lg whitespace-nowrap font-medium text-[18px]/4 flex items-center justify-center gap-1 px-1 pt-5 pb-3 cursor-pointer hover:bg-red-500 dark:bg-rose-300"
          onClick={() => {
            if (!viewAll) {
              handleEdit(processor);
              onClose();
            } else {
              handleRedirectToSource(processor);
            }
          }}
        >
          <img
            src="/icons/edit.png"
            alt="edit"
            className="w-7 mb-2 p-1 rounded-lg"
          />
        </button>

        <form disabled className="flex flex-col items-start justify-center">
          <div className="flex flex-col items-start justify-center gap-2">
            <label className="font-normal md:text-[28px]/7 text-text_violet">
              Name
            </label>
            <input
              autoComplete="off"
              type="text"
              name="name"
              required
              value={formData["name"]}
              disabled
              className="font-light dark:bg-fuchsia-900 bg-rose-300 w-full max-w-md focus:outline-none md:text-[20px]/8  rounded-md px-1 pt-[0.8rem] pb-[0.4rem]  placeholder-crypto_violet dark:placeholder-rose-400"
              placeholder="N/A"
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
                disabled
                className="inputCls"
                placeholder="N/A"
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
                disabled
                className="inputCls"
                placeholder="N/A"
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
                disabled
                className="inputCls"
                placeholder="N/A"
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
                disabled
                className="inputCls"
                placeholder="N/A"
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
                disabled
                className="inputCls"
                placeholder="N/A"
              />
            </div>
            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Integration Status
              </label>
              <select
                name="integrationStatus"
                value={formData["integrationStatus"]}
                disabled
                className="statusCls"
              >
                <option
                  className="font-light text-crypto_violet dark:text-rose-400"
                  value=""
                >
                  Select Status
                </option>
                {status.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-rose-400"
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
                required
                value={formData["integrationRemarks"]}
                disabled
                className="textar"
                placeholder="N/A"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Testing Status
              </label>
              <select
                name="testingStatus"
                value={formData["testingStatus"]}
                disabled
                className="statusCls"
              >
                <option
                  className="font-light text-crypto_violet dark:text-rose-400"
                  value=""
                >
                  Select Status
                </option>
                {testing.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-rose-400"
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
                required
                value={formData["testingRemarks"]}
                disabled
                className="textar"
                placeholder="N/A"
              />
            </div>

            <div className="flex items-center justify-between gap-48 resp whitespace-nowrap">
              <label className="w-[80px] font-normal text-lg py-[0.4rem]">
                Production Status
              </label>
              <select
                name="productionStatus"
                value={formData["productionStatus"]}
                disabled
                className="statusCls"
              >
                <option
                  className="font-light text-crypto_violet dark:text-rose-400"
                  value=""
                >
                  Select Status
                </option>
                {prod.map((t, idx) => (
                  <option
                    className="font-light text-crypto_violet dark:text-rose-400"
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
                required
                value={formData["postProductionRemarks"]}
                disabled
                className="textar"
                placeholder="N/A"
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
                required
                value={formData["finalRemarks"]}
                disabled
                className="textar"
                placeholder="N/A"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ViewProcessor;
