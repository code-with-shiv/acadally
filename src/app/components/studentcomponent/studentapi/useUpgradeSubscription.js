// import { useState } from "react";
// import axiosInstance from "../../../auth";

// export function useUpgradeSubscription({
//   onSuccess,
//   onError,
//   onUserUpdate,
//   getPlans,
//   getCurrentSubscriptionId,
//   getUserData,
//   onClosePopup,
// }) {
//   const [isApiLoaderUp, setIsApiLoaderUp] = useState(false);

//   const checkSubscriptionStatus = async (subscriptionId) => {
//     try {
//       const response = await axiosInstance.get(
//         `/studentapis/get_subscription_status?subscription_id=${subscriptionId}`
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Error checking subscription status:", error);
//       return null;
//     }
//   };

//   const storePaymentDetailsUpgrade = async (
//     payment_id,
//     signature,
//     subscription_id,
//     cancel_subscription_id,
//     new_plan_name
//   ) => {
//     try {
//       const response = await axiosInstance.post(
//         "/studentapis/store_payment_details",
//         {
//           payment_id,
//           signature,
//           subscription_id,
//           cancel_subscription_id,
//           new_plan_name,
//         }
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Error storing payment details:", error);
//       return null;
//     }
//   };

//   const handlePayNowUpgrade = async (selectedPlan) => {
//     if (!selectedPlan) return;
//     setIsApiLoaderUp(true);
//     try {
//       const currentSubscriptionId = getCurrentSubscriptionId();
//       const userData = getUserData();
//       const response = await axiosInstance.post(
//         "/studentapis/upgrade_subscription_plan",
//         {
//           current_subscription_id: currentSubscriptionId,
//           prorate: true,
//           new_plan_name: selectedPlan,
//         }
//       );
//       const resData = response.data;
//       if (
//         resData &&
//         resData.status === "Success" &&
//         resData.data &&
//         resData.data.new_subscription_id &&
//         resData.data.key_id
//       ) {
//         const subscriptionId = resData.data.new_subscription_id;

//         const razorpayOptions = {
//           key: resData.data.key_id,
//           subscription_id: subscriptionId,
//           name: userData?.name || "User",
//           description: resData.data.plan_details?.description || "",
//           handler: async function (paymentResponse) {
//             const {
//               razorpay_payment_id,
//               razorpay_signature,
//               razorpay_subscription_id,
//             } = paymentResponse;

//             if (
//               razorpay_payment_id &&
//               razorpay_signature &&
//               razorpay_subscription_id
//             ) {
//               const storeResult = await storePaymentDetailsUpgrade(
//                 razorpay_payment_id,
//                 razorpay_signature,
//                 razorpay_subscription_id,
//                 currentSubscriptionId,
//                 selectedPlan
//               );
//               if (storeResult && storeResult.status == "Success") {
//                 setTimeout(async () => {
//                   await checkSubscriptionStatus(razorpay_subscription_id);
//                   try {
//                     const userResponse = await axiosInstance.get(
//                       "/studentapis/fetch_user_detail"
//                     );
//                     if (userResponse.data.status == "SUCCESS") {
//                       localStorage.setItem(
//                         "userData",
//                         JSON.stringify(userResponse.data.data)
//                       );
//                       if (onUserUpdate) onUserUpdate(userResponse.data.data);
//                       if (getPlans) {
//                         const plan = getPlans().find(
//                           (p) => p.name === selectedPlan
//                         );
//                         if (onSuccess) onSuccess(plan);
//                       }
//                       if (onClosePopup) onClosePopup();
//                     }
//                   } catch (err) {
//                     console.error("Error fetching user details:", err);
//                   } finally {
//                     setIsApiLoaderUp(false);
//                   }
//                 }, 2000);
//               } else {
//                 setIsApiLoaderUp(false);
//                 if (onError) onError("Payment received, but failed to store payment details.");
//               }
//             } else {
//               setIsApiLoaderUp(false);
//               if (onError) onError("Payment was not successful.");
//             }
//           },
//           prefill: {
//             name: userData?.name || "",
//             email: userData?.email || "",
//             contact: userData?.phone || "",
//           },
//           theme: {
//             color: "#FF8A00",
//           },
//         };
//         const rzp = new window.Razorpay(razorpayOptions);
//         rzp.open();
//       } else {
//         setIsApiLoaderUp(false);
//         if (onError) onError(resData?.message || "Failed to create subscription. Please try again.");
//       }
//     } catch (error) {
//       setIsApiLoaderUp(false);
//       if (onError) onError("Error creating subscription. Please try again.");
//     }
//   };

//   return { handlePayNowUpgrade, isApiLoaderUp };
// }


import { useState } from "react";
import axiosInstance from "../../../auth";

