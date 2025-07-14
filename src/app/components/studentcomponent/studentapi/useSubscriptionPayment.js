import { useState } from "react";
import axiosInstance from "../../../auth";

export function useSubscriptionPayment({ onSuccess, onError, onUserUpdate, getPlans }) {
  const [isApiLoader, setIsApiLoader] = useState(false);

  const checkSubscriptionStatus = async (subscriptionId) => {
    try {
      const response = await axiosInstance.get(
        `/studentapis/get_subscription_status?subscription_id=${subscriptionId}`
      );
      return response.data;
    } catch (error) {
      console.error("Error checking subscription status:", error);
      return null;
    }
  };

  const storePaymentDetails = async (
    payment_id,
    signature,
    subscription_id
  ) => {
    try {
      const response = await axiosInstance.post(
        "/studentapis/store_payment_details",
        { payment_id, signature, subscription_id }
      );
      return response.data;
    } catch (error) {
      console.error("Error storing payment details:", error);
      return null;
    }
  };

  const handlePayNow = async (selectedPlan, userDetails) => {
    if (!selectedPlan) return;
    setIsApiLoader(true);
    try {
      const response = await axiosInstance.post(
        "/studentapis/create_subscription",
        { plan_name: selectedPlan }
      );
      if (
        response.data &&
        response.data.status === "Success" &&
        response.data.data &&
        response.data.data.subscription_id &&
        response.data.data.key_id
      ) {
        const subscriptionId = response.data.data.subscription_id;
        const razorpayOptions = {
          key: response.data.data.key_id,
          subscription_id: subscriptionId,
          name: response.data.data.user_details.name,
          description: response.data.data.plan_details.description,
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
              const storeResult = await storePaymentDetails(
                razorpay_payment_id,
                razorpay_signature,
                razorpay_subscription_id
              );
              if (storeResult && storeResult.status == "Success") {
                setTimeout(async () => {
                  await checkSubscriptionStatus(razorpay_subscription_id);
                  try {
                    const userResponse = await axiosInstance.get(
                      "/studentapis/fetch_user_detail"
                    );
                    if (userResponse.data.status == "SUCCESS") {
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
                    }
                  } catch (err) {
                    console.error("Error fetching user details:", err);
                  } finally {
                    setIsApiLoader(false);
                  }
                }, 2000);
              } else {
                setIsApiLoader(false);
                if (onError) onError("Payment received, but failed to store payment details.");
              }
            } else {
              setIsApiLoader(false);
              if (onError) onError("Payment was not successful.");
            }
          },
          prefill: {
            name: response.data.data.user_details.name,
            email: response.data.data.user_details.email,
            contact: response.data.data.user_details.phone,
          },
          theme: { color: "#FF8A00" },
        };
        const rzp = new window.Razorpay(razorpayOptions);
        rzp.open();
      } else {
        setIsApiLoader(false);
        if (onError) onError("Failed to create subscription. Please try again.");
      }
    } catch (error) {
      setIsApiLoader(false);
      if (onError) onError("Error creating subscription. Please try again.");
    }
  };

  return { handlePayNow, isApiLoader };
}