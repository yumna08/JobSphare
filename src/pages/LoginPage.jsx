import React from "react";
import { Mail, Lock, Eye } from "lucide-react";
import { FaGoogle, FaGithub, FaLinkedinIn, FaApple } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import login from "../assets/login.svg";

const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]"
      >
        <div className="flex-1 flex items-center justify-center bg-white p-12">
          <motion.img
            src={login}
            alt="login illustration"
            className="w-96 max-w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>

        <div className="flex-1 p-8 md:p-16 flex flex-col justify-center">

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              Welcome Back
            </h2>
            <p className="text-slate-500">
              Log in to continue your career journey.
            </p>
          </div>

          <form className="space-y-6">

            <div>
              <label className="block text-sm font-bold text-slate-800 mb-2">
                Email Address
              </label>

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />

                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-600 focus:bg-white transition-all text-slate-800 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-800">
                Password
              </label>

              <div className="relative group mt-2">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />

                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-600 focus:bg-white transition-all text-slate-800 font-medium"
                />

                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 active:scale-95"
            >
              Sign In
            </button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>

              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-4 text-slate-400 font-bold">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-6">

              <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                <FaGoogle className="text-red-500 text-lg" />
              </button>

              <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                <FaGithub className="text-black text-lg" />
              </button>

              <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                <FaLinkedinIn className="text-blue-600 text-lg" />
              </button>

              <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:bg-slate-50 transition">
                <FaApple className="text-black text-lg" />
              </button>

            </div>

          </form>

          <p className="mt-10 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-bold hover:underline">
              Sign Up
            </Link>
          </p>

        </div>

      </motion.div>
    </div>
  );
};

export default LoginPage;