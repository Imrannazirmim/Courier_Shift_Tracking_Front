import { TfiAlignRight, TfiClose } from "react-icons/tfi";

const MobileMenuToggle = ({ isOpen, onClick }) => (
    <button
        className="text-xl font-semibold cursor-pointer lg:hidden"
        onClick={onClick}
        aria-label="Toggle menu"
    >
        {isOpen ? <TfiClose /> : <TfiAlignRight />}
    </button>
);
export default MobileMenuToggle;
