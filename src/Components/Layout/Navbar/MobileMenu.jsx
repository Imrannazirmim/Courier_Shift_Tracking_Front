import {TfiClose} from "react-icons/tfi";
import AuthButtons from "./AuthButtons";
import NavLinks from "./NavLinks";

const MobileMenu = ({isOpen, navItems, onClose}) => (
        <div
                className={`
      fixed top-24 left-0 w-64 bg-white shadow-lg rounded-r-xl z-50
      transform transition-transform duration-300 ease-in-out
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      lg:hidden
    `}
        >
            <div className="flex justify-between items-center p-4 border-b border-gray-300">
                <span className="text-xl font-semibold">ZapShift</span>
                <button
                        className="text-xl font-semibold"
                        onClick={onClose}
                        aria-label="Close menu"
                >
                    <TfiClose className="cursor-pointer font-semibold text-orange-600"/>
                </button>
            </div>

            <div className="p-4">
                <NavLinks items={navItems} isMobile={true} onLinkClick={onClose}/>
            </div>

            <div className="p-4 border-t border-gray-300">
                <AuthButtons isMobile={true}/>
            </div>
        </div>
);
export default MobileMenu;
