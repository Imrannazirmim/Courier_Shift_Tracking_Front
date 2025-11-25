const Logo = ({ logoUrl }) => (
      <div className="flex items-center">
            <img className="w-10" src={logoUrl} alt="logo" />
            <span className="-ms-4 text-xl font-semibold">ZapShift</span>
      </div>
);
export default Logo;
