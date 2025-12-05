import useAuth from "../Hooks/useAuth";
import UseAxiosSecure from "../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import Swal from "sweetalert2";

const MyParcels = () => {
    const { user } = useAuth();
    const axiosSecure = UseAxiosSecure();

    const {
        data: parcels = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["my-parcels", user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user.email}`);
            return res.data;
        },
    });

    const handleParcelRemove = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to delete this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        });

        if (!confirm.isConfirmed) return;

        try {
            const res = await axiosSecure.delete(`/parcels/${id}`);

            if (res.data.deletedCount > 0) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Parcel removed successfully.",
                    icon: "success",
                });

                await refetch();
            }
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: `Failed to delete parcel.${error}`,
                icon: "error",
            });
        }
    };

    const handlePayment = async(parcel)=>{
        console.log(parcel);
        
        const paymentInfo = {
            cost: parcel.cost,
            parcelId: parcel._id,
            senderEmail: parcel.senderEmail,
            parcelName: parcel.parcelName
        }
        const res = await axiosSecure.post(`/payment-checkout-session`,paymentInfo);
        console.log(res.data.url)
        window.location.href = res.data.url

    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-10">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }
    if (isError) {
        return (
            <div className="text-center text-red-500 py-10">
                <h2 className="text-xl font-bold">Failed to load parcels 😢</h2>
                <p>{error?.message}</p>
            </div>
        );
    }
    return (
        <div>
            <h2>Total Parcels {parcels.length}</h2>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Name</th>
                            <th>Parcel Name</th>
                            <th>Email</th>
                            <th>Cost</th>
                            <th>Payment</th>
                            <th>Delivery Status</th>
                            <th>Number</th>
                            <th>Weight</th>
                            <th>Address</th>
                            <th>Time</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {parcels?.map((parcel, index) => (
                            <tr key={parcel._id}>
                                <th>{index + 1}</th>
                                <td>{parcel.senderName}</td>
                                <td>{parcel.parcelName}</td>
                                <td>{parcel.senderEmail}</td>
                                <td>{parcel.cost}</td>
                                <td>
                                    {parcel.paymentStatus === "paid" ? (
                                        <span className="btn bg-success btn-sm">Paid</span>
                                    ) : (
                                        <button
                                            onClick={()=>handlePayment(parcel)}
                                            className="btn btn-primary btn-sm"
                                        >
                                            Pay
                                        </button>
                                    )}
                                </td>
                                <td>{parcel.deliveryStatus}</td>
                                <td>{parcel.senderNumber}</td>
                                <td>{parcel.parcelWeight}</td>
                                <td>{parcel.senderAddress}</td>
                                <td>{new Date(parcel.createdAt).toLocaleDateString("en-GB")}</td>
                                <td>
                                    <button className="btn btn-square">
                                        <FiEdit />
                                    </button>
                                    <button className="btn btn-square">
                                        <MdOutlineRemoveRedEye />
                                    </button>
                                    <button onClick={() => handleParcelRemove(parcel._id)} className="btn btn-square">
                                        <FaRegTrashAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyParcels;
