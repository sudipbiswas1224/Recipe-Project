import React from "react";
import Mainroutes from "./routes/Mainroutes";
import Navbar from "./components/Navbar";
import { Bounce, toast, ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div className="bg-gray-800 text-white min-h-dvh w-full font-thin">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-6">
        <Navbar />
        <Mainroutes />
      </div>
    </div>
  );
};

export default App;
