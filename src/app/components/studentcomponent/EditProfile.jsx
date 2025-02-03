'use client';
import React from 'react';
import Image from 'next/image';
import { useState } from "react";
import backArrowImg from '../../../../public/imgs/studentimg/left.svg';
import Cam from '../../../../public/imgs/studentimg/Cam.svg';
import profilePic from '../../../../public/imgs/studentimg/37.png';


const EditProfile = () => {


    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        username: "",
        className: "6B",
        schoolName: "St. Xavier’s High School",
        gender: "Male",
        dateOfBirth: "",
        mobileNumber: "",
        emailId: ""
    });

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


    return (
        <div className="profile-container">
            <div className="profile-back-arrow">
                <span>
                    <Image src={backArrowImg} alt="Back" />
                </span>
                <h4>Edit My space</h4>
            </div>

            <div className="profile-content">
                {/* Profile Card Section */}
                <div className="profile-card-container">
                    <div className="profile-card">
                        <div className="profile-class-edit">
                            <p className="profile-class-circle">6 B</p>
                            <span>
                                <Image src={Cam} alt="Edit" />
                            </span>
                        </div>
                        <Image src={profilePic} alt="Profile Picture" className="profile-image" />
                        <h3 className="profile-name">Supriya Verma</h3>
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
                                        value={formData.firstName}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup" >
                                    <label htmlFor="lastName">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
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
                                        value={formData.username}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup" >
                                    <label htmlFor="className">Class</label>
                                    <input
                                        type="text"
                                        id="className"
                                        name="className"
                                        value={formData.className}
                                        onChange={handleChange}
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
                                        value={formData.schoolName}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup">
                                    <label htmlFor="gender">Gender</label>
                                    <input
                                       id="gender"
                                       name="gender"
                                       value={formData.gender}
                                       onChange={handleChange}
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
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputGroup">
                                    <label htmlFor="mobileNumber">Mobile Number</label>
                                    <input
                                        type="tel"
                                        id="mobileNumber"
                                        name="mobileNumber"
                                        value={formData.mobileNumber}
                                        onChange={handleChange}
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
                                        value={formData.emailId}
                                        onChange={handleChange}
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