export function useUpgradeSubscription({
  onSuccess,
  onError,
  onUserUpdate,
  getPlans,
  getCurrentSubscriptionId,
  getUserData,
  onClosePopup,
}) {
  const [isApiLoaderUp, setIsApiLoaderUp] = useState(false);

  const checkSubscriptionStatus = async (subscriptionId) => {
    try {
      const response = await axiosInstance.get(
        `/studentapis/get_subscription_status?subscription_id=${subscriptionId}`
      );
      return response.data;
    } catch (error) {
      console.error("Error checking subscription status:", error);
      if (onError) {
        const apiMsg = error?.response?.data?.message || error?.message || "Error checking subscription status.";
        onError(apiMsg, "/studentapis/get_subscription_status", { subscription_id: subscriptionId });
      }
      return null;
    }
  };

  const storePaymentDetailsUpgrade = async (
    payment_id,
    signature,
    subscription_id,
    cancel_subscription_id,
    new_plan_name
  ) => {
    try {
      const response = await axiosInstance.post(
        "/studentapis/store_payment_details",
        {
          payment_id,
          signature,
          subscription_id,
          cancel_subscription_id,
          new_plan_name,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error storing payment details:", error);
      if (onError) {
        const apiMsg = error?.response?.data?.message || error?.message || "Error storing payment details.";
        onError(apiMsg, "/studentapis/store_payment_details", {
          payment_id,
          signature,
          subscription_id,
          cancel_subscription_id,
          new_plan_name,
        });
      }
      return null;
    }
  };

  const handlePayNowUpgrade = async (selectedPlan,appliedCoupon = '') => {
    if (!selectedPlan) return;
    setIsApiLoaderUp(true);
    try {
      const currentSubscriptionId = getCurrentSubscriptionId();
      const userData = getUserData();

     

      const requestData = {
        current_subscription_id: currentSubscriptionId,
        prorate: true,
        new_plan_name: selectedPlan,
        ...(appliedCoupon && { coupon_code: appliedCoupon }),
      };
      const response = await axiosInstance.post(
        "/studentapis/upgrade_subscription_plan",
        requestData
      );
      const resData = response.data;
      if (
        resData &&
        resData?.status?.toLowerCase() == "success" &&
        resData.data &&
        resData.data.new_subscription_id &&
        resData.data.key_id
      ) {
        const subscriptionId = resData.data.new_subscription_id;

        const razorpayOptions = {
          key: resData.data.key_id,
          subscription_id: subscriptionId,
          name: userData?.name || "User",
          description: resData.data.plan_details?.description || "",
          handler: async function (paymentResponse) {
            const {
              razorpay_payment_id,
              razorpay_signature,
              razorpay_subscription_id,
            } = paymentResponse;

            if (
              razorpay_payment_id &&
              razorpay_signature &&
              razorpay_subscription_id
            ) {
              const storeResult = await storePaymentDetailsUpgrade(
                razorpay_payment_id,
                razorpay_signature,
                razorpay_subscription_id,
                currentSubscriptionId,
                selectedPlan
              );
              if (storeResult && storeResult?.status?.toLowerCase() == "success") {
                setTimeout(async () => {
                  await checkSubscriptionStatus(razorpay_subscription_id);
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
                      }
                      if (onClosePopup) onClosePopup();
                    }
                  } catch (err) {
                    console.error("Error fetching user details:", err);
                    if (onError) {
                      const apiMsg = err?.response?.data?.message || err?.message || "Error fetching user details.";
                      onError(apiMsg, "/studentapis/fetch_user_detail");
                    }
                  } finally {
                    setIsApiLoaderUp(false);
                  }
                }, 2000);
              } else {
                setIsApiLoaderUp(false);
                if (onError) {
                  const apiMsg = storeResult?.message || "Payment received, but failed to store payment details.";
                  onError(apiMsg, "/studentapis/store_payment_details", {
                    payment_id: razorpay_payment_id,
                    signature: razorpay_signature,
                    subscription_id: razorpay_subscription_id,
                    cancel_subscription_id: currentSubscriptionId,
                    new_plan_name: selectedPlan,
                  });
                }
              }
            } else {
              setIsApiLoaderUp(false);
              if (onError) onError("Payment was not successful.", "/studentapis/payment");
            }
          },
          prefill: {
            name: userData?.name || "",
            email: userData?.email || "",
            contact: userData?.phone || "",
          },
          theme: {
            color: "#FF8A00",
          },
          modal: {
    ondismiss: function () {
      setIsApiLoaderUp(false); // Hide loader if modal is closed without payment
    },
  },
        };
        const rzp = new window.Razorpay(razorpayOptions);
        rzp.open();
      } else {
        setIsApiLoaderUp(false);
        if (onError) onError(resData?.message || "Failed to create subscription. Please try again.", "/studentapis/upgrade_subscription_plan", requestData);
      }
    } catch (error) {
      setIsApiLoaderUp(false);
      const apiMsg = error?.response?.data?.message || error?.message || "Error creating subscription. Please try again.";
      const currentSubscriptionId = getCurrentSubscriptionId();
      if (onError) onError(apiMsg, "/studentapis/upgrade_subscription_plan", {
        current_subscription_id: currentSubscriptionId,
        prorate: true,
        new_plan_name: selectedPlan,
      });
    }
  };

  return { handlePayNowUpgrade, isApiLoaderUp };
}