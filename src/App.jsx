import Banner from "./components/Banner";
import BlogGrid from "./components/BlogCard";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Popup from "./components/Popup";

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Header/>
      <BlogGrid/>
      <Faq/>
      <Footer/>
      <Banner/>
      <Popup/>
    </div>
  );
}

export default App;
