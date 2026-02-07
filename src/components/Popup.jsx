import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function Popup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);

    setTimeout(() => {
      setOpen(true);
    }, 10000);
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-[#1f1f1f] w-[90vw] max-w-md rounded-2xl p-6 shadow-xl border border-gray-700">

        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-red-500"
        >
          <X size={20} />
        </button>

        <h2 className="text-white text-xl font-semibold">
          Have you been <span className="text-red-500">Scammed?</span>
        </h2>

        <p className="text-gray-400 mt-2 text-sm">
          Don't worry, we are here to get your voice heard.
        </p>

        <input
          type="text"
          placeholder="Enter your mobile number"
          className="mt-5 w-full bg-[#2a2a2a] text-white px-4 py-3 rounded-full outline-none"
        />

        <button className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-full font-semibold">
          Connect with Us!
        </button>
      </div>
    </div>
  );
}
