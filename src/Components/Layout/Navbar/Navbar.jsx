import { useState } from "react";
import logo from "../../../assets/logo.png";
import AuthButtons from "./AuthButtons";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import MobileMenuToggle from "./MobileMenuToggle";
import NavLinks from "./NavLinks";

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "coverage", path: "/coverage" },
        { name: "About Us", path: "/about" },
        { name: "Pricing", path: "/pricing" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" },
        { name: "rider", path: "/rider" },
        { name: "Track Parcel", path: "track-parcel" },
        { name: "Send Parcel", path: "send-parcel" },
    ];

    return (
        <header className="w-full relative overflow-hidden">
            <nav className="flex justify-between flex-wrap  items-center my-4 mx-2 lg:mx-6 py-4 px-6 bg-white text-slate-700 rounded-2xl">
                <Logo logoUrl={logo} />

                {/* Desktop Navigation */}
                <div className="hidden lg:block">
                    <NavLinks items={navItems} />
                </div>

                {/* Desktop Auth Buttons */}
                <div className="hidden lg:block">
                    <AuthButtons />
                </div>

                {/* Mobile Menu Toggle */}
                <MobileMenuToggle isOpen={showMenu} onClick={() => setShowMenu(!showMenu)} />
            </nav>

            {/* Mobile Menu */}
            <MobileMenu isOpen={showMenu} navItems={navItems} onClose={() => setShowMenu(false)} />

            {/* Overlay */}
            {showMenu && (
                <div
                    className="fixed  inset-0 bg-gray-900 bg-opacity-30 lg:hidden z-40"
                    onClick={() => setShowMenu(false)}
                />
            )}
        </header>
    );
};
export default Navbar;
