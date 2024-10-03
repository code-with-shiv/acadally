"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SchoolLogo from "../../../public/images/school_user.svg";
import SchoolCam from "../../../public/images/school_cam.svg";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CiCalendar } from "react-icons/ci";
import { FaAngleDown } from "react-icons/fa6";
import Select, { components } from "react-select";
import axios from "axios";
import { useRouter } from "next/navigation";

// Custom Dropdown Indicator
const DropdownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props}>
      <FaAngleDown color="#ff8a00" />
    </components.DropdownIndicator>
  );
};
const customStyles = {
  control: (base) => ({
    ...base,
    width: "100%",
    padding: "10px",
    borderColor: "#dcdcdc",
    boxShadow: "none",
    borderRadius: "5px",
    fontSize: "16px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    minHeight: "50px", // Ensure the control doesn't grow
    maxHeight: "50px", // Limit the max height
    overflow: "hidden", // Hide overflowed content
  }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
  menu: (base) => ({
    ...base,
    zIndex: 9999,
    width: "100%",
  }),
  placeholder: (base) => ({
    ...base,
    color: "rgba(179, 179, 179, 1)",
    fontWeight: "700",
    fontSize: "16px",
    overflow: "hidden", // Prevent overflowing
    whiteSpace: "nowrap", // Prevent the text from wrapping
    textOverflow: "ellipsis", // Add ellipsis for long placeholders
    maxHeight: "100%", // Limit placeholder height to not expand the dropdown
  }),
  singleValue: (base) => ({
    ...base,
    color: "rgba(83, 83, 83, 1)",
    fontWeight: "700",
    fontSize: "16px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "#ff8a00",
    padding: "0 8px",
  }),
  option: (styles, { isSelected }) => ({
    ...styles,
    backgroundColor: isSelected ? "rgba(253, 229, 202, 1)" : "#fff",
    color: isSelected ? "#ff8a00" : "#000",
    ":hover": {
      backgroundColor: "rgba(253, 229, 202, 1)",
      color: "#ff8a00",
    },
  }),
};

export default function SchoolCreation() {
  //   const [startDate, setStartDate] = useState(null);
  //   const [endDate, setEndDate] = useState(null);

  //   const [academicSession, setAcademicSession] = useState("");
  //   const [schoolType, setSchoolType] = useState("");
  //   const [board, setBoard] = useState("");

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [schoolName, setSchoolName] = useState("");
  const [schoolCode, setSchoolCode] = useState("");
  const [academicSession, setAcademicSession] = useState("");
  const [schoolType, setSchoolType] = useState("");
  const [board, setBoard] = useState("");
  const [address, setAddress] = useState("");
  const [location, setLocation] = useState("");
  const [country, setCountry] = useState("");
  const [postCode, setPostCode] = useState("");
  const [schoolId, setschoolId] = useState("");
  const [base64Image, setBase64Image] = useState("");
  const [errors, setErrors] = useState({});
  const [is_disable, setIs_disable] = useState();
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploadImage, setUploadImage] = useState(null);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const fileInputRef = useRef(null);
  // Checkbox states for activity types
  const router = useRouter();
  const [activityTypes, setActivityTypes] = useState({
    readinessQuiz: true,
    topicQuest: true,
    videos: true,
    milestoneQuiz: true,
    remediationQuiz: true,
  });

  const academicSessions = [
    { label: "2021 - 2022", value: "2021-2022" },
    { label: "2022 - 2023", value: "2022-2023" },
    { label: "2023 - 2024", value: "2023-2024" },
    { label: "2024 - 2025", value: "2024-2025" },
  ];
  const schoolTypes = [
    { label: "Paid", value: "Paid" },
    { label: "Pilot", value: "Pilot" },
  ];

  const boards = [
    { label: "CBSE", value: "CBSE" },
    { label: "ICSE", value: "ICSE" },

  ];

  //   const handleSubmit = () => {
  //     const formData = {
  //       schoolName,
  //       schoolCode,
  //       schoolType,
  //       board,
  //       address,
  //       location,
  //       country,
  //       postCode,
  //       academicSession,
  //       startDate,
  //       endDate,
  //       activityTypes
  //     };

  //     console.log("Form Data:", formData);
  //     // Send this data to your API or handle it as needed
  //   };

  //   // Handle checkbox change
  //   const handleCheckboxChange = (e) => {
  //     setActivityTypes({
  //       ...activityTypes,
  //       [e.target.name]: e.target.checked
  //     });
  //   };

  // const validateForm = () => {
  //     const newErrors = {};
  //     if (!schoolName) newErrors.schoolName = "School Name is required";
  //     if (!schoolCode) newErrors.schoolCode = "School Code is required";
  //     if (!schoolType) newErrors.schoolType = "School Type is required";
  //     if (!board) newErrors.board = "Board is required";
  //     if (!address) newErrors.address = "Address is required";
  //     if (!location) newErrors.location = "Location is required";
  //     if (!country) newErrors.country = "Country is required";
  //     if (!postCode) newErrors.postCode = "Post Code is required";
  //     if (!academicSession) newErrors.academicSession = "Academic Session is required";
  //     if (!startDate) newErrors.startDate = "Session Start date is required";
  //     if (!endDate) newErrors.endDate = "Session End date is required";

  //     setErrors(newErrors);
  //     return Object.keys(newErrors).length === 0;
  //   };

  const checkAllFieldsEmpty = () => {
    if (
      !schoolName &&
      !schoolCode &&
      !academicSession &&
      !schoolType &&
      !board &&
      !address &&
      !location &&
      !country &&
      !postCode &&
      !startDate &&
      !endDate
      //   && !Object.values(activityTypes).some(value => value === true)
    ) {
      setIsSubmitDisabled(true);
    } else {
      setIsSubmitDisabled(false);
    }
  };

  useEffect(() => {
    checkAllFieldsEmpty();
  }, [
    schoolName,
    schoolCode,
    academicSession,
    schoolType,
    board,
    address,
    location,
    country,
    postCode,
    startDate,
    endDate,
  ]); //activityTypes

  // Handle form submission
  const handleSubmit = async (nextres) => {
    // if (!validateForm()) {
    //   return;
    // }
console.log(nextres);
if(nextres){
console.log("nextstep");
}else{
  console.log("nextstepdata");
}
    // console.log(selectedImage);
    const schoolData = {
      school_name: schoolName,
      school_shortcode: schoolCode,
      school_logo: uploadImage,
      school_type: schoolType,
      school_board: board,
      school_address: address,
      school_city: location,
      school_country: country,
      school_pincode: postCode,
      enabled_features: {
        is_enabled_CRQ: activityTypes.readinessQuiz,
        is_enabled_PE: activityTypes.topicQuest,
        is_enabled_CLT: activityTypes.milestoneQuiz,
        is_enabled_video: activityTypes.videos,
        is_enabled_PAA: activityTypes.remediationQuiz,
      },
      academic_session: academicSession,
      session_start: startDate ? startDate.toISOString().split("T")[0] : null,
      session_end: endDate ? endDate.toISOString().split("T")[0] : null,
      // Add school_logo if needed
    };

    // console.log(schoolData);

    const formData = new FormData();

    formData.append("school_name", schoolName);
    formData.append("school_shortcode", schoolCode);
    formData.append("school_type", schoolType);
    formData.append("school_board", board);
    formData.append("school_address", address);
    formData.append("school_city", location);
    formData.append("school_country", country);
    formData.append("school_pincode", postCode);

    // Add enabled features
    formData.append(
      "enabled_features.is_enabled_CRQ",
      activityTypes.readinessQuiz
    );
    formData.append("enabled_features.is_enabled_PE", activityTypes.topicQuest);
    formData.append(
      "enabled_features.is_enabled_CLT",
      activityTypes.milestoneQuiz
    );
    formData.append("enabled_features.is_enabled_video", activityTypes.videos);
    formData.append(
      "enabled_features.is_enabled_PAA",
      activityTypes.remediationQuiz
    );

    // Handle dates
    formData.append("academic_session", academicSession);
    formData.append(
      "session_start",
      startDate ? startDate.toISOString().split("T")[0] : null
    );
    formData.append(
      "session_end",
      endDate ? endDate.toISOString().split("T")[0] : null
    );
    formData.append("school_logo", uploadImage);
    console.log(uploadImage);
    // Optionally, include the school_logo if it's available
    // if (schoolLogoFile) {
    // //     formData.append('school_logo', schoolLogoFile);
    // //   }
    // formData.append("school_logo", fileInput.files[0]); // If uploading a file selectedImage
    // or
    // formData.append("school_logo", base64String);  // If using base64 string

    // Function to send form data
    async function createSchool() {
      //     console.log('test1');
      // console.log(formData);
      // console.log('test1');
      // `Bearer ${yourBearerToken}`
      const yourBearerToken =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3NjkzNzk2LCJpYXQiOjE3Mjc2OTAxOTYsImp0aSI6IjE5OWZlY2RiZGVmNDQwODFiZTZmZDliNTIzMGQwMzQ2IiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.VI0QNSQYtvCF_dikwqCbKx7fbxFBtKemCSA7pTQh-30";
      try {
        const response = await axios.post(
          "https://leap2.acadally.com/onboarding/schools/",
          formData,
          {
            headers: {
              Authorization: `Bearer ${yourBearerToken}`, // Replace with your token
              "Content-Type": "multipart/form-data",
            },
          }
        );
        console.log(response);
        if (response.status == 201) {
          setschoolId(response.data);
          console.log("School created successfully:", response.data);
          console.log("School id successfully:", response.data.data.public_id);
          if(nextres == 1){
          router.push(`/onboarding/createclass?schoolname=${schoolName}&schoolcode=${schoolCode}&board=${board}&schoolid=${response.data.data.public_id}`);
          
          }
          // setschoolId
          // Handle success (e.g., show success message or redirect)
        }
      } catch (error) {
        console.error(
          "Error creating school:",
          error.response?.data || error.message
        );
        // Handle error (e.g., show error message)
      }
    }

    createSchool();
  };

  // Handle checkbox change
  const handleCheckboxChange = (e) => {
    setActivityTypes({
      ...activityTypes,
      [e.target.name]: e.target.checked,
    });
  };

  const handleDivClick = () => {
    fileInputRef.current.click(); // Trigger click event on file input
  };
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    console.log("11");
    console.log(file);
    console.log("11");
    if (file) {
      const imageUrl = URL.createObjectURL(file); // Create a temporary URL to preview the image
      setSelectedImage(imageUrl);
      setUploadImage(file);
      // setSelectedImage(file);
    }
  };

  //   useEffect(() => {
  //     // URL of the image you want to convert
  //     // const imageUrl = 'http://localhost:3000/71faba77-2994-4c41-bf45-5459ba88f283';

  //     // Function to fetch the image and convert to base64
  //     const convertToBase64 = async (url) => {
  //       try {
  //         const response = await fetch(url);
  //         const blob = await response.blob(); // Get the image as a binary blob
  //         const reader = new FileReader();

  //         // Convert the blob to a base64 string
  //         reader.onloadend = () => {
  //           const base64String = reader.result;
  //           setBase64Image(base64String);
  //         };

  //         reader.readAsDataURL(blob); // Start reading the blob as Data URL
  //         console.log(base64Image);
  //       } catch (error) {
  //         console.error('Error converting image to base64:', error);
  //       }
  //     };

  //     convertToBase64(selectedImage);
  //   }, []);

  return (
    <div className="right_content">
      <div className="sch-creation-container">
        <div className="left-section">
          <Link href="/admin" className="link-button">
            {" "}
            <FaArrowLeft />
          </Link>
          <span>Create School</span>
        </div>
        <div className="right-section">
          <div className="step active">
            <div className="circle">1</div>
            <span>School Creation</span>
            <div className="line"></div>
          </div>
          <div className="step">
            <div className="circle">2</div>
            <span>Class Creation</span>
            <div className="line"></div>
          </div>
          <div className="step">
            <div className="circle">3</div>
            <span>Class Grouping</span>
          </div>
        </div>
      </div>

      <div className="creation-wreaper">
        <div className="formSection">
          {/* <div className="schoolLogo">
            <Image src={SchoolLogo} alt="School logo" className="school_logo" />
            <Image src={SchoolCam} alt="School cam" className="school_cam" />
            
            <p>School Logo</p>
          </div> */}

          {/* School Logo Upload Section */}

          <div className="school_box">
            <div
              className="schoolLogo"
              onClick={handleDivClick}
              style={{ cursor: "pointer" }}
            >
              {selectedImage ? (
                <Image
                  src={selectedImage}
                  alt="Uploaded School Logo"
                  className="school_logo"
                  width={100}
                  height={100}
                />
              ) : (
                <>
                  <Image
                    src={SchoolLogo}
                    alt="School logo"
                    className="school_logo"
                  />
                  <Image
                    src={SchoolCam}
                    alt="School cam"
                    className="school_cam"
                  />
                </>
              )}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }} // Hide the file input
                onChange={handleImageUpload}
                accept="image/*"
              />

              {/* <img src={selectedImage} /> */}
            </div>
            <p>School Logo</p>
          </div>

          <div className="formGroup">
            <div className="formRow">
              <div className="inputGroup">
                <label>School Name</label>
                <input
                  type="text"
                  placeholder="Enter School Name"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  required
                />
                {/* {errors.schoolName && <span className="error">{errors.schoolName}</span>} */}
              </div>
              <div className="inputGroup">
                <label>School Code</label>
                <input
                  type="text"
                  placeholder="School Code"
                  value={schoolCode}
                  onChange={(e) => setSchoolCode(e.target.value)}
                />
                {/* {errors.schoolCode && <span className="error">{errors.schoolCode}</span>} */}
              </div>

              <div className="inputGroup">
                <label>School Type</label>
                <div className="select-container">
                  <Select
                    value={schoolTypes.find(
                      (type) => type.value === schoolType
                    )}
                    onChange={(selectedOption) =>
                      setSchoolType(selectedOption.value)
                    }
                    options={schoolTypes}
                    placeholder="Select School Type"
                    styles={customStyles}
                    components={{ DropdownIndicator }}
                    menuPosition="fixed"
                  />
                  {/* {errors.schoolType && <span className="error">{errors.schoolType}</span>} */}
                </div>
              </div>
            </div>

            <div className="formRow">
              <div className="inputGroup">
                <label>Board</label>
                <div className="select-container">
                  <Select
                    value={boards.find((board) => board.value === board)}
                    onChange={(selectedOption) =>
                      setBoard(selectedOption.value)
                    }
                    options={boards}
                    placeholder="Select Board"
                    styles={customStyles}
                    components={{ DropdownIndicator }}
                    menuPosition="fixed"
                  />
                  {/* {errors.board && <span className="error">{errors.board}</span>} */}
                </div>
              </div>
              <div className="inputGroup">
                <label>Address</label>
                <input
                  type="text"
                  placeholder="Enter Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                {/* {errors.address && <span className="error">{errors.address}</span>} */}
              </div>
              <div className="inputGroup">
                <label>Location</label>
                <input
                  type="text"
                  placeholder="Enter Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                {/* {errors.location && <span className="error">{errors.location}</span>} */}
              </div>
            </div>

            <div className="formRow">
              <div className="inputGroup">
                <label>Country</label>
                <input
                  type="text"
                  placeholder="Enter Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
                {/* {errors.country && <span className="error">{errors.country}</span>} */}
              </div>
              <div className="inputGroup">
                <label>Post Code</label>
                <input
                  type="text"
                  placeholder="Enter Post Code"
                  value={postCode}
                  onChange={(e) => setPostCode(e.target.value)}
                />
                {/* {errors.postCode && <span className="error">{errors.postCode}</span>} */}
              </div>
              <div className="inputGroup"></div>
            </div>
          </div>
        </div>

        {/* ====================================== */}

        {/* <span style={{marginBottom:"20px"}}> Academic Session </span> */}
        <h3>Academic Session</h3>
        <div className="formSection">
          <div className="formRow">
            <div className="inputGroup">
              <label>Academic Session</label>
              <div className="select-container">
                <Select
                  value={academicSessions.find(
                    (session) => session.value === academicSession
                  )}
                  onChange={(selectedOption) =>
                    setAcademicSession(selectedOption.value)
                  }
                  options={academicSessions}
                  placeholder="Select Academic Session"
                  styles={customStyles}
                  components={{ DropdownIndicator }}
                  menuPosition="fixed"
                />
                {/* {errors.academicSession && <span className="error">{errors.academicSession}</span>} */}
              </div>
            </div>
            <div className="inputGroup">
              <label>Session Start</label>
              <div className="datepicker-container">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  placeholderText="Select Session Start"
                  dateFormat="dd MMMM yyyy"
                  className="select-dropdown"
                />
                <CiCalendar className="calendar-icon" />
                {/* {errors.startDate && <span className="error">{errors.startDate}</span>} */}
              </div>
            </div>
            <div className="inputGroup">
              <label>Session End</label>
              <div className="datepicker-container">
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  placeholderText="Select Session End"
                  dateFormat="dd MMMM yyyy"
                  className="select-dropdown"
                />
                <CiCalendar className="calendar-icon" />

                {/* {errors.endDate && <span className="error">{errors.endDate}</span>} */}
              </div>
            </div>
          </div>
        </div>

        {/* <span style={{marginBottom:"20px"}}>Activity Types</span> */}
        <h3>Activity Types</h3>
        <div className="formSection">
          <div className="checkboxGroup">
            <label>
              <input
                type="checkbox"
                name="readinessQuiz"
                checked={activityTypes.readinessQuiz}
                onChange={handleCheckboxChange}
              />{" "}
              Readiness Quiz
            </label>
            <label>
              <input
                type="checkbox"
                name="topicQuest"
                checked={activityTypes.topicQuest}
                onChange={handleCheckboxChange}
              />{" "}
              Topic Quest
            </label>
            <label>
              <input
                type="checkbox"
                name="videos"
                checked={activityTypes.videos}
                onChange={handleCheckboxChange}
              />{" "}
              Videos
            </label>
            <label>
              <input
                type="checkbox"
                name="milestoneQuiz"
                checked={activityTypes.milestoneQuiz}
                onChange={handleCheckboxChange}
              />{" "}
              Milestone Quiz
            </label>
            <label>
              <input
                type="checkbox"
                name="remediationQuiz"
                checked={activityTypes.remediationQuiz}
                onChange={handleCheckboxChange}
              />{" "}
              Remediation Quiz
            </label>
          </div>
        </div>
        <div className="buttonGroup">
          <div className="left">
            <button className="cancelButton">Cancel</button>
          </div>
          <div className="right">
            <button
              className="saveButton"
              onClick={(e) => {
                e.preventDefault();  // Prevent the default link navigation
                handleSubmit(0);  // Call handleSubmit with parameter 1
              }}
            
              disabled={isSubmitDisabled ? "" : ""}
            >
              Save & Exit
            </button>
            <Link
            //   href="/onboarding/createclass"
              href=""
              // {{
              //   pathname: "/onboarding/createclass",
              //   query: { schoolname:schoolName , schoolcode : schoolCode, board: board,schoolid:schoolId },
              // }}
              className="nextButton"
              onClick={(e) => {
                e.preventDefault();  // Prevent the default link navigation
                handleSubmit(1);  // Call handleSubmit with parameter 1
              }}
            
              disabled={isSubmitDisabled ? "" : ""}
            >
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
