import React, { useState } from "react";
import { getTxnById } from "../../api/txnApi";
import { useAuthData } from "../../hooks/useAuthData";
import {
  extraTxnDetailsToShow,
  txnDetailsToShow,
} from "../../utils/txnDetailsToShow";
import CopyJsonButton from "../reusableComponents/Tooltip";
import flattenJson from "../../utils/flattenJSON";

const TxnTracking = () => {
  const [txnId, setTxnId] = useState("");
  const [txnData, setTxnData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { id, token } = useAuthData();

  const handleSearch = async (e) => {
    e.preventDefault();
    setTxnData(null);
    setError("");

    if (!txnId.trim()) {
      setError("Transaction ID is required.");
      return;
    }

    setIsLoading(true);

    try {
      // Replace this with your real API endpoint
      const response = await getTxnById(id, txnId, token);
      if (!response.success) throw new Error("Transaction not found");
      else {
        setError("");
        let data = response.data.txn;
        if (response.data?.extraDetails) {
          data = { data, extraDetails: response.data?.extraDetails };
        }
        setTxnData(data);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };
  // console.table(flattenJson(txnData));
  return (
    <section className="container">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
        Search Transaction
      </h1>

      <form onSubmit={handleSearch} className="mb-6" aria-labelledby="txn-form">
        <label
          htmlFor="txnId"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          Transaction ID
        </label>
        <input
          type="text"
          id="txnId"
          name="txnId"
          value={txnId}
          onChange={(e) => setTxnId(e.target.value)}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-600"
          aria-required="true"
          aria-describedby="txnId-desc"
        />
        <p id="txnId-desc" className="text-sm text-gray-500 mt-1">
          Enter a valid transaction ID to search.
        </p>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isLoading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <div className="text-red-600 font-medium" role="alert">
          {error}
        </div>
      )}

      {txnData && (
        <article className="border p-4 rounded-md bg-white dark:bg-gray-900 dark:text-white shadow-sm">
          <div className="flex gap-4 items-start justify-center w-max mb-4">
            <h2 className="text-lg font-bold align-middle">
              Transaction Details
            </h2>
            <CopyJsonButton data={flattenJson(txnData)} />
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 max-h-[35vh] overflow-y-auto pr-2 max-[325px]:grid-cols-1 max-[325px]:gap-x-28">
            {Object.entries(txnDetailsToShow(txnData.data)).map(
              ([label, value]) => (
                <div key={label}>
                  <dt className="font-normal text-xl text-gray-700 dark:text-gray-200">
                    {label}
                  </dt>
                  <dd className="text-gray-900 font-normal capitalize dark:text-white text-sm">
                    {value ?? "N/A"}
                  </dd>
                </div>
              )
            )}
          </dl>
          <div className="h-[0.5px] rounded my-2 dark:bg-pink-300 bg-crypto_violet w-full" />
          <h2 className="text-lg font-bold align-middle">
            Extra Transaction Details
          </h2>
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 max-h-[35vh] overflow-y-auto pr-2 max-[325px]:grid-cols-1 max-[325px]:gap-x-28">
            {txnData?.extraDetails &&
              Object.entries(extraTxnDetailsToShow(txnData.extraDetails)).map(
                ([label, value]) => (
                  <div key={label}>
                    <dt className="font-normal text-xl text-gray-700 dark:text-gray-200">
                      {label}
                    </dt>
                    <dd className="text-gray-900 font-normal capitalize dark:text-white text-sm">
                      {value ?? "N/A"}
                    </dd>
                  </div>
                )
              )}
          </dl>
        </article>
      )}
    </section>
  );
};

export default TxnTracking;
