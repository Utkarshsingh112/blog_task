import { Send } from "lucide-react";

export default function Banner() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50">
      <div className="bg-[#1f2a3a] rounded-full px-4 py-3 flex items-center justify-between shadow-lg border border-gray-700">

        <div className="flex items-center gap-3 text-white font-medium text-sm md:text-base">
          <span className="text-yellow-400 text-lg">⭐</span>
          <span>
            Have You Been Scammed? <span className="font-semibold">Report now !!</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Enter your Mobile Number"
            className="bg-[#0b1220] text-white px-4 py-2 rounded-full outline-none w-40 md:w-64 text-sm"
          />

          <button className="bg-red-500 hover:bg-red-600 p-3 rounded-full">
            <Send size={18} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
