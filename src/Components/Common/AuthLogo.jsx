import authLogoImage from "../../assets/logo.png";

const AuthLogo = () => (
    <div className="flex items-center">
        <img className="w-16" src={authLogoImage} alt="AuthLogo" />
        <span className="-ms-5 text-xl font-semibold">ZapShift</span>
    </div>
);
export default AuthLogo;
