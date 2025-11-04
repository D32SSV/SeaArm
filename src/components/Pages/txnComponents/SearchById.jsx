import React, { useState } from "react";
import { getTxnById } from "../../../api/txnApi";
import { useAuthData } from "../../../hooks/useAuthData";
import {
  extraTxnDetailsToShow,
  txnDetailsToShow,
} from "../../../utils/txnDetailsToShow";
import CopyJsonButton from "../../reusableComponents/Tooltip";
import flattenJson from "../../../utils/flattenJSON";
import Loader from "../../reusableComponents/Loader";

const SearchById = () => {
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
  // console.log("THIS IS IT>>>", txnDetailsToShow(txnData));
  return (
    <section className="px-2 py-2">
      <h1 className="text-2xl font-semibold inverseTheme">
        Search Transaction
      </h1>

      <form
        onSubmit={handleSearch}
        className="mb-2 max-w-[75vw] md:max-w-[38vw]"
        aria-labelledby="txn-form"
      >
        <label
          htmlFor="txnId"
          className="block text-sm font-medium my-1 inverseTheme"
        >
          Transaction ID
        </label>
        <div className="flex flex-col md:flex-row items-start justify-center gap-2">
          <input
            type="text"
            id="txnId"
            name="txnId"
            value={txnId}
            onChange={(e) => setTxnId(e.target.value)}
            className="w-full px-4 py-2 border rounded-md  focus:outline-none focus:ring-0 focus:border-none bg-rose-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 border-rose-600 placeholder:text-rose-500"
            required
            aria-required="true"
            aria-describedby="txnId-desc"
            placeholder="Enter a valid transaction ID to search."
          />

          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2 w-max inverseBtn rounded hover:bg-rose-300 dark:hover:bg-fuchsia-400  focus:outline-none focus:ring-0 focus:border-none disabled:opacity-50"
          >
            {isLoading ? <Loader /> : "Search"}
          </button>
        </div>
      </form>

      {error && (
        <div className="text-red-600 font-medium" role="alert">
          {error}
        </div>
      )}

      {txnData && (
        <article className="border px-[5px] py-4 rounded-md shadow-sm inverseTheme max-h-max break-words">
          <div className="flex flex-col mm:flex-row gap-4 items-start justify-center w-max mb-4">
            <h2 className="text-lg font-bold align-middle">
              Transaction Details
            </h2>
            <CopyJsonButton data={flattenJson(txnData)} />
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 max-[325px]:grid-cols-1 max-[325px]:gap-x-28 ">
            {Object.entries(txnDetailsToShow(txnData)).map(([label, value]) => (
              <div key={label}>
                <dt className="font-normal text-xl text-gray-700 dark:text-gray-200">
                  {label}
                </dt>
                <dd className="text-gray-900 font-normal capitalize dark:text-white text-sm">
                  {value ?? "N/A"}
                </dd>
              </div>
            ))}
          </dl>

          <div className="h-[0.5px] rounded my-2 dark:bg-rose-300 bg-crypto_violet w-full" />

          <h2 className="text-lg font-bold align-middle">
            Extra Transaction Details
          </h2>

          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 max-[325px]:grid-cols-1 max-[325px]:gap-x-28">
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

export default SearchById;
