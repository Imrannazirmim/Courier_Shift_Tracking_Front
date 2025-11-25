import { createBrowserRouter } from "react-router";
import Services from "../Components/Layout/Home/Services/Services";
import AuthLayout from "../Components/Layout/Root/AuthLayout.jsx";
import MainLayout from "../Components/Layout/Root/MainLayout";
import AboutUs from "../Pages/AboutUs";
import Blog from "../Pages/Blog.jsx";
import Contact from "../Pages/Contact.jsx";
import Coverage from "../Pages/Coverage.jsx";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import NotFound from "../Pages/NotFound";
import Pricing from "../Pages/Pricing.jsx";
import SignIn from "../Pages/SignIn.jsx";
import SignUp from "../Pages/SignUp.jsx";
import ForgetPassword from "../Pages/ForgetPassword.jsx";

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
]);
export default router;
