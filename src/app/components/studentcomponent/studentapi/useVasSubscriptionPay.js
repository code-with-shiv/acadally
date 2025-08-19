// import { useState } from "react";
// import axiosInstance from "../../../auth";

// export function useVasSubscriptionPay({ onSuccess, onError }) {
//   const [isApiLoader, setIsApiLoader] = useState(false);

//   const handlePayNow = async () => {
//     setIsApiLoader(true);
//     try {
//       const response = await axiosInstance.post(
//         "/studentapis/payment_create_order"
//       );
//       if (
//         response.data &&
//         response?.data?.status?.toLowerCase() === "success" &&
//         response.data.data &&
//         response.data.data.order_id &&
//         response.data.data.key_id
//       ) {
//         const orderId = response.data.data.order_id;
//         const razorpayOptions = {
//           key: response.data.data.key_id,
//           order_id: orderId,
//           amount: response.data.data.amount,
//           currency: response.data.data.currency,
//           name: response.data.data.name,
//           description: response.data.data.description,
//           handler: async function (paymentResponse) {
//             const {
//               razorpay_payment_id,
//               razorpay_order_id,
//               razorpay_signature,
//             } = paymentResponse;

//             try {
//               const verifyRes = await axiosInstance.post(
//                 "studentapis/payment_verify",
//                 {
//                   razorpay_payment_id,
//                   razorpay_order_id,
//                   razorpay_signature,
//                 }
//               );
//               setIsApiLoader(false);
//               if (
//                 verifyRes.data &&
//                 verifyRes.data.status &&
//                 verifyRes.data.status.toLowerCase() === "success"
//               ) {
//                 if (onSuccess) onSuccess(verifyRes.data);
//               } else {
//                 if (onError)
//                   onError(
//                     verifyRes.data?.message || "Payment verification failed.",
//                     "/payment_verify"
//                   );
//               }
//             } catch (err) {
//               setIsApiLoader(false);
//               if (onError)
//                 onError(
//                   err?.response?.data?.message ||
//                     err?.message ||
//                     "Payment verification error.",
//                   "/payment_verify"
//                 );
//             }
//           },
//           prefill: {
//             name: response.data.data.prefill?.name,
//             email: response.data.data.prefill?.email,
//             contact: response.data.data.prefill?.contact,
//           },
//           theme: { color: "#FF8A00" },
//           modal: {
//             ondismiss: function () {
//               setIsApiLoader(false); // Hide loader if modal is closed without payment
//             },
//           },
//         };
//         const rzp = new window.Razorpay(razorpayOptions);
//         rzp.open();
//       } else {
//         setIsApiLoader(false);
//         const apiMsg =
//           response?.data?.message ||
//           "Failed to create order. Please try again.";
//         console.error("Failed to create order. Please try again.", apiMsg);
//         if (onError)
//           onError(apiMsg, "/studentapis/payment_create_order", {});
//       }
//     } catch (error) {
//       setIsApiLoader(false);
//       const apiMsg =
//         error?.response?.data?.message ||
//         error?.message ||
//         "Error creating order. Please try again.";
//       console.error("Order creation error:", apiMsg);
//       if (onError)
//         onError(apiMsg, "/studentapis/payment_create_order", {});
//     }
//   };

//   return { handlePayNow, isApiLoader };
// }

import { useState } from "react";
import axiosInstance from "../../../auth";

export function useVasSubscriptionPay({ onSuccess, onError, onUserUpdate, getPlans, selectedPlan }) {
  const [isApiLoader, setIsApiLoader] = useState(false);

  const handlePayNow = async () => {
    setIsApiLoader(true);
    try {
      const response = await axiosInstance.post(
        "/studentapis/payment_create_order"
      );
      if (
        response.data &&
        response?.data?.status?.toLowerCase() === "success" &&
        response.data.data &&
        response.data.data.order_id &&
        response.data.data.key_id
      ) {
        const orderId = response.data.data.order_id;
        const razorpayOptions = {
          key: response.data.data.key_id,
          order_id: orderId,
          amount: response.data.data.amount,
          currency: response.data.data.currency,
          name: response.data.data.name,
          description: response.data.data.description,
          handler: async function (paymentResponse) {
            const {
              razorpay_payment_id,
              razorpay_order_id,
              razorpay_signature,
            } = paymentResponse;

            try {
              const verifyRes = await axiosInstance.post(
                "studentapis/payment_verify",
                {
                  razorpay_payment_id,
                  razorpay_order_id,
                  razorpay_signature,
                }
              );
              
              if (
                verifyRes.data &&
                verifyRes.data.status &&
                verifyRes.data.status.toLowerCase() === "success"
              ) {
                // Fetch updated user details after successful payment
                try {
                  const userResponse = await axiosInstance.get(
                    "/studentapis/fetch_user_detail"
                  );
                  if (userResponse?.data?.status?.toLowerCase() == "success") {
                    localStorage.setItem(
                      "userData",
                      JSON.stringify(userResponse.data.data)
                    );
                    if (onUserUpdate) onUserUpdate(userResponse.data.data);
                    if (getPlans) {
                      const plan = getPlans().find(
                        (p) => p.name === selectedPlan
                      );
                      if (onSuccess) onSuccess(plan);
                    } else {
                      if (onSuccess) onSuccess(verifyRes.data);
                    }
                  }
                } catch (err) {
                  console.error("Error fetching user details:", err);
                  if (onError) {
                    const apiMsg = err?.response?.data?.message || err?.message || "Error fetching user details.";
                    onError(apiMsg, "/studentapis/fetch_user_detail");
                  }
                } finally {
                  setIsApiLoader(false);
                }
              } else {
                setIsApiLoader(false);
                if (onError)
                  onError(
                    verifyRes.data?.message || "Payment verification failed.",
                    "/payment_verify"
                  );
              }
            } catch (err) {
              setIsApiLoader(false);
              if (onError)
                onError(
                  err?.response?.data?.message ||
                    err?.message ||
                    "Payment verification error.",
                  "/payment_verify"
                );
            }
          },
          prefill: {
            name: response.data.data.prefill?.name,
            email: response.data.data.prefill?.email,
            contact: response.data.data.prefill?.contact,
          },
          theme: { color: "#FF8A00" },
          modal: {
            ondismiss: function () {
              setIsApiLoader(false); // Hide loader if modal is closed without payment
            },
          },
        };
        const rzp = new window.Razorpay(razorpayOptions);
        rzp.open();
      } else {
        setIsApiLoader(false);
        const apiMsg =
          response?.data?.message ||
          "Failed to create order. Please try again.";
        console.error("Failed to create order. Please try again.", apiMsg);
        if (onError)
          onError(apiMsg, "/studentapis/payment_create_order", {});
      }
    } catch (error) {
      setIsApiLoader(false);
      const apiMsg =
        error?.response?.data?.message ||
        error?.message ||
        "Error creating order. Please try again.";
      console.error("Order creation error:", apiMsg);
      if (onError)
        onError(apiMsg, "/studentapis/payment_create_order", {});
    }
  };

  return { handlePayNow, isApiLoader };
}