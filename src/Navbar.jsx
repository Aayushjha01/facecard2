import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-rose-300 py-5">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        
        {/* Brand */}
        <h1 className="text-2xl font-bold text-red-500">
          Brand
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-white text-xl">
          <li className="hover:text-red-500 transition cursor-pointer">Home</li>
          <li className="hover:text-red-500 transition cursor-pointer">About</li>
          <li className="hover:text-red-500 transition cursor-pointer">Contact Us</li>
        </ul>

        {/* Join Button */}
        <button className="hidden md:block bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600 transition">
          Join Us
        </button>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-rose-200 px-6 py-5 space-y-4 text-lg"
          >
            <p className="hover:text-red-500 cursor-pointer">Home</p>
            <p className="hover:text-red-500 cursor-pointer">About</p>
            <p className="hover:text-red-500 cursor-pointer">Contact Us</p>
            <button className="bg-red-500 text-white px-4 py-2 rounded-lg w-full">
              Join Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}