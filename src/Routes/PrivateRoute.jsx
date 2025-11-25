import { Navigate, useLocation } from "react-router";
import Loading from "../Components/Common/Loading";
import useAuth from "../Hooks/useAuth";

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/sign-in" state={{ from: location }} />;
    }
    if (loading) return <Loading />;
    return children;
};

export default PrivateRoute;
