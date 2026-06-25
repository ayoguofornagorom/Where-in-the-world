import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CountryDetails from "./pages/CountryDetails";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* :name is a URL parameter - countryDetails will read it to know which country to display */}
          <Route path="/country/:name" element={<CountryDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
