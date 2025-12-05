import { FaLinkedin, FaFacebookF, FaYoutube } from "react-icons/fa";
import { BsX } from "react-icons/bs";
import logo from "../../../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-black  mx-6 text-white rounded-xl mt-10 p-8">
      <div className="max-w-6xl mx-auto text-center">
        {/* Logo */}
        <div className="mb-4 flex items-center justify-center">
          <img src={logo} alt="" />
          <h1 className="text-2xl font-bold -ms-2 text-lime-500">ZapShift</h1>
        </div>

        {/* Description */}
        <p className="text-gray-300 mb-6 text-sm">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>

        {/* Navigation */}
        <div className="flex justify-center gap-6 mb-6 text-gray-400">
          <a href="#services" className="hover:text-white transition">
            Services
          </a>
          <a href="#coverage" className="hover:text-white transition">
            Coverage
          </a>
          <a href="#about" className="hover:text-white transition">
            About Us
          </a>
          <a href="#pricing" className="hover:text-white transition">
            Pricing
          </a>
          <a href="#blog" className="hover:text-white transition">
            Blog
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-4">
          <a
            href="https://linkedin.com"
            className="bg-blue-700 p-2 rounded-full hover:opacity-80 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://x.com"
            className="bg-gray-500 p-2 rounded-full hover:opacity-80 transition"
          >
            <BsX />
          </a>
          <a
            href="https://facebook.com"
            className="bg-blue-600 p-2 rounded-full hover:opacity-80 transition"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://youtube.com"
            className="bg-red-600 p-2 rounded-full hover:opacity-80 transition"
          >
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
}
