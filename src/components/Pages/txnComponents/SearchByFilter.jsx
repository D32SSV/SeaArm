import React, { useState } from "react";
import { getFilteredTxns } from "../../../api/txnApi";
import { useAuthData } from "../../../hooks/useAuthData";
import Loader from "../../reusableComponents/Loader";

const SearchByFilter = () => {
  const { id, token, data } = useAuthData();
  const [filters, setFilters] = useState({
    merchant: "",
    processor: "",
    limit: "",
    startDate: "",
    endDate: "",
    status: "",
  });

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const merchantList = data?.pnm.merchants.map(
    (m) => m.fullName + "-" + m.provider
  );
  const processorList = data?.pnm.processors;
  const [showMerchantDropdown, setShowMerchantDropdown] = useState(false);
  const [showProcessorDropdown, setShowProcessorDropdown] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "merchant") {
      const merchantPrefix = value?.split("-")[0] || value;
      setFilters({ ...filters, merchant: merchantPrefix });
    } else {
      setFilters({ ...filters, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setResults([]);

    try {
      const selectedMerchant = data.pnm.merchants.find(
        (f) => f.fullName === filters.merchant
      );

      let updatedData = {
        ...filters,
        merchant: selectedMerchant._id || "",
      };
      const response = await getFilteredTxns(id, updatedData, token);
      if (!response.success) throw new Error("No transactions found.");
      setResults(response.data);
      if (response.data.length === 0) {
        setError("No data found for above selected filters");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setFilters({
        merchant: "",
        processor: "",
        limit: "",
        startDate: "",
        endDate: "",
        status: "",
      });
      setIsLoading(false);
    }
  };

  // console.log(">>>>", filters);

  return (
    <section className="px-2 py-2">
      <h1 className="text-2xl font-semibold inverseTheme">Search by Filter</h1>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-7 gap-4 my-4 max-w-full"
      >
        <div className="relative">
          <label
            htmlFor="merchant"
            className="block text-sm font-medium inverseTheme"
          >
            Merchant+Processor
          </label>
          <input
            required
            type="text"
            name="merchant"
            value={filters.merchant}
            onChange={(e) => {
              handleChange(e);
              setShowMerchantDropdown(true);
            }}
            onFocus={() => setShowMerchantDropdown(true)}
            onBlur={() => setTimeout(() => setShowMerchantDropdown(false), 150)}
            className="w-full px-4 py-2 rounded-md border border-rose-600 bg-rose-200 dark:bg-gray-800 dark:text-rose-500 dark:border-gray-600 placeholder:text-rose-500"
            placeholder="Enter merchant"
            autoComplete="off"
          />
          {showMerchantDropdown && merchantList.length > 0 && (
            <ul className="absolute z-10 w-full bg-white dark:bg-gray-700 border border-rose-600 rounded-md mt-1 max-h-64 overflow-y-auto shadow-md">
              {merchantList
                .filter((m) =>
                  m.toLowerCase().includes(filters.merchant.toLowerCase())
                )
                .map((merchant, idx) => (
                  <li
                    key={idx}
                    onMouseDown={() => {
                      const merchantPrefix = merchant.split("-")[0];
                      setFilters((prev) => ({
                        ...prev,
                        merchant: merchantPrefix,
                      }));
                      setShowMerchantDropdown(false);
                    }}
                    className="px-4 py-2 cursor-pointer hover:bg-rose-100 dark:hover:bg-gray-600"
                  >
                    {merchant}
                  </li>
                ))}
            </ul>
          )}
        </div>

        <div className="relative">
          <label
            htmlFor="processor"
            className="block text-sm font-medium inverseTheme"
          >
            Processor
          </label>
          <input
            type="text"
            name="processor"
            value={filters.processor}
            onChange={(e) => {
              handleChange(e);
              setShowProcessorDropdown(true);
            }}
            onFocus={() => setShowProcessorDropdown(true)}
            onBlur={() =>
              setTimeout(() => setShowProcessorDropdown(false), 150)
            }
            className="w-full px-4 py-2 rounded-md border border-rose-600 bg-rose-200 dark:bg-gray-800 dark:text-rose-500 dark:border-gray-600 placeholder:text-rose-500"
            placeholder="Enter merchant"
            autoComplete="off"
          />
          {showProcessorDropdown && processorList.length > 0 && (
            <ul className="absolute z-10 w-full bg-white dark:bg-gray-700 border border-rose-600 rounded-md mt-1 max-h-64 overflow-y-auto shadow-md">
              {processorList
                .filter((m) =>
                  m.toLowerCase().includes(filters.processor.toLowerCase())
                )
                .map((processor, idx) => (
                  <li
                    key={idx}
                    onMouseDown={() => {
                      setFilters((prev) => ({ ...prev, processor }));
                      setShowProcessorDropdown(false);
                    }}
                    className="px-4 py-2 cursor-pointer hover:bg-rose-100 dark:hover:bg-gray-600"
                  >
                    {processor}
                  </li>
                ))}
            </ul>
          )}
        </div>

        <div>
          <label
            htmlFor="limit"
            className="block text-sm font-medium inverseTheme"
          >
            Limit To
          </label>
          <input
            type="number"
            name="limit"
            value={filters.limit}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md border border-rose-600 bg-rose-200 dark:bg-gray-800 dark:text-rose-500 dark:border-gray-600 placeholder:text-rose-500"
            placeholder="Enter limit"
          />
        </div>
        <div>
          <label
            htmlFor="status"
            className="block text-sm font-medium inverseTheme"
          >
            Status
          </label>
          <select
            name="status"
            value={filters.status || ""}
            onChange={handleChange}
            className="capitalize w-full px-4 py-[0.6rem] rounded-md border border-rose-600 bg-rose-200 dark:bg-gray-800 dark:text-rose-500 dark:border-gray-600 placeholder:text-rose-500"
          >
            <option value="">Select status</option>
            {["init_pending", "success", "failed"].map((o, index) => {
              return (
                <option key={index} value={o}>
                  {o}
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label
            htmlFor="startDate"
            className="block text-sm font-medium inverseTheme"
          >
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md border border-rose-600 bg-rose-200 dark:bg-gray-800 dark:text-rose-500 dark:border-gray-600"
          />
        </div>

        <div>
          <label
            htmlFor="endDate"
            className="block text-sm font-medium inverseTheme"
          >
            End Date
          </label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md border border-rose-600 bg-rose-200 dark:bg-gray-800 dark:text-rose-500 dark:border-gray-600"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2 w-full inverseBtn rounded hover:bg-rose-300 dark:hover:bg-fuchsia-400 disabled:opacity-50"
          >
            {isLoading ? <Loader /> : "Search"}
          </button>
        </div>
      </form>

      {error && (
        <div className="text-red-600 font-medium mb-4 text-center">{error}</div>
      )}

      {results.length > 0 && (
        <div className="overflow-x-auto mt-4 rounded-md border shadow-md inverseTheme">
          <table className="min-w-full text-sm text-left text-gray-900 dark:text-rose-500">
            <thead className="text-xs uppercase bg-rose-100 dark:bg-gray-700 text-rose-600 dark:text-rose-300">
              <tr>
                <th className="px-4 py-2">S.No.</th>
                <th className="px-4 py-2">CPT Txn ID</th>
                <th className="px-4 py-2">Merchant</th>
                <th className="px-4 py-2">Merchant Order Id</th>
                <th className="px-4 py-2">Processor</th>
                <th className="px-4 py-2">Processor Txn Id</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {results.map((txn, index) => (
                <tr
                  key={txn._id}
                  className="border-t border-gray-200 dark:border-gray-600 hover:bg-rose-50 dark:hover:bg-gray-800"
                >
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{txn._id}</td>
                  <td className="px-4 py-2">{txn.merchantName || "N/A"}</td>
                  <td className="px-4 py-2">{txn.orderId}</td>
                  <td className="px-4 py-2">{txn.provider || "N/A"}</td>
                  <td className="px-4 py-2">{txn.acquirerOrderId || "N/A"}</td>
                  <td className="px-4 py-2">{txn.fromAmount || "N/A"}</td>
                  <td className="px-4 py-2">{txn.status || "N/A"}</td>
                  <td className="px-4 py-2">
                    {new Date(txn.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default SearchByFilter;
