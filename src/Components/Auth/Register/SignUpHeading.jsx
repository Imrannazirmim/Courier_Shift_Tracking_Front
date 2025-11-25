import { FiUser, FiUserPlus } from "react-icons/fi";

const SignUpHeading = () => {
    return (
        <>
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">Create an Account</h1>
                <p className="text-gray-600">Register with ZapShift</p>
            </div>

            <div className="mb-6 flex justify-center">
                <div className="relative">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <FiUser type="file" className="text-3xl text-gray-400" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#c4dc5f] rounded-full flex items-center justify-center">
                        <FiUserPlus className="text-sm text-black" />
                    </div>
                </div>
            </div>
        </>
    );
};
export default SignUpHeading;
