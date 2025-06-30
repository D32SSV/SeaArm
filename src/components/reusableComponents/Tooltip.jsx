import { useState } from "react";

export default function CopyJsonButton({ data }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 700);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={handleCopy}
        className="p-1 px-2 border rounded text-sm hover:bg-pink-300 dark:hover:bg-crypto_violet"
      >
        Copy JSON
      </button>
      {copied && (
        <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded shadow">
          Copied!
        </div>
      )}
    </div>
  );
}
