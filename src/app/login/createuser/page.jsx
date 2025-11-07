"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import "../../../../public/style/student.css";
import "../../../../public/style/login.css";
import sliderimage from "../../../../public/images/student-sliderimg1.svg";
import sliderimage2 from "../../../../public/images/student-sliderimg2.svg";
import sliderimage3 from "../../../../public/images/student-sliderimg3.svg";
import ios from "../../../../public/images/ios-black.svg";
import android from "../../../../public/images/android-black.svg";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import SuccesPopup from "../../../../public/images/teacher/SuccesPopup.svg";
import Whatsappicon from "../../../../public/images/whatsappicon.svg";
import SchoolSignin from "../../../../public/images/SchoolSignin.png";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useRouter } from "next/navigation";
import Loader from "../../components/Loader";
import Select, { components } from "react-select";
import { FaAngleDown } from "react-icons/fa6";
import { City, State } from "country-state-city";
import TermsPage from "../../components/studentcomponent/TermsPage";
// Import the necessary CSS files
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import Link from "next/link";
import moengage from "@moengage/web-sdk";
import axiosInstance from "../../auth";
// Dynamic import of jQuery
const loadJQueryAndOwlCarousel = async () => {
  try {
    // First load jQuery
    const $ = (await import("jquery")).default;

    // Make jQuery available globally before loading owl.carousel
    if (typeof window !== "undefined") {
      window.$ = window.jQuery = $;
    }

    // Now load owl.carousel
    await import("owl.carousel/dist/owl.carousel.min.js");

    // Initialize your carousel here
    // $(".owl-carousel").owlCarousel({ ... });

    return $;
  } catch (error) {
    console.error("Error loading carousel libraries:", error);
    // Provide fallback behavior if needed
    return null;
  }
};

function Signup() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const API_SESSION_ID = process.env.NEXT_PUBLIC_ONBOARDING_SESSION_ID;
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [activeTab, setActiveTab] = useState("student");
  const [showSchoolLoginBox, setShowSchoolLoginBox] = useState(false);
  const [schoolLoginName, setSchoolLoginName] = useState("");
  const [userOtp, setUserOtp] = useState(new Array(6).fill(""));
  // Function to handle tab changes (optional if using Link component for navigation)
  const NoClearIndicator = (props) => null;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  // Add these state variables to your component
  const [currentStep, setCurrentStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [grade, setGrade] = useState("");
  const [board, setBoard] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [city, setCity] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cityOptions, setCityOptions] = useState([]);
  const [registrationId, setRegistrationId] = useState(null);
  const [otpValue, setOtpValue] = useState(""); // Add this if not already present
