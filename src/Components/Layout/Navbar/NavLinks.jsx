import { NavLink } from "react-router";

const NavLinks = ({ items, isMobile = false, onLinkClick }) => (
      <ul className={`flex ${isMobile ? "flex-col gap-4" : "items-center gap-10"}`}>
            {items.map((item, index) => (
                  <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) =>
                              `transition-colors ${isActive ? "text-green-600 font-semibold" : "hover:text-green-700"}`
                        }
                        onClick={onLinkClick}
                  >
                        {item.name}
                  </NavLink>
            ))}
      </ul>
);
export default NavLinks;
