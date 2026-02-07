import { useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

export default function Header() {
  const [openFilter, setOpenFilter] = useState(false);
  const [search, setSearch] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [hide, setHide] = useState(false);

  const filters = ["Newest to Oldest", "Oldest to Newest", "A to Z", "Z to A"];
  const placeholders = [
    "Ponzi Scams",
    "Color Trading Scam",
    "Forex Trading Scam",
    "XPO.ru Funds",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) =>
        prev === placeholders.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.getElementById("footer");
      if (!footer) return;

      const footerTop = footer.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;

      if (footerTop < screenHeight) {
        setHide(true);
      } else {
        setHide(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className={`w-full flex flex-col items-center px-4 bg-black sticky top-0 z-40 transition-transform duration-300 ${
        hide ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="py-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
          Latest Blogs & <span className="text-red-500">Updates!</span>
        </h1>

        <div className="mt-6 w-full max-w-xl relative mx-auto">
          <div className="flex items-center bg-gray-300 rounded-lg px-4 py-3">
            <Search className="text-gray-700" size={20} />

            <input
              type="text"
              placeholder={`Search for "${placeholders[placeholderIndex]}"`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none w-full px-3 text-black"
            />

            <button onClick={() => setOpenFilter(!openFilter)}>
              <SlidersHorizontal className="text-black" size={20} />
            </button>
          </div>

          {openFilter && (
            <div className="absolute right-0 mt-2 w-56 bg-[#0f172a] text-white rounded-lg shadow-lg z-50">
              {filters.map((item) => (
                <div
                  key={item}
                  onClick={() => setOpenFilter(false)}
                  className="px-4 py-3 hover:bg-gray-800 cursor-pointer text-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
