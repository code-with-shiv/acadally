'use client';
import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
// import { useState } from "react";
import { useRouter } from 'next/navigation';
import { RxCross2 } from "react-icons/rx";
import backArrowImg from '../../../../public/images/studentimg/left.svg';
import Cam from '../../../../public/images/studentimg/CamBgPro.svg';
import Lockbg from '../../../../public/images/studentimg/Lockbg.svg';
import GreenTick from '../../../../public/images/studentimg/GreenCheck.svg';

const EditProfile = ({ subjectData }) => {
    console.log('subjectData', subjectData);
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

    const [isOtpOpen, setIsOtpOpen] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [errorMessage, setErrorMessage] = useState('');
    const inputRefs = useRef([]);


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

            setFirstName(firstName);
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


    useEffect(() => {
        if (isOtpOpen) {
            inputRefs.current[0]?.focus();
        }
    }, [isOtpOpen]);

    const handleOtpChange = (index, value) => {
        if (!/^[0-9]?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, event) => {
        if (event.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpSubmit = () => {
        const enteredOtp = otp.join('');
        if (enteredOtp !== '222222') { // Replace with actual verification logic
            setErrorMessage('Invalid OTP');
        } else {
            setIsOtpOpen(false);
            setErrorMessage('');
        }
    };





    const [profilePic, setProfilePic] = useState("/images/studentimg/37.png");

    const [selectedImage, setSelectedImage] = useState("/images/studentimg/dummy.svg");
    // const [emojis, setEmojis] = useState([
    //     { name: "Emoji 1", src: "/images/studentimg/emoji1.svg", locked_icons: false },
    //     { name: "Emoji 2", src: "/images/studentimg/emoji2.svg", locked_icons: false },
    //     { name: "Emoji 3", src: "/images/studentimg/emoji3.svg", locked_icons: false },
    //     { name: "Emoji 4", src: "/images/studentimg/emoji4.svg", locked_icons: false },
    //     { name: "Emoji 5", src: "/images/studentimg/emoji5.svg", locked_icons: false },
    //     { name: "Emoji 6", src: "/images/studentimg/emoji1.svg", locked_icons: false },
    //     { name: "Emoji 7", src: "/images/studentimg/emoji2.svg", locked_icons: false },
    //     { name: "Emoji 8", src: "/images/studentimg/emoji3.svg", locked_icons: false },
    //     { name: "Emoji 9", src: "/images/studentimg/emoji4.svg", locked_icons: false },
    //     { name: "Emoji 10", src: "/images/studentimg/emoji5.svg", locked_icons: false },
    //     { name: "Emoji 11", src: "/images/studentimg/emoji1.svg", locked_icons: false },
    //     { name: "Emoji 12", src: "/images/studentimg/emoji2.svg", locked_icons: false },
    //     { name: "Emoji 13", src: "/images/studentimg/emoji3.svg", locked_icons: true },
    //     { name: "Emoji 14", src: "/images/studentimg/emoji4.svg", locked_icons: true },
    //     { name: "Emoji 15", src: "/images/studentimg/emoji5.svg", locked_icons: true },
    //     { name: "Emoji 16", src: "/images/studentimg/emoji1.svg", locked_icons: true },
    //     { name: "Emoji 17", src: "/images/studentimg/emoji2.svg", locked_icons: true },
    //     { name: "Emoji 18", src: "/images/studentimg/emoji3.svg", locked_icons: true },
    // ]);




    const [emojis, setEmojis] = useState([]);






    useEffect(() => {
        const fetchProfileIcons = async () => {
            try {
                const response = await axiosInstance.get("studentapis/get_student_info");
                if (response.data.status === "Success") {
                    const { icon_profiles } = response.data.data;

                    // Set current profile icon
                    setProfilePic(icon_profiles.current_profile_icon || "/images/studentimg/37.png");

                    // Set emojis (combining unlocked and locked)
                    const updatedEmojis = [
                        ...icon_profiles.all_icons_list.map(icon => ({ src: icon, locked_icons: false })),
                        ...icon_profiles.locked_icons.map(icon => ({ src: icon, locked_icons: true }))
                    ];
                    setEmojis(updatedEmojis);
                }
            } catch (error) {
                console.error("Error fetching profile icons:", error);
            }
        };

        fetchProfileIcons();
    }, []);



    const [selectedFile, setSelectedFile] = useState(null);
    const [emojiName, setEmojiName] = useState("");
    const [isOpen, setIsOpen] = useState(false);


    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setSelectedImage(reader.result);
            reader.readAsDataURL(file);
        }
    };

    // const handleAddEmoji = () => {
    //     if (selectedFile && emojiName.trim() !== "") {
    //         setEmojis([...emojis, { name: emojiName, src: selectedFile }]);
    //         setSelectedFile(null);
    //         setEmojiName("");
    //     }
    // };
    const handleAddEmoji = () => {
        if (selectedImage) {
            setProfilePic(selectedImage);
            setIsOpen(false);
        }
    };


    return (

        <div className="profile-container">
            <div className="profile-back-arrow">
                <span onClick={handleGoBack} style={{ cursor: "pointer" }} >
                    <Image src={backArrowImg} alt="Back" />
                </span>
                <h4>Edit My space</h4>
            </div>

            <div className="profile-content">
                {/* Profile Card Section */}
                <div className="profile-card-container">
                    <div className="profile-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div className="profile-class-edit">
                            <p className="profile-class-circle">{sectionName}</p>
                            <span onClick={() => setIsOpen(true)} style={{ cursor: 'pointer' }}>
                                <Image src={Cam} alt="Edit" width={35} />
                            </span>
                        </div>
                        <Image src={profilePic} alt="Profile Picture" width={175} height={175} />
                        <h3 className="profile-name">{firstName} {lastName}</h3>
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

                                    <div className="input-wrapper">
                                        <input
                                            type="tel"
                                            id="mobileNumber"
                                            name="mobileNumber"
                                            value={phoneNumber}
                                        />
                                        {/* <div className="verified-section">
                                            <span className="verified-text-Org">Verify</span>
                                        </div> */}

                                        <div className="verified-section" onClick={() => setIsOtpOpen(true)}>
                                            <span className="verified-text-Org">Verify</span>
                                        </div>

                                        {/* <div className="verified-section">
                                            <Image src={GreenTick} alt="Verified" className="verified-icon" width={15} height={15} />
                                            <span className="verified-text">Verified</span>
                                        </div> */}
                                    </div>
                                </div>
                            </div>

                            {/* ====================== */}

                            <div className="profileInput">
                                <div className="inputGroup">
                                    <label htmlFor="emailId">Email ID</label>
                                    <div className="input-wrapper">
                                        <input type="email" value={email} placeholder="Email ID" />

                                        {/* <div className="verified-section">
                                            <span className="verified-text-Org">Verify</span>
                                        </div> */}

                                        <div className="verified-section">
                                            <Image src={GreenTick} alt="Verified" className="verified-icon" width={15} height={15} />
                                            <span className="verified-text">Verified</span>
                                        </div>
                                    </div>
                                </div>
                                <button type="submit" className="claim-btn" style={{ width: "30%", height: '50px', position: 'relative', top: '20px' }}>Update</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* =========================== */}
            {/* --------------------------- */}
            {/* =========================== */}

            {isOpen && (
                <div className="modal-overlay">
                    <div className="edit-modal" style={{ maxWidth: '850px' }}>

                        <div className="popup-header" style={{ gap: '20px' }}>
                            <h2>Choose the MoodMoji that matches how you’re feeling.</h2>
                            <button className="close-btn" onClick={() => setIsOpen(false)} style={{ position: 'relative' }}>
                                <RxCross2 />
                            </button>
                        </div>

                        <div className="profile-pop-content">
                            <div className="selectedImage">
                                <div style={{ width: '250px' }}>
                                    <Image src={selectedImage} alt="Selected MoodMoji" width={250} height={250} />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '5px' }}>
                                    <label
                                        htmlFor="imageUpload"
                                        style={{
                                            color: '#ff8A00',
                                            fontWeight: '700',
                                            fontSize: '16px',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            width: 'fit-content',
                                            display: 'inline-block'
                                        }}
                                    >
                                        Upload Image
                                        <span
                                            style={{
                                                position: 'absolute',
                                                left: 0,
                                                bottom: 0,
                                                width: '100%',
                                                height: '2px',
                                                backgroundColor: '#ff9800'
                                            }}
                                        ></span>
                                    </label>

                                    <input
                                        type="file"
                                        id="imageUpload"
                                        accept=".png,.jpg,.jpeg,.svg"
                                        onChange={handleImageUpload}
                                        style={{ display: 'none' }}
                                    />
                                </div>
                            </div>


                            {/* 

                            <div className="emojiGrid">
                                {emojis.map((emoji, index) => (
                                    <div
                                        key={index}
                                        className="emojiItem"
                                        onClick={() => !emoji.locked_icons && setSelectedImage(emoji.src)}
                                        style={{ position: "relative", cursor: emoji.locked_icons ? "not-allowed" : "pointer" }}
                                    >
                                        <Image
                                            src={emoji.src}
                                            alt={emoji.name}
                                            width={75}
                                            height={75}
                                            className={emoji.locked_icons ? "blurredEmoji" : ""}
                                        />
                                        {emoji.locked_icons && (
                                            <>
                                                <div className="emojiMask"></div>
                                                <Image
                                                    src={Lockbg}
                                                    alt="locked_icons"
                                                    className="lockIcon"
                                                    width={20}
                                                    height={20}
                                                />
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>


 */}











                            <div className="emojiGrid">
                                {emojis.map((emoji, index) => (
                                    <div
                                        key={index}
                                        className="emojiItem"
                                        onClick={() => !emoji.locked_icons && setSelectedImage(emoji.src)}
                                        style={{ position: "relative", cursor: emoji.locked_icons ? "not-allowed" : "pointer" }}
                                    >
                                        <Image
                                            src={emoji.src}
                                            alt={`Emoji ${index + 1}`}
                                            width={75}
                                            height={75}
                                            className={emoji.locked_icons ? "blurredEmoji" : ""}
                                        />
                                        {emoji.locked_icons && (
                                            <>
                                                <div className="emojiMask"></div>
                                                <Image
                                                    src={Lockbg}
                                                    alt="Locked"
                                                    className="lockIcon"
                                                    width={20}
                                                    height={20}
                                                />
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>






                        </div>
                        <div className="uploadSection">
                            <button onClick={handleAddEmoji} className='claim-btn' style={{ width: '200px' }}>Update</button>
                        </div>
                    </div>
                </div>
            )}

            {/* =========================== */}
            {/* --------------------------- */}
            {/* =========================== */}

            {isOtpOpen && (
                <div className="modal-overlay">
                    <div className="edit-modal" style={{ width: '450px' }}>
                        <div className="popup-header">
                            <h2>Enter Verification Code</h2>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
                            <p style={{ width: '90%', color: '#666666' }}>Please enter the 6-digit code sent to your registered email id</p>
                            <p className="otp-email">{email}</p>
                        </div>

                        <div style={{ marginBottom: '60px', marginTop: '40px' }}>
                            <p className={`verifmssg ${errorMessage ? 'error' : ''}`}>Verification Code</p>

                            <div className="otp-input-container">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className={errorMessage ? 'otp-input error' : 'otp-input'}
                                        ref={(el) => inputRefs.current[index] = el}
                                    />
                                ))}
                            </div>
                            {errorMessage && <p className="error-text">{errorMessage}</p>}
                        </div>
                        <div className="quiz-popup-btn">
                            <button
                                onClick={() => setIsOtpOpen(false)}
                                className="cancel-btn"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleOtpSubmit}
                                className="yes-btn"
                            >
                                Submit
                            </button>
                        </div>
                        <p className="resend-text">Resend - 00:59</p>
                    </div>
                </div>
            )}

        </div>
    );
};
export default EditProfile;
