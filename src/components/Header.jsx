import React from "react";
import { Search, MapPin, Bell } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.svg";
import home from "../assets/home.svg";


const Navbar = () => {
  const location = useLocation();
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

  if (isAuthPage) return null;

  return (
    <nav className="sticky top-0 z-50 px-12 py-5 flex items-center justify-between bg-white border-b border-slate-100">
      <Link to="/" className="flex items-center">
        <img src={logo} alt="JobSphere" className="h-12 w-auto" />
      </Link>

      <div className="hidden lg:flex items-center gap-10 text-slate-600 font-semibold tracking-tight">
        <Link
          to="/"
          className={`pb-1 transition-all ${location.pathname === "/"
            ? "text-blue-600 border-b-2 border-blue-600"
            : "hover:text-blue-600"
            }`}
        >
          Job Search
        </Link>
        <Link to="#" className="hover:text-blue-600 transition-colors">
          My Applications
        </Link>
        <Link to="#" className="hover:text-blue-600 transition-colors">
          Companies
        </Link>
        <Link to="#" className="hover:text-blue-600 transition-colors">
          Contact Us
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/login"
          className="px-8 py-3 bg-[#0034D1] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all font-inter uppercase tracking-wide"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-8 py-3 border-2 border-slate-200 text-slate-800 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all font-inter uppercase tracking-wide"
        >
          Sign In
        </Link>
      </div>
    </nav>
  );
};

const Hero = () => {
  const location = useLocation();
  if (location.pathname !== "/") return null;

  return (
    <section className="relative bg-[#0034D1] min-h-[500px] flex items-center px-12 lg:px-24 overflow-hidden py-20">

      <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 skew-x-[-15deg] origin-top translate-x-20" />
      <img src={home} alt="" className="absolute top-0 right-0"
        style={{
          width: "600px",
          height: "500px",
          objectFit: "cover",
          objectPosition: "left",
        }}
      />


      <div className="absolute right-[-5%] top-[10%] bottom-[10%] w-[45%] hidden lg:block overflow-visible" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 items-center gap-12 relative z-10">
        <div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white mb-6 leading-tight font-inter">
            Find Your Dream <br /> Job with <span className="text-white">Ease</span>
          </h1>
          <p className="text-blue-100 text-lg lg:text-xl mb-12 max-w-lg font-medium opacity-90">
            Search, Apply, and Track Job Applications <br /> All in One Place
          </p>

          <div className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl border border-slate-100">
            <div className="flex-[1.5] flex items-center gap-3 px-5 py-4">
              <Search className="text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Job title, Keywords, or Company name"
                className="w-full outline-none text-slate-800 placeholder:text-slate-400 font-bold text-sm"
              />
            </div>
            <div className="w-[1px] bg-slate-100 hidden md:block my-3" />
            <div className="flex-1 flex items-center gap-3 px-5 py-4">
              <MapPin className="text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Location"
                className="w-full outline-none text-slate-800 placeholder:text-slate-400 font-bold text-sm"
              />
            </div>
            <button className="bg-[#0034D1] hover:bg-blue-800 text-white px-12 py-4 rounded-xl font-extrabold transition-all shadow-lg active:scale-95 uppercase text-xs tracking-wider">
              Search
            </button>
          </div>
        </div>


      </div>
    </section>
  );
};

export { Navbar, Hero };