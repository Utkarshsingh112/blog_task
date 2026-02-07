import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    "Solved Cases",
    "Stay Fraud Free",
    "Blogs",
    "Arbitration",
  ];

  return (
    <nav className="w-full flex justify-center  relative z-50">
      <div className="w-[95%] max-w-6xl bg-[#1f2a3a] text-white rounded-full px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="bg-orange-500 text-white font-bold px-4 py-2 rounded-md">
          ASEEM JUNEJA
        </div>
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {navLinks.map((item) => (
            <li key={item} className="hover:text-orange-400 cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-full text-sm font-semibold">
            Proofs
          </button>
        </div>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <div className="absolute right-4 top-16 bg-[#0f172a] text-white w-56 rounded-lg shadow-lg md:hidden z-50">
          <ul className="flex flex-col">
            {navLinks.map((item) => (
              <li
                key={item}
                className="px-4 py-3 border-b border-gray-700 hover:bg-gray-800 cursor-pointer"
              >
                {item}
              </li>
            ))}
            <li className="px-4 py-3">
              <button className="w-full bg-red-500 py-2 rounded-md font-semibold">
                Proofs
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
