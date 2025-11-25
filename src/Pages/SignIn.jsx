import SignForm from "../Components/Auth/Sign/SignForm";
import SignHeading from "../Components/Auth/Sign/SignHeading";

const SignIn = () => {
    return (
        <div className="max-w-md mx-auto px-8 py-12">
            <SignHeading />
            <SignForm />
        </div>
    );
};

export default SignIn;
