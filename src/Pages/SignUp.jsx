import SignUpForm from "../Components/Auth/Register/SignUpForm";
import SignUpHeading from "../Components/Auth/Register/SignUpHeading";

const SignUp = () => {
    return (
        <div className="max-w-md mx-auto px-8 py-12">
            <SignUpHeading />
            <SignUpForm />
        </div>
    );
};

export default SignUp;
