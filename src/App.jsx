import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ApiProvider } from "./context/ApiContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./components/About";
import ContactPage from "./components/ContactPage";
import SellBikePage from "./components/SellBikePage";
import LoginPage from "./components/LoginPage";
import BuyPage from "./pages/BuyPage";
import BuyDetail from "./pages/BuyDetail";
import Payment from "./pages/Payment";

// import API functions
import { fetchFooter, fetchAbout } from "./api/api";

// const BuyBike = () => <h1 className="text-center text-3xl mt-10">🚲 Buy Bike</h1>;
const Search = () => <h1 className="text-center text-3xl mt-10">🔍 Search</h1>;

function App() {
  const [footerData, setFooterData] = useState(null);
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    fetchFooter()
      .then(setFooterData)
      .catch((err) => console.error("Footer fetch error:", err));
  }, []);

  useEffect(() => {
    fetchAbout()
      .then(setAboutData)
      .catch((err) => console.error("About fetch error:", err));
  }, []);

  if (!footerData || !aboutData) {
    return <div className="text-center text-2xl mt-10">Loading...</div>;
  }

  const section3 = aboutData.find((sec) => sec.section === "section3");

  return (
    <ApiProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/buy/:id" element={<BuyDetail />} />
          <Route path="/payment/booking/:bookingId" element={<Payment />} />
          <Route path="/payment/product/:productId" element={<Payment />} />
          <Route
            path="/about"
            element={
              <AboutPage
                about_section1={aboutData.find((sec) => sec.section === "section1")}
                about_section2={aboutData.find((sec) => sec.section === "section2")}
                about_section3={{
                  ...section3,
                  images: section3?.images?.map((imgObj) => imgObj.image) || [],
                }}
              />
            }
          />
          <Route path="/sell" element={<SellBikePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<Search />} />
        </Routes>
        <Footer footer={footerData} />
      </Router>
    </ApiProvider>
  );
}

export default App;
