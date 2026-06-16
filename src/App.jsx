import {
  BrowserRouter,  Routes,  Route,} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Users from "./pages/Users";
import UserDetail from "./pages/UserDetail";

function App() {
  return (
    <>
      <Navbar />
      <Footer />
    </>
  );
}

export default App;