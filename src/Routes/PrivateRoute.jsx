import { Navigate, useLocation } from "react-router";
import Loading from "../Components/Common/Loading";
import useAuth from "../Hooks/useAuth";

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    console.log(user);
    if (loading) return <Loading />;

    if (!user) {
        return <Navigate to="/sign-in" state={{ from: location }} />;
    }
    return children;
};

export default PrivateRoute;



const random = Math.floor(Math.random()*9000);
console.log(random)