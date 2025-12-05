import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth.jsx";
import Divider from "../../Common/Divider";
import RegisterLink from "./RegisterLink.jsx";

const SignForm = () => {
    const { signInUser, signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        // formState: { errors },
    } = useForm();

    const handleSignForm = async (data) => {
        try {
            const userIdentify = await signInUser(data.email, data.password);
            console.log(userIdentify);
            toast.success("login successfull");
            setTimeout(() => {
                navigate("/");
            }, 2000);
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await signInWithGoogle();
            toast.success("google login successfull");
            setTimeout(() => {
                navigate("/");
            }, 2000);
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit(handleSignForm)} className="space-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        {...register("email", {
                            required: true,
                            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        })}
                        placeholder="Email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        {...register("password", {
                            required: true,
                            pattern:
                                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
                        })}
                        placeholder="Password"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                    />
                </div>

                <div className="text-left">
                    <Link
                        to="/forget-password"
                        className="text-sm text-gray-600 hover:text-gray-800 underline"
                    >
                        Forget Password?
                    </Link>
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#c4dc5f] hover:bg-[#b5cc50] text-black font-medium py-3 rounded-lg transition-colors"
                >
                    Login
                </button>

                <RegisterLink />
                <Divider />
                <button
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center justify-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 rounded-lg transition-colors"
                >
                    <FcGoogle className="text-xl" />
                    Login with google
                </button>
            </form>
            <Toaster />
        </>
    );
};
export default SignForm;