// Add these state variables after your existing states (around line 80)
const [resendTimer, setResendTimer] = useState(0);
const [canResend, setCanResend] = useState(true);
  // In your component, add state for school options
  const [schoolOptions, setSchoolOptions] = useState([]);
  const [manualSchoolInput, setManualSchoolInput] = useState("");
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMessage, setOtpErrorMessage] = useState("");
  const [NameError, setNameError] = useState("");
  const [gradeError, setGradeError] = useState("");
  const [schoolError, setSchoolError] = useState("");
  const [cityError, setCityError] = useState("");
  const [schoolFetchError, setSchoolFetchError] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");

  // Handler for school selection
  const handleSchoolChange = (selected) => {
    setSelectedSchool(selected);
    setSchoolName(selected ? selected.label : "");
  };

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await axiosInstance.get("/onboarding/cities/");
        const allCities = (response.data.data || []).map((cityObj) => ({
          value: cityObj.id,
          label: `${cityObj.city}, ${cityObj.state}`,
        }));
        
        const priorityCities = ["Delhi", "Bengaluru", "Pune", "Hyderabad", "Patna"];
        const priorityList = [];
        const otherCities = [];
        
        allCities.forEach((city) => {
          const cityName = city.label.split(",")[0].trim();
          if (priorityCities.includes(cityName)) {
            priorityList.push(city);
          } else {
            otherCities.push(city);
          }
        });
        
        priorityList.sort((a, b) => {
          const aCity = a.label.split(",")[0].trim();
          const bCity = b.label.split(",")[0].trim();
          return priorityCities.indexOf(aCity) - priorityCities.indexOf(bCity);
        });
        
        otherCities.sort((a, b) => a.label.localeCompare(b.label));
        
        setCityOptions([...priorityList, ...otherCities]);
      } catch (error) {
        setCityOptions([]);
        console.error("Error fetching cities:", error);
      }
    };
    fetchCities();
  }, []);

  // useEffect(() => {
  //   // Get all states of India
  //   const states = State.getStatesOfCountry("IN");
  //   let allCities = [];
  //   states.forEach((state) => {
  //     const cities = City.getCitiesOfState("IN", state.isoCode);
  //     cities.forEach((city) => {
  //       allCities.push({
  //         value: `${city.name}, ${state.name}`,
  //         label: `${city.name}, ${state.name}`,
  //       });
  //     });
  //   });
  //   // Sort cities alphabetically by label
  //   allCities.sort((a, b) => a.label.localeCompare(b.label));
  //   setCityOptions(allCities);
  // }, []);

  const handleRedirect = () => {
    moengage.track_event("sign_in_from_sign_up");

    setIsLoader(true);
    
    router.push("/login/student");
  };
  const DropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <FaAngleDown color="#FF8A00" />
      </components.DropdownIndicator>
    );
  };

  // Add these custom styles for the dropdown
  const customStyles = {
    control: (base) => ({
      ...base,
      width: "100%",
      padding: "4px",
      minHeight: "40px",
      borderColor: "#FFD3A2",
      boxShadow: "none",
      borderRadius: "10px",
      fontSize: "16px",
      fontWeight: "500",
      display: "flex",
      alignItems: "center",
      cursor: "pointer",
      "&:hover": {
        borderColor: "#FF8A00",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0px 8px",
      justifyContent: "flex-start",
    }),
    placeholder: (base) => ({
      ...base,
      color: "rgba(179, 179, 179, 1)",
      fontWeight: "500",
      fontSize: "16px",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      textAlign: "left",
      marginLeft: "0",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#333",
      fontWeight: "500",
      fontSize: "16px",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      textAlign: "left",
      marginLeft: "0",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#FF8A00",
      padding: "0 8px",
      height: "24px",
    }),
    option: (styles, { isSelected }) => ({
      ...styles,
      backgroundColor: isSelected ? "rgba(253, 229, 202, 1)" : "#fff",
      color: isSelected ? "#FF8A00" : "#333",
      fontSize: "14px",
      padding: "8px 12px",
      textAlign: "left",
      ":hover": {
        backgroundColor: "rgba(253, 229, 202, 1)",
        color: "#FF8A00",
      },
    }),
  };

  useEffect(() => {
    const initializeCarousel = async () => {
      const $ = await loadJQueryAndOwlCarousel();

      const slider1 = $("#slide-content");
      const slider2 = $("#slide-bg");

      let slider1FirstSlideIndex;
      let prevIndex = 0;

      slider1.owlCarousel({
        loop: true,
        autoplay: true,
        dots: true,
        smartSpeed: 800,
        items: 1,
        onInitialized: function (event) {
          slider1FirstSlideIndex = event.item.index;
        },
        onTranslate: function (event) {
          sliderSync(event);
        },
      });

      function sliderSync(event) {
        const index = event.item.index;
        const loop = event.relatedTarget.options.loop;
        const slider2CloneCount = slider2.find(".owl-item.cloned").length / 2;

        if (loop) {
          if (index < slider1FirstSlideIndex) {
            slider2.trigger("prev.owl.carousel");
          } else {
            if (
              event.item.count === 2 &&
              event.item.index === 2 &&
              prevIndex === 3
            ) {
              slider2.trigger("next.owl.carousel");
            } else {
              slider2.trigger("to.owl.carousel", index - slider2CloneCount);
            }
          }
          prevIndex = event.item.index;
        } else {
          slider2.trigger("to.owl.carousel", index);
        }
      }

      slider2.owlCarousel({
        loop: true,
        nav: false,
        dots: false,
        touchDrag: false,
        mouseDrag: false,
        pullDrag: false,
        items: 1,
      });
    };

    if (typeof window !== "undefined") {
      initializeCarousel();
    }
  }, []);

  const handleResendOtp = async () => {
    if (!registrationId || !phoneNumber) return;
    // setIsLoader(true);
    try {
      await axios.post(`${leapApiUrl}onboarding/b2c/register/`, {
        step: 6,
        registration_id: registrationId,
        phone_number: phoneNumber,
      });
      // Start the timer
    setResendTimer(30); // 30 seconds timer
    setCanResend(false);
      // Optionally show a toast/message: "OTP sent again"
    } catch (error) {
      // Optionally show a toast/message: "Failed to resend OTP"
    }
    // setIsLoader(false);
     setIsLoader(false);
  };

  const handleStepSubmit = async (value) => {
    // Track specific event for 1st step
    //  if (currentStep === 1) {
    //   console.log("Tracking");
    //   moengage.track_event('name_entered', {
    //     first_name: firstName,
    //     last_name: lastName
    //   });
    // }

    if (currentStep === 1) {
      setGrade("");
      setBoard("");
      setCity("");
      setSelectedSchool(null);
      setSchoolName("");
      setPhoneNumber("");
      setUserOtp(new Array(6).fill(""));
    }
    if (currentStep === 2) {
      setBoard("");
      setCity("");
      setSelectedSchool(null);
      setSchoolName("");
      setPhoneNumber("");
      setUserOtp(new Array(6).fill(""));
    }
    if (currentStep === 3) {
      setCity("");
      setSelectedSchool(null);
      setSchoolName("");
      setPhoneNumber("");
      setUserOtp(new Array(6).fill(""));
    }
    if (currentStep === 4) {
      setSelectedSchool(null);
      setSchoolName("");
      setPhoneNumber("");
      setUserOtp(new Array(6).fill(""));
    }
    if (currentStep === 5) {
      setPhoneNumber("");
      setUserOtp(new Array(6).fill(""));
    }
    if (currentStep === 6) {
      setUserOtp(new Array(6).fill(""));
    }
    // console.log("Current Step:", currentStep);
    let payload = {};
    if (currentStep === 1) {
      
      moengage.add_first_name(firstName);
    moengage.add_last_name(lastName);
moengage.track_event("name_entered", {
        first_name: firstName,
        last_name: lastName,
      });
      payload = {
        step: 1,
        first_name: firstName,
        last_name: lastName,
        // full_name: firstName + " " + lastName,
      };
    } else if (currentStep === 2) {
    //   moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
      moengage.track_event("grade_entered", {
        registration_id: registrationId,
        grade: value,
      });
      
      payload = {
        step: 2,
        registration_id: registrationId,
        grade: value,
      };
    } else if (currentStep === 3) {
    //   moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
      moengage.track_event("board_selected", {
        // first_name: firstName,
        // last_name: lastName,
        registration_id: registrationId,
        board: value,
      });
      payload = {
        step: 3,
        registration_id: registrationId,
        board: value,
      };
    } else if (currentStep === 4) {
    //   moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
      moengage.track_event("city_selected", {
        // first_name: firstName,
        // last_name: lastName,
        registration_id: registrationId,
        city: cityOptions.find((opt) => opt.value === city)?.label || "",
      });

      payload = {
        step: 4,
        registration_id: registrationId,
        city: city,
      };
    } else if (currentStep === 5) {
      // Check if selectedSchool is from dropdown (has a numeric school_id)
      const isDropdownSchool =
        selectedSchool &&
        schoolOptions.some((opt) => opt.value === selectedSchool.value);
      if (
        isDropdownSchool &&
        selectedSchool.value &&
        !isNaN(selectedSchool.value)
      ) {
        // Call the check-grade API
        try {
          setIsLoader(true);
          const checkGradeRes = await axios.get(
            `${leapApiUrl}onboarding/schools/check-grade/?school_id=${selectedSchool.value}&grade=${grade}&school_city=${city}`
          );
          setIsLoader(false);
          const checkData = checkGradeRes.data?.data;
          if (checkData?.should_login) {
    //         moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
            moengage.track_event("school_login_popup_clicked", {
              // first_name: firstName,
              // last_name: lastName,
              registration_id: registrationId,
              city: cityOptions.find((opt) => opt.value === city)?.label || "",
              school_name: selectedSchool.label,
            });
            setSchoolLoginName(selectedSchool.label);
            setShowSchoolLoginBox(true);
            return; // Stop further step
          } else {
            setShowSchoolLoginBox(false);
          }
        } catch (err) {
          setIsLoader(false);
          setShowSchoolLoginBox(false);
          
          // Handle error and show error message - DO NOT PROCEED
      const errorMessage = err.response?.data?.message || "Unable to verify school details. Please try again.";
      setSchoolFetchError(errorMessage);
      console.error("Error checking grade:", err);
      return; // Stop execution here - don't proceed to next step
    
        }
      } else {
        setShowSchoolLoginBox(false);
      }
      // Clear any previous errors
  setSchoolFetchError("");
    //   moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
      moengage.track_event("school_selected", {
        // first_name: firstName,
        // last_name: lastName,
        registration_id: registrationId,
        city: cityOptions.find((opt) => opt.value === city)?.label || "",
        school_name: schoolName,
      });
      payload = {
        step: 5,
        registration_id: registrationId,
        school_name: schoolName,
      };
    } else if (currentStep === 6) {
    //   moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
    moengage.add_mobile(phoneNumber);
      moengage.track_event("mobile_number_entered", {
        // first_name: firstName,
        // last_name: lastName,
        registration_id: registrationId,
        city: cityOptions.find((opt) => opt.value === city)?.label || "",
        school_name: schoolName,
        phone_number: phoneNumber,
      });

      payload = {
        step: 6,
        registration_id: registrationId,
        phone_number: phoneNumber,
      };
    } else if (currentStep === 7) {
      payload = {
        step: "verify_otp",
        registration_id: registrationId,
        otp: userOtp.join(""), // You need to collect OTP input in state
      };
    }
    let apiUrl;
    apiUrl = `${leapApiUrl}onboarding/b2c/register/`;
    try {
      setIsLoader(true);
      const response = await axios.post(apiUrl, payload);
      setIsLoader(false);
      setOtpError(false);
      setOtpErrorMessage("");
      // Save registration_id if returned (usually after step 1)
      if (response.data?.data?.registration_id) {
        setRegistrationId(response?.data?.data?.registration_id);
      }

      // OTP verification success logic
      if (
        currentStep == 7 &&
        response.data?.status?.toLowerCase() == "success"
      ) {
    //     moengage.add_first_name(firstName);
    // moengage.add_last_name(lastName);
    // moengage.add_mobile(phoneNumber);
        moengage.track_event("sign_up_successful", {
          // first_name: firstName,
          // last_name: lastName,
          user_id:response.data.data.user_details.student_details.user_id,
          registration_id: registrationId,
          city: cityOptions.find((opt) => opt.value === city)?.label || "",
          school_name: schoolName,
          phone_number: phoneNumber,
          otp: userOtp.join(""),
        });
        // Store tokens in localStorage
        const tokens = response.data.data.tokens;
        if (tokens) {
          localStorage.removeItem("userData");
          localStorage.setItem("accessToken", tokens.access);
          localStorage.setItem("role", "student");
          localStorage.setItem("refreshToken", tokens.refresh);
        }
        // Redirect to student login
        router.push("/student");
        return; // Stop further step
      }

      // Move to next step if successful
      if (currentStep < 8) {
        setCurrentStep(currentStep + 1);
         // Start timer when moving to OTP step (step 7)
      if (currentStep === 6) {
        setResendTimer(30); // 30 seconds timer
        setCanResend(false);
      }
      }
      // Handle success or error as needed
    } catch (error) {
      setIsLoader(false);

      if (currentStep == 1) {
        const errorData = error.response?.data;
        if (errorData?.message) {
          setNameError(errorData.message);
        } else {
          setNameError("Internal server error, please try again later");
        }
      } else if (currentStep == 2) {
        const errorData = error.response?.data;
        if (errorData?.message) {
          setGradeError(errorData.message);
          setCurrentStep(2);
        } else {
          setGradeError("Internal server error, please try again later");
          setCurrentStep(2);
        }
      } else if (currentStep == 3) {
        const errorData = error.response?.data;
        if (errorData?.message) {
          setSchoolError(errorData.message);
          setCurrentStep(3);
        } else {
          setSchoolError("Internal server error, please try again later");
          setCurrentStep(3);
        }
      } else if (currentStep === 4) {
        const errorData = error.response?.data;
        if (errorData?.message) {
          setCityError(errorData.message);
          setCurrentStep(4);
        } else {
          setCityError("Internal server error, please try again later");
          setCurrentStep(4);
        }
      } else if (currentStep === 5) {
        const errorData = error.response?.data;
        if (errorData?.message) {
          setSchoolFetchError(errorData.message);
          setCurrentStep(5);
        } else {
          setSchoolFetchError("Internal server error, please try again later");
          setCurrentStep(5);
        }
      } else if (currentStep === 6) {
        const errorData = error.response?.data;
        if (errorData?.message) {
          setWhatsappNumber(errorData.message);
          setCurrentStep(6);
        } else {
          setWhatsappNumber("Internal server error, please try again later");
          setCurrentStep(6);
        }
      } else if (currentStep === 7) {
        const errorMessage =
          error.response?.data?.message || error.response?.data?.error || "";
        if (
          errorMessage.toLowerCase().includes("invalid otp") ||
          errorMessage.toLowerCase().includes("otp")
        ) {
          setOtpError(true);
          setOtpErrorMessage("Invalid OTP");
        }
      }

      // Handle error (show message, etc.)
      console.error(error);
    }
  };

  // useEffect(() => {
  //   // Only fetch when on step 5
  //   // if (currentStep === 5) {
  //   const fetchSchoolList = async () => {
  //     try {
  //       const response = await axios.get(
  //         `${leapApiUrl}onboarding/schools/basic/?session_id=${API_SESSION_ID}`
  //       );
  //       // Adjust this if your API response structure is different
  //       const schools = response?.data?.data || [];
  //       const formattedSchools = schools.map((school) => ({
  //         value: school.school_id,
  //         label: school.school_name,
  //       }));
       
  //       setSchoolOptions(formattedSchools);
  //       setSchoolFetchError(""); // Clear previous error
  //       // If API returns error status, show the message
  //       if (response.data?.status?.toLowerCase() === "error") {
  //         setSchoolFetchError(
  //           response.data?.message || "Failed to fetch school list."
  //         );
  //       }
  //     } catch (error) {
  //       setSchoolOptions([]);
  //       const apiMessage = error.response?.data?.message;
  //       setSchoolFetchError(
  //         apiMessage || "Failed to fetch school list. Please try again."
  //       );
  //       console.error("Failed to fetch school list:", error);
  //     }
  //   };
  //   fetchSchoolList();
  //   // }
  //   // eslint-disable-next-line
  // }, []);

  const fetchSchoolList = async (cityId = null) => {
  try {
    // Construct URL with city_id parameter if provided
    let url = `${leapApiUrl}onboarding/schools/basic/?session_id=${API_SESSION_ID}`;
    if (cityId) {
      url += `&city_id=${cityId}`;
    }
    
    const response = await axios.get(url);
    
    // Adjust this if your API response structure is different
    const schools = response?.data?.data || [];
    const formattedSchools = schools.map((school) => ({
      value: school.school_id,
      label: school.school_name,
    }));
   
    setSchoolOptions(formattedSchools);
    setSchoolFetchError(""); // Clear previous error
    setCityError("");
    // If API returns error status, show the message
    if (response.data?.status?.toLowerCase() === "error") {
      setCityError(
        response.data?.message || "Failed to fetch school list."
      );
    }
  } catch (error) {
    setSchoolOptions([]);
    const apiMessage = error.response?.data?.message;
    setCityError(
      apiMessage || "Failed to fetch school list. Please try again."
    );
    console.error("Failed to fetch school list:", error);
  }
};

  const handleChange = (e, index) => {
    const value = e.target.value;
    const key = e.nativeEvent?.key;

    if (/^[0-9]$/.test(value)) {
      const newOtp = [...userOtp];
      newOtp[index] = value;
      setUserOtp(newOtp);

      if (index < 5) {
        document.getElementById(`otp-input-${index + 1}`).focus();
      }
    } else if (value === "") {
      const newOtp = [...userOtp];
      newOtp[index] = "";
      setUserOtp(newOtp);

      // Move focus left only if backspace was pressed
      if (key === "Backspace" && index > 0) {
        document.getElementById(`otp-input-${index - 1}`).focus();
      }
    }
  };
// Add this useEffect after your existing useEffects (around line 150)
useEffect(() => {
  let interval = null;
  if (resendTimer > 0) {
    interval = setInterval(() => {
      setResendTimer(timer => timer - 1);
    }, 1000);
  } else if (resendTimer === 0 && !canResend) {
    setCanResend(true);
  }
  return () => clearInterval(interval);
}, [resendTimer, canResend]);
  
  return (
    <>
      <div className="container-fluid p-0">
        <div className="wrapper  custom-height student-login">
          <div className="owl-carousel owl-theme" id="slide-bg">
            <div className="item slide" id="slide1"></div>
            <div className="item slide" id="slide2"></div>
            <div className="item slide" id="slide3"></div>
          </div>
          <div className="row">
            <div className="col-7">
              <div className="owl-carousel owl-theme" id="slide-content">
                <div className="item">
                  <div className="left-side">
                    <div className="title">
                      <h1 className="green-text">Grow Smarter, Day by Day!</h1>
                      <p>
                        See your progress unfold and feel proud of each
                        milestone. Celebrate your journey to success!
                      </p>
                    </div>
                    <div className="img">
                      <Image
                        src={sliderimage}
                        alt="Teacher and students illustration"
                        className="img-slider1"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="left-side">
                    <div className="title">
                      <h1 className="orange-text">
                        Find Your Academic Superpower!
                      </h1>
                      <p>
                        Uncover the best path for you and excel with
                        personalized guidance. Discover the hero within your
                        studies!
                      </p>
                    </div>
                    <div className="img">
                      <Image
                        src={sliderimage2}
                        alt="Teacher and students illustration"
                        className="img-slider2"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="left-side">
                    <div className="title">
                      <h1 className="red-text">
                        Learn with Joy, Free from Judgement!
                      </h1>
                      <p>
                        Experience a fun and supportive environment where every
                        mistake is a chance to grow and every effort is
                        appreciated.
                      </p>
                    </div>
                    <div className="img">
                      <Image
                        src={sliderimage3}
                        alt="Teacher and students illustration"
                        className="img-slider3"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-5">
              <div className="right-side">
                {showSchoolLoginBox == false && (
                  <div
                    className="login-box"
                    style={{ height: "450px", display: "block" }}
                  >
                    <div className="registration-form">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: "20px",
                          gap: "10px",
                        }}
                      >
                        {currentStep === 1 ? (
                          <div
                            onClick={() => router.push("/login/student")}
                            className="back-button"
                          >
                            {/* <div className="back-button"> */}
                              <Image src={backArrowImg} alt="Back" />
                            {/* </div> */}
                          </div>
                        ) : currentStep !== 8 ? (
                          <div
                            className="back-button"
                            // onClick={() => setCurrentStep(currentStep - 1)}

                            onClick={() => {
      setCurrentStep(currentStep - 1);
      // Clear all error messages when going back
      setSchoolFetchError("");
      setNameError("");
      setGradeError("");
      setSchoolError("");
      setCityError("");
      setWhatsappNumber("");
      setOtpError(false);
      setOtpErrorMessage("");
    }}
                          >
                            <Image src={backArrowImg} alt="Back" />
                          </div>
                        ) : null}

                        <h2
                          className="contact-form-title"
                        >
                          {currentStep === 1 && "Enter your child's name"}
                          {currentStep === 2 && "Select your Grade"}
                          {currentStep === 3 && "Select your Board"}
                          {currentStep === 4 && "Select your City"}
                          {currentStep === 5 && "Enter your School Name"}
                          {currentStep === 6 && "Enter your Mobile Number"}
                          {currentStep === 7 && "Enter Verification Code"}
                        </h2>
                      </div>

                      <div className="form-content">
                        {currentStep === 1 && (
                          <div className="form-field">
                            <label>First Name</label>
                            <input
                              type="text"
                              placeholder=""
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              className={NameError ? "error-input" : ""}
                            />

                            <label style={{ marginTop: "10px" }}>
                              Last Name
                            </label>
                            <input
                              type="text"
                              placeholder=""
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              className={NameError ? "error-input" : ""}
                            />
                            {/* error message  */}
                            {NameError && (
                              <div className="login-error-message">
                                {NameError}
                              </div>
                            )}
                          </div>
                        )}

                        {currentStep === 2 && (
                          <>
                            <div className="grade-options">
                              {["6", "7", "8", "9", "10"].map((g) => (
                                <div
                                  key={g}
                                  className={`grade-option ${
                                    grade === g ? "active" : ""
                                  }`}
                                  onClick={() => {
                                    setGrade(g);
                                    setCurrentStep(3);
                                    handleStepSubmit(g);
                                  }}
                                >
                                  {g}
                                  <sup>th</sup>
                                </div>
                              ))}
                            </div>

                            {gradeError && (
                              <div className="login-error-message">
                                {gradeError}
                              </div>
                            )}
                          </>
                        )}

                        {/* {currentStep === 3 && (
                          <>
                          
                            <div className="board-options"
                            
                            >
                              {[
                                { id: "CBSE", icon: "cbse-icon" },
                                { id: "ICSE", icon: "icse-icon" },
                              ].filter(
          (b) =>
            b.id !== "ICSE" ||
            (grade !== "9" && grade !== "10")
        ).map((b) => (
                                <div
                                  key={b.id}
                                  className={`board-option ${
                                    board === b.id ? "active" : ""
                                  }`}
                                  onClick={() => {
                                    setBoard(b.id);
                                    setCurrentStep(4);
                                    handleStepSubmit(b.id);
                                  }}
                                >
                                  <div className={`board-icon ${b.icon}`}></div>
                                  <div className="board-name">{b.id}</div>
                                </div>
                              ))}
                            </div>
                            {schoolError && (
                              <div className="login-error-message">
                                {schoolError}
                              </div>
                            )}
                          </>
                        )} */}

                        {currentStep === 3 && (
  <>
    {(() => {
      const boards = [
        { id: "CBSE", icon: "cbse-icon" },
        { id: "ICSE", icon: "icse-icon" },
      ].filter(
        (b) => b.id !== "ICSE" || (grade !== "9" && grade !== "10")
      );
      return (
        <div
          className="board-options"
          // style={
          //   boards.length === 1
          //     ? { marginLeft:'2px',justifyContent: "center", margin: "0 auto" }
          //     : undefined
          // }
        >
          {boards.map((b) => (
            <div
              key={b.id}
              className={`board-option ${board === b.id ? "active" : ""}`}
              onClick={() => {
                setBoard(b.id);
                setCurrentStep(4);
                handleStepSubmit(b.id);
              }}
            >
              <div className={`board-icon ${b.icon}`}></div>
              <div className="board-name">{b.id}</div>
            </div>
          ))}
        </div>
      );
    })()}
    {schoolError && (
      <div className="login-error-message">
        {schoolError}
      </div>
    )}
  </>
)}
{/* {currentStep === 3 && (
  <>
    <div className="board-options"
    style={
        // Center if only one board (CBSE) is shown
        (["6", "7", "8"].includes(grade) ? false : true) &&
        [ "9", "10" ].includes(grade) // Only CBSE for 9/10
          ? { justifyContent: "center", display: "flex" }
          : undefined
      }
    >
      {[
        { id: "CBSE", icon: "cbse-icon" },
        { id: "ICSE", icon: "icse-icon" },
      ]
        .filter(
          (b) =>
            b.id !== "ICSE" ||
            (grade !== "9" && grade !== "10")
        )
        .map((b) => (
          <div
            key={b.id}
            className={`board-option ${board === b.id ? "active" : ""}`}
            onClick={() => {
              setBoard(b.id);
              setCurrentStep(4);
              handleStepSubmit(b.id);
            }}
          >
            <div className={`board-icon ${b.icon}`}></div>
            <div className="board-name">{b.id}</div>
          </div>
        ))}
    </div>
    {schoolError && (
      <div className="login-error-message">
        {schoolError}
      </div>
    )}
  </>
)} */}
                        {currentStep === 4 && (
                          <div className="form-field">
                            <label>City</label>
                            <div className="select-container">
                              {/* <Select
                              value={city ? { label: city, value: city } : null}
                              onChange={(selected) => {
                                setCity(selected.value);
                                setCityError("");
                              }}
                              options={cityOptions}
                              placeholder="Select City"
                              styles={customStyles}
                              components={{ DropdownIndicator }}
                              menuPosition="fixed"
                              isSearchable={true}
                              className={cityError ? "error-select" : ""}
                            />  */}

                              <Select
                                value={
                                  cityOptions.find(
                                    (opt) => opt.value === city
                                  ) || null
                                }
                                onChange={(selected) => {
                                  setCity(selected ? selected.value : "");
                                  setCityError("");

                                  setSelectedSchool(null);
          setSchoolName("");
          setSchoolOptions([]);
          
                            // Fetch schools for the selected city
                            if (selected && selected.value) {
                              fetchSchoolList(selected.value);
                            }
                                }}
                                options={cityOptions}
                                placeholder="Select City"
                                styles={customStyles}
                                components={{ DropdownIndicator }}
                                menuPosition="fixed"
                                isSearchable={true}
                                isClearable={true}
                                className={cityError ? "error-select" : ""}
                              />
                            </div>

                            {cityError && (
                              <div className="login-error-message">
                                {cityError}
                              </div>
                            )}
                          </div>
                        )}

                        {currentStep === 5 && (
                          <div className="form-field search-field">
                            <label>School Name</label>
                            <div className="select-container">
                              <Select
                                value={selectedSchool}
                                onChange={handleSchoolChange}
                                options={schoolOptions}
                                placeholder="Select or search for your school"
                                styles={customStyles}
                                components={{
                                  DropdownIndicator,
                                  ClearIndicator: NoClearIndicator, // Hide the cross icon
                                }}
                                menuPosition="fixed"
                                isSearchable={true}
                                isClearable={true}
                                noOptionsMessage={() => null}
                                onInputChange={(inputValue, { action }) => {
                                  if (
                                    action === "input-change" &&
                                    inputValue !== undefined
                                  ) {
                                    const validPattern = /^[A-Za-z0-9\-',. ]+$/;
                                    const notOnlyNumbers = !/^\d+$/.test(
                                      inputValue
                                    );
                                    if (
                                      inputValue &&
                                      validPattern.test(inputValue) &&
                                      notOnlyNumbers
                                    ) {
                                      setSelectedSchool({
                                        label: inputValue,
                                        value: inputValue,
                                      });
                                      setSchoolName(inputValue);
                                      setSchoolFetchError("");
                                    } else if (/^\d+$/.test(inputValue)) {
                                      setSelectedSchool(null);
                                      setSchoolName("");
                                      setSchoolFetchError(
                                        "School name cannot be only numbers."
                                      );
                                    } else {
                                      setSelectedSchool(null);
                                      setSchoolName("");
                                      setSchoolFetchError("");
                                    }
                                  }
                                }}
                              />
                            </div>
                            {schoolFetchError && (
                              <div className="error-message">
                                {schoolFetchError}
                              </div>
                            )}
                          </div>
                        )}
                        {currentStep === 6 && (
                          <>
                            <div className="form-field">
                              <label>Mobile Number</label>
                              <div className="phone-input-wrapper">
                                <div className="country-code">
                                  <span>+91</span>
                                </div>
                                <input
                                  type="text"
                                  placeholder=""
                                  value={phoneNumber}
                                  maxLength={10}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(
                                      /\D/g,
                                      ""
                                    ); // Remove non-digits
                                    setPhoneNumber(val.slice(0, 10)); // Limit to 10 digits
                                  }}
                                />
                                <div className="whatsapp-icon">
                                  <Image
                                    src={Whatsappicon}
                                    alt="Whatsapp Icon"
                                    width={30}
                                    height={30}
                                  />
                                </div>
                              </div>
                              <p className="help-text">
                                Please ensure this number is available on
                                Whatsapp
                              </p>
                            </div>
                            {whatsappNumber && (
                              <div className="login-error-message">
                                {whatsappNumber}
                              </div>
                            )}
                          </>
                        )}
                        {currentStep === 7 && (
                          <>
                            <p className="verification-text">
                              Please enter the 6-digit code sent to the WhatsApp
                              number you provided
                            </p>
                            <div className="phone-display">
                              +91 {phoneNumber}
                            </div>
                            <div className="otp-container">
                              <label>Verification code</label>
                              <div className="otp-inputs">
                                {userOtp.map((digit, i) => (
                                  <div
                                    key={i}
                                    className={`${
                                      otpError ? "whatsapp-error-input" : ""
                                    }`}
                                  >
                                    <input
                                      id={`otp-input-${i}`}
                                      className={`otp-input ${
                                        otpError ? "error" : ""
                                      }`}
                                      type="text"
                                      inputMode="numeric"
                                      pattern="[0-9]*"
                                      value={digit}
                                      onChange={(e) => handleChange(e, i)}
                                      onKeyDown={(e) => handleChange(e, i)}
                                      maxLength="1"
                                      autoComplete="off"
                                    />
                                  </div>
                                ))}
                              </div>
                              {otpError && (
                                <div className="otp-login-error-message" style={{marginLeft:'auto' , marginRight:'40px' , color: "#E95436"}}>
                                  {otpErrorMessage}
                                </div>
                              )}
                            </div>
                          </>
                        )}

                        {currentStep === 8 && (
                          <div>
                            <Image
                              src={SuccesPopup}
                              alt="Success Icon"
                              className="success-icon"
                              width={80}
                              height={80}
                            />
                            <h3
                              style={{ color: "#666666", margin: "20px 0px" }}
                            >
                              Yay!
                            </h3>
                            <p style={{ color: "#666666", fontSize: "16px" }}>
                              Your account has been created successfully.
                            </p>
                          </div>
                        )}
                      </div>

                      <div>
                        {currentStep < 7 &&
                          currentStep !== 2 &&
                          currentStep !== 3 && (
                            <>
                              <button
                                className="continue-btn"
                                onClick={() => handleStepSubmit(null)}
                                // disabled={
                                //   currentStep === 5 && !!schoolFetchError
                                // }
                                disabled={
                                (currentStep === 4 && (!city || cityError)) || // Disable if no city OR city error
                                (currentStep === 5 && !!schoolFetchError)
                              }
                              >
                                {currentStep === 6 ? "Send OTP" : "Continue"}
                              </button>

                              {currentStep === 6 && (
                                <div className="terms-text">
                                  By Signing Up, you agree to our
                                  <Link
                                    href={"/login/term?id=0"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="policy-link"
                                  >
                                    {" "}
                                    Privacy Policy
                                  </Link>{" "}
                                  and{" "}
                                  <Link
                                    href={"/login/term?id=1"}
                                    className="policy-link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Terms and Conditions
                                  </Link>
                                </div>
                              )}
                            </>
                          )}

                        {/* {currentStep === 7 && (
                          <>
                            <button
                              className="continue-btn"
                              onClick={() => handleStepSubmit(null)}
                              // onClick={()=>handleStepSubmit(null)}
                            >
                              Let&apos;s Get Started
                            </button>
                            <div
                              className="resend-link"
                              onClick={handleResendOtp}
                              style={{ cursor: "pointer" }}
                            >
                              Resend
                            </div>
                          </>
                        )} */}
{currentStep === 7 && (
  <>
    <button
      className="continue-btn"
      onClick={() => handleStepSubmit(null)}
    >
      Let&apos;s Get Started
    </button>
    
    {/* Timer and Resend Section */}
    <div style={{ textAlign: "center", marginTop: "15px" }}>
      {resendTimer > 0 ? (
        <div 
          style={{ 
            color: "#666666", 
            fontSize: "14px", 
            marginBottom: "8px",
            fontWeight: "500"
          }}
        >
          Resend OTP in {resendTimer}s
        </div>
      ) :(
      
      <div
        className={`resend-link ${!canResend ? 'disabled' : ''}`}
        onClick={canResend ? handleResendOtp : undefined}
        style={{ 
          cursor: canResend ? "pointer" : "not-allowed",
          opacity: canResend ? 1 : 0.5,
          color: canResend ? "#FF8A00" : "#999999"
        }}
      >
        Resend
      </div>
      )}
    </div>
  </>
)}
                        {currentStep < 7 && (
                          <>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "8px",
                                marginTop: "10px",
                              }}
                            >
                              <div className="step-count">
                                <span style={{ color: "#6FCF97" }}>
                                  {currentStep}
                                </span>{" "}
                                of 6
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "5px",
                                }}
                              >
                                <span
                                  style={{
                                    color: "#666666",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                  }}
                                >
                                  Already registered ?
                                </span>
                                <div className="sign-in-link">
                                  <span
                                    onClick={() => {
                                      handleRedirect();
                                    }}
                                  >
                                    Sign In
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="step-indicator">
                              <div className="steps">
                                {[...Array(6)].map((_, index) => (
                                  <div
                                    key={index}
                                    className={`B2Cstep ${
                                      index < currentStep ? "active" : ""
                                    }`}
                                  ></div>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {showSchoolLoginBox && (
                  <div className="login-box">
                    <div>
                      <Image
                        src={SchoolSignin}
                        alt=""
                        style={{ maxWidth: "430px !important", height: "auto" }}
                      />
                    </div>
                    {/* <form> */}
                    <div className="form-title">
                      <h2 style={{ margin: "30px 0px " }}>Hey Explorer!</h2>
                      <p
                        style={{
                          fontSize: "14px",
                          fontWeight: "700",
                          color: "#FF8A00",
                          margin: "15px 0px",
                        }}
                      >
                        {schoolLoginName || "Your School"}
                      </p>
                      <p
                        style={{
                          fontSize: "14px",
                          fontWeight: "500",
                          color: "#666666",
                        }}
                      >
                        Your school is already registered with us. Sign in with
                        the details provided by your school
                      </p>
                    </div>
                    <div className="space-50"></div>
                    <button onClick={() => handleRedirect()}>Sign In</button>
                    {/* </form> */}
                  </div>
                )}

                <div className="download-app">
                  <p>For Best Experience Download AcadAlly Student App</p>
                  <Link href="https://apps.apple.com/in/app/acadally-learning-companion/id6447542429" style={{ textDecoration: "none" , marginRight: "10px" }} className="ios-link">
                    <Image
                      src={ios}
                      alt="QR Code"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </Link>
                  <Link href="https://play.google.com/store/apps/details?id=com.rap.acadally" style={{ textDecoration: "none" }} className="android-link">
                    <Image
                      src={android}
                      alt="QR Code"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isLoader ? <Loader /> : ""}
    </>
  );
}
export default Signup;
