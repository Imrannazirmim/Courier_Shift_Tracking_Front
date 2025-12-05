import { createBrowserRouter } from "react-router";
import Services from "../Components/Layout/Home/Services/Services";
import AuthLayout from "../Components/Layout/Root/AuthLayout.jsx";
import MainLayout from "../Components/Layout/Root/MainLayout";
import AboutUs from "../Pages/AboutUs";
import Blog from "../Pages/Blog.jsx";
import Contact from "../Pages/Contact.jsx";
import Coverage from "../Pages/Coverage.jsx";
import Dashboard from "../Pages/Dashboard.jsx";
import ErrorPage from "../Pages/ErrorPage";
import ForgetPassword from "../Pages/ForgetPassword.jsx";
import Home from "../Pages/Home";
import NotFound from "../Pages/NotFound";
import Pricing from "../Pages/Pricing.jsx";
import SendParcel from "../Pages/SendParcel.jsx";
import SignIn from "../Pages/SignIn.jsx";
import SignUp from "../Pages/SignUp.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import MyParcels from "../Pages/MyParcels.jsx";
import Payment from "../Pages/Payment.jsx";
import PaymentSuccess from "../Pages/PaymentSuccess.jsx";
import PaymentCancelled from "../Pages/PaymentCancelled.jsx";
import PaymentHistory from "../Pages/PaymentHistory.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "services",
                element: <Services />,
            },
            {
                path: "coverage",
                element: <Coverage />,
                loader: async () => await fetch("./data/warehouses.json"),
            },
            {
                path: "about",
                element: <AboutUs />,
            },
            {
                path: "pricing",
                element: <Pricing />,
            },
            {
                path: "blog",
                element: <Blog />,
            },
            {
                path: "contact",
                element: <Contact />,
            },
            {
                path: "send-parcel",
                element: <SendParcel />,
                loader: async () => await fetch("./data/warehouses.json"),
            },

            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
    {
        path: "/",
        element: <AuthLayout />,
        children: [
            {
                path: "sign-in",
                element: <SignIn />,
            },
            {
                path: "sign-up",
                element: <SignUp />,
            },
            {
                path: "forget-password",
                element: <ForgetPassword />,
            },
        ],
    },
    {
        path: "dashboard",
        element: (
            <PrivateRoute>
                <Dashboard />
            </PrivateRoute>
        ),
        children: [
            {
                path: 'my-parcels',
                element: <MyParcels/>
            },
            {
                path: 'payment/:parcelId',
                element: <Payment/>
            },
            {
                path:'payment-success',
                element: <PaymentSuccess/>
            },
            {
                path: 'payment-cancelled',
                element: <PaymentCancelled/>
            },
            {
                path: 'payment-history',
                element: <PaymentHistory/>
            }
        ]
    },
]);
export default router;
