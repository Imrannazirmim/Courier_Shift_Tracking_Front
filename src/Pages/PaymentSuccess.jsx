import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import UseAxiosSecure from "../Hooks/useAxiosSecure";

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const [paymentInfo, setPaymentInfo] = useState({});
    const sessionId = searchParams.get("session_id");
    const axiosSecure = UseAxiosSecure();

    useEffect(() => {
        if (sessionId) {
            axiosSecure.patch(`/payment-success?session_id=${sessionId}`).then((res) => {
                console.log(res.data);
                setPaymentInfo({
                    transactionId: res.data.transactionId,
                    trackingId: res.data.trackingId,
                });
            });
        }
    }, [sessionId, axiosSecure]);

    return (
        <div>
            <h2>Payment Successfull</h2>
            <span>{paymentInfo.transactionId}</span>
            <p>{paymentInfo.trackingId}</p>
        </div>
    );
};

export default PaymentSuccess;
