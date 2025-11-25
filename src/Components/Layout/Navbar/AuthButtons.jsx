import { useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth";

const AuthButtons = ({ isMobile = false }) => {
    const { user, logOut } = useAuth();
    const navigate = useNavigate();
    return (
        <div className={`flex ${isMobile ? "flex-col" : ""} gap-4`}>
            {user ? (
                <button onClick={logOut} className="nav_btn bg-[#CAEB66] hover:bg-[#b7e334]">
                    Logout
                </button>
            ) : (
                <>
                    <button
                        onClick={() => navigate("/sign-in")}
                        className="nav_btn hover:bg-gray-100"
                    >
                        Sign In
                    </button>
                    <button
                        onClick={() => navigate("/sign-up")}
                        className="nav_btn  bg-[#CAEB66] hover:bg-[#b7e334] "
                    >
                        Register
                    </button>
                </>
            )}
        </div>
    );
};
export default AuthButtons;
