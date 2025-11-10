"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ios from "../../../../public/images/ios-black.svg";
import android from "../../../../public/images/android-black.svg";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import SuccesPopup from "../../../../public/images/teacher/SuccesPopup.svg";
import Whatsappicon from "../../../../public/images/whatsappicon.svg";
import SchoolSignin from "../../../../public/images/SchoolSignin.png";
import axios from "axios";
import { useRouter } from "next/navigation";
import Loader from "../../components/Loader";
import Select, { components } from "react-select";
import { FaAngleDown } from "react-icons/fa6";
import Link from "next/link";
import moengage from "@moengage/web-sdk";
import axiosInstance from "../../auth";
import LoginCarouselLayout from "../../components/LoginCarouselLayout";

function Signup() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const API_SESSION_ID = process.env.NEXT_PUBLIC_ONBOARDING_SESSION_ID;
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [showSchoolLoginBox, setShowSchoolLoginBox] = useState(false);
  const [schoolLoginName, setSchoolLoginName] = useState("");
  const [userOtp, setUserOtp] = useState(new Array(6).fill(""));

  const NoClearIndicator = (props) => null;

  const [currentStep, setCurrentStep] = useState(1);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [grade, setGrade] = useState("");
  const [board, setBoard] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [city, setCity] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cityOptions, setCityOptions] = useState([]);
  const [registrationId, setRegistrationId] = useState(null);
  const [resendTimer, setResendTimer] = useState(0);
  const [canResend, setCanResend] = useState(true);
  const [schoolOptions, setSchoolOptions] = useState([]);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [otpError, setOtpError] = useState(false);
  const [otpErrorMessage, setOtpErrorMessage] = useState("");
  const [NameError, setNameError] = useState("");
  const [gradeError, setGradeError] = useState("");
  const [schoolError, setSchoolError] = useState("");
  const [cityError, setCityError] = useState("");
  const [schoolFetchError, setSchoolFetchError] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");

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
        allCities.sort((a, b) => a.label.localeCompare(b.label));
        setCityOptions(allCities);
      } catch (error) {
        setCityOptions([]);
        console.error("Error fetching cities:", error);
      }
    };
    fetchCities();
  }, []);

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

  const handleResendOtp = async () => {
    if (!registrationId || !phoneNumber) return;
    try {
      await axios.post(`${leapApiUrl}onboarding/b2c/register/`, {
        step: 6,
        registration_id: registrationId,
        phone_number: phoneNumber,
      });
      setResendTimer(30);
      setCanResend(false);
    } catch (error) {
      console.error("Error resending OTP:", error);
    }
    setIsLoader(false);
  };

  const handleStepSubmit = async (value) => {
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
      };
    } else if (currentStep === 2) {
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
      moengage.track_event("board_selected", {
        registration_id: registrationId,
        board: value,
      });
      payload = {
        step: 3,
        registration_id: registrationId,
        board: value,
      };
    } else if (currentStep === 4) {
      moengage.track_event("city_selected", {
        registration_id: registrationId,
        city: cityOptions.find((opt) => opt.value === city)?.label || "",
      });
      payload = {
        step: 4,
        registration_id: registrationId,
        city: city,
      };
    } else if (currentStep === 5) {
      const isDropdownSchool =
        selectedSchool &&
        schoolOptions.some((opt) => opt.value === selectedSchool.value);
      if (
        isDropdownSchool &&
        selectedSchool.value &&
        !isNaN(selectedSchool.value)
      ) {
        try {
          setIsLoader(true);
          const checkGradeRes = await axios.get(
            `${leapApiUrl}onboarding/schools/check-grade/?school_id=${selectedSchool.value}&grade=${grade}&school_city=${city}`
          );
          setIsLoader(false);
          const checkData = checkGradeRes.data?.data;
          if (checkData?.should_login) {
            moengage.track_event("school_login_popup_clicked", {
              registration_id: registrationId,
              city: cityOptions.find((opt) => opt.value === city)?.label || "",
              school_name: selectedSchool.label,
            });
            setSchoolLoginName(selectedSchool.label);
            setShowSchoolLoginBox(true);
            return;
          } else {
            setShowSchoolLoginBox(false);
          }
        } catch (err) {
          setIsLoader(false);
          setShowSchoolLoginBox(false);
          const errorMessage = err.response?.data?.message || "Unable to verify school details. Please try again.";
          setSchoolFetchError(errorMessage);
          console.error("Error checking grade:", err);
          return;
        }
      } else {
        setShowSchoolLoginBox(false);
      }
      setSchoolFetchError("");
      moengage.track_event("school_selected", {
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
      moengage.add_mobile(phoneNumber);
      moengage.track_event("mobile_number_entered", {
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
        otp: userOtp.join(""),
      };
    }

    let apiUrl = `${leapApiUrl}onboarding/b2c/register/`;
    try {
      setIsLoader(true);
      const response = await axios.post(apiUrl, payload);
      setIsLoader(false);
      setOtpError(false);
      setOtpErrorMessage("");

      if (response.data?.data?.registration_id) {
        setRegistrationId(response?.data?.data?.registration_id);
      }

      if (
        currentStep == 7 &&
        response.data?.status?.toLowerCase() == "success"
      ) {
        moengage.track_event("sign_up_successful", {
          user_id: response.data.data.user_details.student_details.user_id,
          registration_id: registrationId,
          city: cityOptions.find((opt) => opt.value === city)?.label || "",
          school_name: schoolName,
          phone_number: phoneNumber,
          otp: userOtp.join(""),
        });
        const tokens = response.data.data.tokens;
        if (tokens) {
          localStorage.removeItem("userData");
          localStorage.setItem("accessToken", tokens.access);
          localStorage.setItem("role", "student");
          localStorage.setItem("refreshToken", tokens.refresh);
        }
        router.push("/student");
        return;
      }

      if (currentStep < 8) {
        setCurrentStep(currentStep + 1);
        if (currentStep === 6) {
          setResendTimer(30);
          setCanResend(false);
        }
      }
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
      console.error(error);
    }
  };

  const fetchSchoolList = async (cityId = null) => {
    try {
      let url = `${leapApiUrl}onboarding/schools/basic/?session_id=${API_SESSION_ID}`;
      if (cityId) {
        url += `&city_id=${cityId}`;
      }

      const response = await axios.get(url);
      const schools = response?.data?.data || [];
      const formattedSchools = schools.map((school) => ({
        value: school.school_id,
        label: school.school_name,
      }));

      setSchoolOptions(formattedSchools);
      setSchoolFetchError("");
      setCityError("");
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

      if (key === "Backspace" && index > 0) {
        document.getElementById(`otp-input-${index - 1}`).focus();
      }
    }
  };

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
      <LoginCarouselLayout>
        <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
          {showSchoolLoginBox === false && (
            <div className="bg-white p-4 sm:p-6 rounded-lg flex flex-col items-center text-center max-w-md w-full min-h-[400px]">
              <div className="w-full flex-1 flex flex-col">
                {/* Header with Back Button */}
                <div className="flex items-center mb-5 gap-2.5">
                  {currentStep === 1 ? (
                    <div
                      onClick={() => router.push("/login/student")}
                      className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center p-1.5 rounded-md bg-[#FF8A00] cursor-pointer"
                    >
                      <Image src={backArrowImg} alt="Back" className="w-4 sm:w-6" />
                    </div>
                  ) : currentStep !== 8 ? (
                    <div
                      className="w-10 h-10 flex items-center justify-center p-1.5 rounded-md bg-[#FF8A00] cursor-pointer"
                      onClick={() => {
                        setCurrentStep(currentStep - 1);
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
                      <Image src={backArrowImg} alt="Back" className="w-6" />
                    </div>
                  ) : null}

                  <h2 className="text-[#535353] text-lg md:text-xl font-semibold m-0">
                    {currentStep === 1 && "Enter your child's name"}
                    {currentStep === 2 && "Select your Grade"}
                    {currentStep === 3 && "Select your Board"}
                    {currentStep === 4 && "Select your City"}
                    {currentStep === 5 && "Enter your School Name"}
                    {currentStep === 6 && "Enter your Mobile Number"}
                    {currentStep === 7 && "Enter Verification Code"}
                  </h2>
                </div>

                {/* Form Content */}
                <div className="flex-1">
                  {/* Step 1: Name */}
                  {currentStep === 1 && (
                    <div className="space-y-6 mb-4">
                      <div>
                        <label className="block text-[#666666] text-sm font-medium mb-1 text-left">First Name</label>
                        <input
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className={`w-full h-10 sm:h-12 border rounded-lg px-4 text-sm sm:text-base text-[#333] focus:outline-none ${NameError ? 'border-[#e53935]' : 'border-[#FFD3A2]'
                            }`}
                        />
                      </div>
                      <div>
                        <label className="block text-[#666666] text-sm font-medium mb-1 text-left">Last Name</label>
                        <input
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className={`w-full h-10 sm:h-12 border rounded-lg px-4 text-sm sm:text-base text-[#333] focus:outline-none ${NameError ? 'border-[#e53935]' : 'border-[#FFD3A2]'
                            }`}
                        />
                      </div>
                      {NameError && (
                        <div className="text-[#e53935] text-xs text-right mt-1">{NameError}</div>
                      )}
                    </div>
                  )}

                  {/* Step 2: Grade */}
                  {currentStep === 2 && (
                    <>
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        {["6", "7", "8", "9", "10"].map((g) => (
                          <div
                            key={g}
                            className={`h-20 flex items-center justify-center border rounded-lg text-lg font-medium cursor-pointer transition-all ${grade === g
                              ? 'bg-[#FFF4E6] border-[#FF8A00] text-[#FF8A00]'
                              : 'border-[#E0E0E0] text-[#535353]'
                              }`}
                            onClick={() => {
                              setGrade(g);
                              setCurrentStep(3);
                              handleStepSubmit(g);
                            }}
                          >
                            {g}<sup>th</sup>
                          </div>
                        ))}
                      </div>
                      {gradeError && (
                        <div className="text-[#e53935] text-xs text-right mt-1">{gradeError}</div>
                      )}
                    </>
                  )}

                  {/* Step 3: Board */}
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
                          <div className="flex justify-center gap-4 mb-6">
                            {boards.map((b) => (
                              <div
                                key={b.id}
                                className={`w-[48%] h-[120px] flex flex-col items-center justify-center border rounded-lg cursor-pointer p-4 transition-all ${board === b.id
                                  ? 'bg-[#FFF4E6] border-[#FF8A00]'
                                  : 'border-[#E0E0E0]'
                                  }`}
                                onClick={() => {
                                  setBoard(b.id);
                                  setCurrentStep(4);
                                  handleStepSubmit(b.id);
                                }}
                              >
                                <div className={`w-12 h-12 mb-3 bg-no-repeat bg-center bg-contain ${b.icon}`} style={{
                                  backgroundImage: b.icon === 'cbse-icon' ? "url('/images/cbse-icon.svg')" : "url('/images/icse-icon.svg')"
                                }}></div>
                                <div className="text-base font-semibold text-[#535353]">{b.id}</div>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                      {schoolError && (
                        <div className="text-[#e53935] text-xs text-right mt-1">{schoolError}</div>
                      )}
                    </>
                  )}

                  {/* Step 4: City */}
                  {currentStep === 4 && (
                    <div>
                      <label className="block text-[#666666] text-sm font-medium mb-2 text-left">City</label>
                      <div className="select-container">
                        <Select
                          value={cityOptions.find((opt) => opt.value === city) || null}
                          onChange={(selected) => {
                            setCity(selected ? selected.value : "");
                            setCityError("");
                            setSelectedSchool(null);
                            setSchoolName("");
                            setSchoolOptions([]);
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
                        <div className="text-[#e53935] text-xs text-right mt-1">{cityError}</div>
                      )}
                    </div>
                  )}

                  {/* Step 5: School */}
                  {currentStep === 5 && (
                    <div>
                      <label className="block text-[#666666] text-sm font-medium mb-2 text-left">School Name</label>
                      <div className="select-container">
                        <Select
                          value={selectedSchool}
                          onChange={handleSchoolChange}
                          options={schoolOptions}
                          placeholder="Select or search for your school"
                          styles={customStyles}
                          components={{
                            DropdownIndicator,
                            ClearIndicator: NoClearIndicator,
                          }}
                          menuPosition="fixed"
                          isSearchable={true}
                          isClearable={true}
                          noOptionsMessage={() => null}
                          onInputChange={(inputValue, { action }) => {
                            if (action === "input-change" && inputValue !== undefined) {
                              const validPattern = /^[A-Za-z0-9\-',. ]+$/;
                              const notOnlyNumbers = !/^\d+$/.test(inputValue);
                              if (inputValue && validPattern.test(inputValue) && notOnlyNumbers) {
                                setSelectedSchool({
                                  label: inputValue,
                                  value: inputValue,
                                });
                                setSchoolName(inputValue);
                                setSchoolFetchError("");
                              } else if (/^\d+$/.test(inputValue)) {
                                setSelectedSchool(null);
                                setSchoolName("");
                                setSchoolFetchError("School name cannot be only numbers.");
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
                        <div className="text-[#e53935] text-xs text-right mt-1">{schoolFetchError}</div>
                      )}
                    </div>
                  )}

                  {/* Step 6: Phone */}
                  {currentStep === 6 && (
                    <>
                      <div>
                        <label className="block text-[#666666] text-sm font-medium mb-2 text-left">Mobile Number</label>
                        <div className="flex items-center border border-[#FFD3A2] rounded-lg overflow-hidden">
                          <div className="flex items-center px-3 bg-[#FFF9F2] h-12 border-r border-[#FFD3A2]">
                            <span className="text-base text-[#535353] mr-2">+91</span>
                          </div>
                          <input
                            type="text"
                            placeholder=""
                            value={phoneNumber}
                            maxLength={10}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, "");
                              setPhoneNumber(val.slice(0, 10));
                            }}
                            className="flex-1 border-none h-12 px-4 text-base focus:outline-none"
                          />
                          <div className="px-2">
                            <Image src={Whatsappicon} alt="Whatsapp Icon" width={30} height={30} />
                          </div>
                        </div>
                        <p className="text-xs text-[#666666] text-right mt-1 m-0">Please ensure this number is available on Whatsapp</p>
                      </div>
                      {whatsappNumber && (
                        <div className="text-[#e53935] text-xs text-right mt-1">{whatsappNumber}</div>
                      )}
                    </>
                  )}

                  {/* Step 7: OTP */}
                  {currentStep === 7 && (
                    <>
                      <p className="text-[#666666] text-base text-center mb-6 w-4/5 mx-auto">
                        Please enter the 6-digit code sent to the WhatsApp number you provided
                      </p>
                      <div className="text-[#FF8A00] font-semibold text-base text-center mb-6">
                        +91 {phoneNumber}
                      </div>
                      <div className="mb-6">
                        <label className="block text-[#666666] text-sm font-medium mb-2">Verification code</label>
                        <div className="flex gap-2 justify-center">
                          {userOtp.map((digit, i) => (
                            <div key={i} className={`${otpError ? 'whatsapp-error-input' : ''}`}>
                              <input
                                id={`otp-input-${i}`}
                                className={`w-12 h-12 text-center text-lg font-semibold border rounded-lg focus:outline-none ${otpError ? 'border-[#ff3b30] bg-[#fff5f5]' : 'border-[#FFD3A2]'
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
                          <div className="text-[#E95436] text-xs text-right mt-2 mr-10">{otpErrorMessage}</div>
                        )}
                      </div>
                    </>
                  )}

                  {/* Step 8: Success */}
                  {currentStep === 8 && (
                    <div className="text-center py-10">
                      <Image src={SuccesPopup} alt="Success Icon" width={80} height={80} className="mx-auto mb-5" />
                      <h3 className="text-[#666666] my-5 text-xl">Yay!</h3>
                      <p className="text-[#666666] text-base">Your account has been created successfully.</p>
                    </div>
                  )}
                </div>

              </div>

              {/* Footer Actions - Always at bottom */}
              <div className="w-full mt-2">
                {currentStep < 7 && currentStep !== 2 && currentStep !== 3 && (
                  <>
                    <button
                      className="w-full h-10 sm:h-12 bg-[#FF8A00] border-none rounded-lg text-white text-base font-semibold cursor-pointer shadow-[0_4px_0_#CC7700] mb-6 transition-colors hover:bg-[#F57F00]"
                      onClick={() => handleStepSubmit(null)}
                      disabled={
                        (currentStep === 4 && (!city || cityError)) ||
                        (currentStep === 5 && !!schoolFetchError)
                      }
                    >
                      {currentStep === 6 ? "Send OTP" : "Continue"}
                    </button>

                    {currentStep === 6 && (
                      <div className="text-sm text-[#666666] text-center mb-2 sm:mb-4">
                        By Signing Up, you agree to our
                        <Link href={"/login/term?id=0"} target="_blank" rel="noopener noreferrer" className="text-[#FF8A00] font-semibold no-underline"> Privacy Policy</Link>{" "}
                        and{" "}
                        <Link href={"/login/term?id=1"} target="_blank" rel="noopener noreferrer" className="text-[#FF8A00] font-semibold no-underline">Terms and Conditions</Link>
                      </div>
                    )}
                  </>
                )}

                {currentStep === 7 && (
                  <>
                    <button
                      className="w-full h-12 bg-[#FF8A00] border-none rounded-lg text-white text-base font-semibold cursor-pointer shadow-[0_4px_0_#CC7700] mb-6 transition-colors hover:bg-[#F57F00]"
                      onClick={() => handleStepSubmit(null)}
                    >
                      Let&apos;s Get Started
                    </button>

                    <div className="text-center mt-4">
                      {resendTimer > 0 ? (
                        <div className="text-[#666666] text-sm mb-2 font-medium">
                          Resend OTP in {resendTimer}s
                        </div>
                      ) : (
                        <div
                          className={`text-sm font-semibold underline ${canResend ? 'text-[#FF8A00] cursor-pointer' : 'text-[#999999] cursor-not-allowed opacity-50'}`}
                          onClick={canResend ? handleResendOtp : undefined}
                        >
                          Resend
                        </div>
                      )}
                    </div>
                  </>
                )}

                {currentStep < 7 && (
                  <>
                    <div className="flex items-center justify-between gap-2 mt-2.5">
                      <div className="text-sm">
                        <span className="text-[#6FCF97]">{currentStep}</span> of 6
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#666666] text-sm font-semibold">Already registered ?</span>
                        <div className="text-[#FF8A00] text-sm font-semibold underline cursor-pointer">
                          <span onClick={() => { handleRedirect(); }}>Sign In</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-1">
                      <div className="flex gap-1.5">
                        {[...Array(6)].map((_, index) => (
                          <div
                            key={index}
                            className={`h-1.5 flex-1 rounded-sm ${index < currentStep ? 'bg-[#6FCF97]' : 'bg-[#E0E0E0]'
                              }`}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {showSchoolLoginBox && (
            <div className="bg-white p-4 sm:p-6 rounded-lg flex flex-col justify-center items-center text-center max-w-md w-full">
              <div>
                <Image src={SchoolSignin} alt="" style={{ maxWidth: "430px", height: "auto" }} />
              </div>
              <div className="my-8">
                <h2 className="text-[#535353] text-2xl font-semibold my-8">Hey Explorer!</h2>
                <p className="text-sm font-bold text-[#FF8A00] my-4">{schoolLoginName || "Your School"}</p>
                <p className="text-sm font-medium text-[#666666]">
                  Your school is already registered with us. Sign in with the details provided by your school
                </p>
              </div>
              <div className="h-12" />
              <button
                onClick={() => handleRedirect()}
                className="w-full h-12 bg-[#FF8A00] border-none rounded-lg text-white text-base font-semibold cursor-pointer shadow-[0_4px_0_#CC7700] transition-colors hover:bg-[#F57F00]"
              >
                Sign In
              </button>
            </div>
          )}

          {/* Download App Section */}
          <div className="w-full mt-8 flex flex-col md:flex-row items-center md:items-start gap-4 max-w-md">
            <p className="text-[#ff8a00] font-bold text-sm text-center md:text-left md:flex-1">
              For Best Experience Download AcadAlly Student App
            </p>
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <Image src={ios} alt="iOS App Store" className="w-16 h-16 sm:w-20 sm:h-20" />
              </div>
              <div className="flex flex-col items-center">
                <Image src={android} alt="Google Play Store" className="w-16 h-16 sm:w-20 sm:h-20" />
              </div>
            </div>
          </div>
        </div>
      </LoginCarouselLayout>
      {isLoader ? <Loader /> : ""}
    </>
  );
}
export default Signup;
