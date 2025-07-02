import React, { useState } from "react";
// import { getFilteredTxns } from "../../../api/txnApi";
import { useAuthData } from "../../../hooks/useAuthData";
import Loader from "../../reusableComponents/Loader";

const SearchByFilter = () => {
  const { id, token } = useAuthData();

  const [filters, setFilters] = useState({
    merchant: "",
    processor: "",
    amount: "",
    startDate: "",
    endDate: "",
  });

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await getFilteredTxns(id, filters, token);
      if (!response.success) throw new Error("No transactions found.");
      setResults(response.data.transactions);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  console.log(">>>>", filters);

  return (
    <section className="px-2 py-2">
      <h1 className="text-2xl font-semibold inverseTheme">Search by Filter</h1>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-6 gap-4 my-4 max-w-full"
      >
        <div>
          <label
            htmlFor="merchant"
            className="block text-sm font-medium inverseTheme"
          >
            Merchant
          </label>
          <input
            type="text"
            name="merchant"
            value={filters.merchant}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md border border-pink-600 bg-pink-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 placeholder:text-pink-500"
            placeholder="Enter merchant"
          />          
          
        </div>

        <div>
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
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md border border-pink-600 bg-pink-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 placeholder:text-pink-500"
            placeholder="Enter processor"
          />
        </div>

        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium inverseTheme"
          >
            Amount
          </label>
          <input
            type="number"
            name="amount"
            value={filters.amount}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md border border-pink-600 bg-pink-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 placeholder:text-pink-500"
            placeholder="Enter amount"
          />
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
            className="w-full px-4 py-2 rounded-md border border-pink-600 bg-pink-200 dark:bg-gray-800 dark:text-white dark:border-gray-600"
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
            className="w-full px-4 py-2 rounded-md border border-pink-600 bg-pink-200 dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2 w-full inverseBtn rounded hover:bg-pink-300 dark:hover:bg-violet-400 disabled:opacity-50"
          >
            {isLoading ? <Loader /> : "Search"}
          </button>
        </div>
      </form>

      {error && <div className="text-red-600 font-medium mb-4">{error}</div>}

      {results.length > 0 && (
        <div className="overflow-x-auto mt-4 rounded-md border shadow-md inverseTheme">
          <table className="min-w-full text-sm text-left text-gray-900 dark:text-white">
            <thead className="text-xs uppercase bg-pink-100 dark:bg-gray-700 text-pink-600 dark:text-pink-300">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Merchant</th>
                <th className="px-4 py-2">Processor</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {results.map((txn) => (
                <tr
                  key={txn.id}
                  className="border-t border-gray-200 dark:border-gray-600 hover:bg-pink-50 dark:hover:bg-gray-800"
                >
                  <td className="px-4 py-2">{txn.id}</td>
                  <td className="px-4 py-2">{txn.merchant || "N/A"}</td>
                  <td className="px-4 py-2">{txn.processor || "N/A"}</td>
                  <td className="px-4 py-2">{txn.amount}</td>
                  <td className="px-4 py-2">
                    {new Date(txn.date).toLocaleString()}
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
