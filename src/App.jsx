import Header from "./Components/Layout/Header";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import About from "./Pages/About";
import Shop from "./Pages/Shop";
import Membership from "./Pages/Membership";
import BookACourt from "./Pages/BookACourt";
import Footer from "./Components/Layout/Footer";
import Contact from "./Pages/Contact";
import Events from "./Pages/Events";
import Home from "./Pages/Home";
import CheckoutPage from "./Pages/CheckoutPage";
import TermsAndConditions from "./Pages/TermsAndConditions";
import PaymentS from "./Pages/PaymentSucess";
import PaymentFailed from "./Pages/PaymentFailed";
import { useEffect } from "react";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top instantly when route changes
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component doesn't render anything
};

const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-[#FFFAEB]">
        <ScrollToTop />
        <Header />
        <Routes>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />}></Route>
          <Route path="/about-us" element={<About />}></Route>
          <Route path="/events" element={<Events />}></Route>
          <Route path="/shop" element={<Shop />}></Route>
          <Route path="/membership-program" element={<Membership />}></Route>
          <Route path="/book-a-court" element={<BookACourt />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment-success" element={<PaymentS />} />
          <Route path="/payment-failed" element={<PaymentFailed />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
