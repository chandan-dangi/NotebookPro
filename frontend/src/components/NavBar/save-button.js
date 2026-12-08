"use client";

import { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function SaveButton({ onClick, disabled = false }) {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (loading || disabled) return;

    try {
      setLoading(true);

      if (onClick) {
        await onClick();
      } else {
        // Demo delay
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }

      setLoading(false);
      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 1800);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSave}
      disabled={disabled || loading}
      className={` sm:text[1.8rem] px-[1.5rem] min-h-[4rem] md:text[2rem] text-base font-semibold inline-flex items-center justify-center gap-[0.8rem] md:min-h-[4.8rem] md:px-[2.4rem] rounded-[1.2rem] text-[1.5rem] font-semibold transition-all duration-200 shadow-sm focus:outline-none focus:ring-[0.3rem] focus:ring-blue-200 ${
        disabled
          ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
          : saved
            ? "bg-green-600 text-white"
            : "bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-[0.1rem] hover:shadow-lg active:translate-y-0 active:scale-[0.98]"
      }
      `}
    >
      {loading ? (
        <>
          <AiOutlineLoading3Quarters className="animate-spin text-[1.8rem]" />
          Saving...
        </>
      ) : saved ? (
        <>
          <FiCheck className="text-[1.8rem]" />
          Saved
        </>
      ) : (
        "Save"
      )}
    </button>
  );
}
