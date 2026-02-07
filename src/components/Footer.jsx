export default function Footer() {
  return (
    <footer 
    id="footer"
    className="w-full mt-24 border-t border-gray-800 bg-black text-white">
      
      <div className="max-w-6xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-3">
        
        <div>
          <div className="bg-orange-500 text-white font-bold px-4 py-2 inline-block rounded-md">
            ASEEM JUNEJA
          </div>

          <p className="text-gray-400 mt-6 leading-relaxed">
            We’re here to make the internet a safer place for everyone. 
            Fraud-Free helps you detect, prevent, and recover from scams 
            — so you can browse, shop, and connect with peace of mind.
          </p>
        </div>

        <div className="md:mx-auto">
          <h3 className="text-red-500 font-semibold mb-4 text-lg">
            Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-red-500 cursor-pointer">Home</li>
            <li className="hover:text-red-500 cursor-pointer">About</li>
            <li className="hover:text-red-500 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-red-500 cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-red-500 cursor-pointer">Refund Policy</li>
            <li className="hover:text-red-500 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        <div className="md:text-right">
          <h3 className="text-red-500 font-semibold mb-4 text-lg">
            Address
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Sebiz Infotech, Sector 67, Sahibzada  
            Ajit Singh Nagar, Punjab 160062, India
          </p>

          <h4 className="text-red-500 font-semibold mt-6">
            Did You Get Scammed?
          </h4>
        </div>

      </div>
      <div className="border-t border-gray-800 text-center py-5 text-gray-500 text-sm">
        © 2025 Powered by A Digital Blogger
      </div>
    </footer>
  );
}
