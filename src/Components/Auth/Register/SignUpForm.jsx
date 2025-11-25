import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import Divider from "../../Common/Divider";
import { Link, useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth.jsx";
import { validationRules } from "../../Utils/validationRules.jsx";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const SignUpForm = () => {
      const {
            register,
            handleSubmit,
            formState: { errors },
            reset,
      } = useForm();
      const { registerUser, signInWithGoogle, setError } = useAuth();
      const navigate = useNavigate();
      const [isLoading, setIsLoading] = useState(false);

      //show toast

      const showToast = (message, type = "success", id = null) => {
            if (type === "success") toast.success(message, { id, duration: 4000 });
            else toast.error(message, { id, duration: 4000 });
      };

      const uploadImage = async (file) => {
            const formData = new FormData();
            formData.append("image", file);
            const IMAGE_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_HOST_KEY}`;
            const response = await axios.post(IMAGE_API_URL, formData);
            return response.data.data.display_url;
      };

      const handleRegister = async (data) => {
            setIsLoading(true);
            setError(null);
            const loadingToast = toast.loading("Creating your account...");
            try {
                  const photoURL = data.photo && data.photo.length > 0 ? await uploadImage(data.photo[0]) : "";
                  await registerUser(data.email, data.password, data.name, photoURL);
                  showToast("Account created successfully! Welcome aboard 🎉", "success", loadingToast);
                  reset();
                  navigate("/");
            } catch (err) {
                  showToast(err.message, "error", loadingToast);
            } finally {
                  setIsLoading(false);
            }
      };

      const handleGoogleSignIn = async (e) => {
            e.preventDefault();
            setIsLoading(true);
            const loadingToast = toast.loading("Signing in with Google...");
            try {
                  await signInWithGoogle();
                  showToast("Signed in successfully! Welcome 🎉", "success", loadingToast);

                  navigate("/");
            } catch (err) {
                  showToast(err.message, "error", loadingToast);
            } finally {
                  setIsLoading(false);
            }
      };

      return (
            <>
                  <form onSubmit={handleSubmit(handleRegister)} className="space-y-6">
                        {errors.global && (
                              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                                    {errors.global.message}
                              </div>
                        )}

                        <div>
                              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Name
                              </label>
                              <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    {...register("name", validationRules.name)}
                                    placeholder="Name"
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                              />
                              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                        </div>

                        <div>
                              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email
                              </label>
                              <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    {...register("email", validationRules.email)}
                                    placeholder="Email"
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                              />
                              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                        </div>

                        <div>
                              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                              </label>
                              <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    {...register("password", validationRules.password)}
                                    placeholder="Password"
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                              />
                              {errors.password && (
                                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                              )}
                        </div>

                        <div>
                              <label htmlFor="photo" className="block text-sm font-medium text-gray-700 mb-2">
                                    Profile Photo
                              </label>
                              <input
                                    type="file"
                                    name="photo"
                                    id="photo"
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    {...register("photo", validationRules.photo)}
                                    placeholder="photo"
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                              />
                              {errors.photo && <p className="text-red-500 text-sm mt-1">{errors.photo.message}</p>}
                        </div>

                        <button
                              type="submit"
                              disabled={isLoading}
                              className="w-full bg-[#c4dc5f] hover:bg-[#b5cc50] text-black font-medium py-3 rounded-lg transition-colors"
                        >
                              {isLoading ? "Creating..." : "Register"}
                        </button>

                        <p className="text-center text-sm text-gray-600">
                              Already have an account?{" "}
                              <Link to="/sign-in" className="text-gray-800 hover:underline font-medium">
                                    Login
                              </Link>
                        </p>
                        <Divider />
                        <button
                              type="button"
                              disabled={isLoading}
                              onClick={handleGoogleSignIn}
                              className="w-full flex items-center justify-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 rounded-lg transition-colors"
                        >
                              <FcGoogle className="text-xl" />
                              {isLoading ? "Creating..." : "Register with Google"}
                        </button>
                  </form>
                  <Toaster />
            </>
      );
};
export default SignUpForm;
