'use client';
import React, { useEffect } from 'react';
import Image from 'next/image';
import { useState } from "react";
import backArrowImg from '../../../../public/images/studentimg/left.svg';
import Cam from '../../../../public/images/studentimg/left.svg';
import profilePic from '../../../../public/images/studentimg/left.svg';
import { useRouter } from 'next/navigation';

// import Cam from '../../../../public/images/studentimg/Cam.svg';
// import profilePic from '../../../../public/images/studentimg/37.png';


const EditProfile = ({subjectData}) => {


    console.log('subjectData',subjectData);

    const router = useRouter();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [userName, setUserName] = useState('');
    const [sectionName, setSectionName] = useState('');
    const [schoolName, setSchoolName] = useState('');
    const [gender, setGender] = useState('');
    const [dob, setDob] = useState(null);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    // const [formData, setFormData] = useState({
    //     // firstName: "",
    //     // lastName: "",
    //     username: "",
    //     className: "6B",
    //     schoolName: "St. Xavier’s High School",
    //     gender: "Male",
    //     dateOfBirth: "",
    //     mobileNumber: "",
    //     emailId: ""
    // });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Updated profile data:", formData);
    };

    const handleGoBack = () => {
        router.back();
      };
      useEffect(() => {
        if (subjectData) {
            const firstName = subjectData?.data?.first_name || "";
            const lastName = subjectData?.data?.last_name || "";

            const username = subjectData?.data?.username || "";
            const sectionName = subjectData?.data?.section_name || "";

            const schoolName = subjectData?.data?.school_name || "";
            const gender = subjectData?.data?.gender || "";

            const dob = subjectData?.data?.dob || "";
            const phoneNumber = subjectData?.data?.phone_number || "";
            const email = subjectData?.data?.email || "";

            console.log("check", subjectData);
            console.log("check", firstName);
            console.log("check", lastName);

            setFirstName(firstName); // Fallback to empty string
            setLastName(lastName);
            setUserName(username);
            setSectionName(sectionName);
            setSchoolName(schoolName);
            setGender(gender);
            setDob(dob);
            setPhoneNumber(phoneNumber);
            setEmail(email);
        }
    }, [subjectData]);
    
    return (

        <div className="profile-container">
            <div className="profile-back-arrow">
                <span>
                    <Image src={backArrowImg} alt="Back" onClick={handleGoBack}/>
                </span>
                <h4>Edit My space</h4>
            </div>

            <div className="profile-content">
                {/* Profile Card Section */}
                <div className="profile-card-container">
                    <div className="profile-card">
                        <div className="profile-class-edit">
                            <p className="profile-class-circle">{sectionName}</p>
                            <span>
                                <Image src={Cam} alt="Edit" />
                            </span>
                        </div>
                        <Image src={profilePic} alt="Profile Picture" className="profile-image" />
                        <h3 className="profile-name">{firstName} {lastName}</h3>
                        {/* <p className="profile-school">DPS Public School</p> */}
                    </div>
                </div>

                {/* Badge Cards Section */}
                <div className="profile-badge-container">
                    <div className="profile-badge-card">
                        <form onSubmit={handleSubmit} className="profile-badge-item">
                            <div className="profileInput">
                                <div className="inputGroup" >
                                    <label htmlFor="firstName">First Name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={firstName}
                                        // onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup" >
                                    <label htmlFor="lastName">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={lastName}
                                        // onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {/* ====================== */}

                            <div className="profileInput">

                                <div className="inputGroup" >
                                    <label htmlFor="username">Username</label>
                                    <input
                                        type="text"
                                        id="username"
                                        name="username"
                                        value={userName}
                                        // onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup" >
                                    <label htmlFor="className">Class</label>
                                    <input
                                        type="text"
                                        id="className"
                                        name="className"
                                        value={sectionName}
                                        // onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {/* ====================== */}

                            <div className="profileInput">
                                <div className="inputGroup" >
                                    <label htmlFor="schoolName">School Name</label>
                                    <input
                                        type="text"
                                        id="schoolName"
                                        name="schoolName"
                                        value={schoolName}
                                        // onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup">
                                    <label htmlFor="gender">Gender</label>
                                    <input
                                       id="gender"
                                       name="gender"
                                       value={gender}
                                    //    onChange={handleChange}
                                    />
                                </div>

                            </div>



                            {/* ====================== */}

                            <div className="profileInput">

                                <div className="inputGroup">
                                    <label htmlFor="dateOfBirth">Date of Birth</label>
                                    <input
                                        type="date"
                                        id="dateOfBirth"
                                        name="dateOfBirth"
                                        value={dob}
                                        // onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup">
                                    <label htmlFor="mobileNumber">Mobile Number</label>
                                    <input
                                        type="tel"
                                        id="mobileNumber"
                                        name="mobileNumber"
                                        value={phoneNumber}
                                        // onChange={handleChange}
                                    />
                                </div>

                            </div>


                            {/* ====================== */}

                            <div className="profileInput">


                                <div className="inputGroup">
                                    <label htmlFor="emailId">Email ID</label>
                                    <input
                                        type="email"
                                        id="emailId"
                                        name="emailId"
                                        value={email}
                                        // onChange={handleChange}
                                    />
                                </div>
                                <button type="submit" className="claim-btn" style={{ width:"30%",height :'50px',position:'relative',top:'20px'}}>Update</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default EditProfile;