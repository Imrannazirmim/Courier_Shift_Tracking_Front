import { Outlet } from "react-router";
import authImage from "../../../assets/authImage.png";
import AuthLogo from "../../Common/AuthLogo";

const AuthLayout = () => {
    return (
        <div className="container mx-auto flex flex-col gap-4  pt-16">
            <AuthLogo />
            <main className="flex">
                <div className="flex-1 ">
                    <Outlet />
                </div>
                <div className="flex-1 flex items-center justify-center  bg-[#fafdf0]">
                    <img src={authImage} alt="auth image" className="w-full object-cover" />
                </div>
            </main>
        </div>
    );
};
export default AuthLayout;
