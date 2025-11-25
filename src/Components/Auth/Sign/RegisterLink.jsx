import {Link} from "react-router";


const RegisterLink = () => {
    return (
            <>
                <p className="text-center text-sm text-gray-600">
                    Don't have any account?{" "}
                    <Link to="/sign-up" className="text-gray-800 hover:underline font-medium">
                        Register
                    </Link>
                </p>
            </>
    );
};
export default RegisterLink;
