// 'use client';
// import '../../../../public/style/teacher.css';
// import React, { useEffect, useState } from "react";
// import Link from 'next/link';
// import Select from 'react-select';
// import { FiChevronDown } from 'react-icons/fi';
// import Image from "next/image";
// import Book from "../../../../public/images/teacher/book-alt.svg";
// import Calendar from "../../../../public/images/teacher/Calendar.svg";
// import Up from "../../../../public/images/teacher/up.svg";
// import Down from "../../../../public/images/teacher/Down.svg";
// import FAQ from "../../../../public/images/teacher/FAQ.svg";

// import Ticket from "../../../../public/images/teacher/Ticket.svg";
// import TeacherFeadback from '../../../../public/images/teacher/TeacherFeadback.svg';




// const customStyles = {
//   control: (base) => ({
//     ...base,
//     border: '1px solid #6166AE',
//     boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
//     borderRadius: '8px',
//     padding: '5px',
//     cursor: 'pointer',
//     '&:hover': {
//       borderColor: '#6166AE',
//     },
//   }),
//   valueContainer: (base) => ({
//     ...base,
//     padding: '5px 15px',
//   }),
//   placeholder: (base) => ({
//     ...base,
//     color: '#949494',
//     fontSize: '16px',
//     overflow: 'hidden',
//     whiteSpace: 'nowrap',
//     textOverflow: 'ellipsis',
//   }),
//   singleValue: (base) => ({
//     ...base,
//     color: '#3B3B3B',
//     fontSize: '16px',
//   }),
//   dropdownIndicator: (base) => ({
//     ...base,
//     color: '#6166AE',
//   }),
//   indicatorSeparator: () => ({
//     display: 'none',
//   }),
//   option: (styles, { isSelected, isFocused }) => ({
//     ...styles,
//     backgroundColor: isSelected
//       ? '#6166AE26'
//       : isFocused
//         ? 'rgba(246, 246, 246, 1)'
//         : 'white',
//     color: isSelected ? '#6166AE' : '#000',
//     cursor: 'pointer',
//     ':hover': {
//       backgroundColor: '#6166AE26',
//       color: '#6166AE',
//     },
//   }),
// };


// const classOptions = [
//   { value: 'class6', label: 'Class 6 - Maths' },
//   { value: 'class7', label: 'Class 7 - Science' },
// ];

// const subjectOptions = [
//   { value: 'maths', label: 'Maths' },
//   { value: 'science', label: 'Science' },
// ];

// const issueTypeOptions = [
//   { value: 'content', label: 'Content' },
//   { value: 'technical', label: 'Technical' },
//   { value: 'other', label: 'Other' },
// ];

// const chapterOptions = [
//   { value: 'lines_angles', label: 'Lines and Angles' },
//   { value: 'algebra', label: 'Algebra' },
// ];

// const topicOptions = [
//   { value: 'parallel_lines', label: 'Parallel Lines' },
//   { value: 'quadratic_equations', label: 'Quadratic Equations' },
// ];


// const Feedback = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [selectedIssueType, setSelectedIssueType] = useState(null);
//   const [selectedChapter, setSelectedChapter] = useState(null);
//   const [selectedTopic, setSelectedTopic] = useState(null);
//   const [uploadedFiles, setUploadedFiles] = useState([]);

//   const handleFileUpload = (event) => {
//     const files = Array.from(event.target.files);
//     setUploadedFiles([...uploadedFiles, ...files]);
//   };

//   const removeFile = (index) => {
//     const newFiles = uploadedFiles.filter((_, i) => i !== index);
//     setUploadedFiles(newFiles);
//   };

//   return (
//     <div className="main-content">
//       <div className="class-overview-header">
//         <div className="classheading">
//           {/* <span>
//             <Image src={left} alt="Left Icon" width={20} height={20} />
//           </span> */}
//           <h2>Feedback</h2>
//         </div>
//       </div>

//       <div className="my-classes-section">

//         <div class="feedback-card">
//           <div class="feedback-content">
//             <Image src={TeacherFeadback} alt="Student Icon" width={90} height={90} />
//             <div class="feedback-text">
//               <h3>Send Feedback</h3>
//               <p>Found an issue? Report it here!</p>
//             </div>
//           </div>
//           <div style={{ marginTop: '30px' }}>
//             <button class="modal-yes-button" onClick={() => setIsModalOpen(true)}>Raise a Ticket</button>
//           </div>
//         </div>

//         <div className="mt20 mb20 dfjs">
//           <h3 className="feadbackinnerhead">
//             Active and Previous Ticket
//           </h3>
//           <button className='viewAll'>View All</button>
//         </div>

//         {/* Display Cards Based on Active Tab */}
//         <div className="chapter-cards">


//           <div className="chapter-card">
//             <div style={{ display: 'flex', gap: '5px', width: '100%' }}>
//               <div className="icon-container">
//                 <Image src={Ticket} alt={"ffff"} width={25} height={25} />
//               </div>
//               <div style={{ width: '80%' }}>
//                 <div className="dfjs">
//                   <h4 className="chapter-name">Feedback</h4>
//                   <button className="ticket-button">Ticket No. 12345</button>
//                 </div>
//                 <div >
//                   <p className="class-students" style={{ display: 'flex', flexDirection: 'row' }}> Description <span class="truncate-text" style={{ fontWeight: '700' }}> - My Application is notasdfasdgasdgasgfgasg working</span></p>
//                 </div>
//               </div>
//             </div>

//             <div className="chapter-details">
//               <div className="dfjs">
//                 <div className="class-chapters">
//                   <Image src={Book} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}> Issue Type : <span style={{ color: '#6166AE' }}>Tech</span></p>
//                 </div>

//                 <div className="class-chapters">
//                   <Image src={Calendar} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}>9 Sept 2024</p>
//                 </div>

//               </div>

//               <div className="chapter-card-buttons">
//                 {/* <link rel="stylesheet" href="" /> */}

//                 <Link href="/teacher/reports" className="view-report-button">
//                   <span>View Report</span>
//                 </Link>
//                 {/* <button className="view-report-button">View Report</button> */}
//               </div>

//             </div>
//           </div>



//           <div className="chapter-card">
//             <div style={{ display: 'flex', gap: '5px', width: '100%' }}>
//               <div className="icon-container">
//                 <Image src={Ticket} alt={"ffff"} width={25} height={25} />
//               </div>
//               <div style={{ width: '80%' }}>
//                 <div className="dfjs">
//                   <h4 className="chapter-name">Feedback</h4>
//                   <button className="ticket-button">Ticket No. 12345</button>
//                 </div>
//                 <div >
//                   <p className="class-students" style={{ display: 'flex', flexDirection: 'row' }}> Description <span class="truncate-text" style={{ fontWeight: '700' }}> - My Application is notasdfasdgasdgasgfgasg working</span></p>
//                 </div>
//               </div>
//             </div>

//             <div className="chapter-details">
//               <div className="dfjs">
//                 <div className="class-chapters">
//                   <Image src={Book} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}> Issue Type : <span style={{ color: '#6166AE' }}>Tech</span></p>
//                 </div>

//                 <div className="class-chapters">
//                   <Image src={Calendar} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}>9 Sept 2024</p>
//                 </div>

//               </div>

//               <div className="chapter-card-buttons">
//                 <button className="view-report-button">View Report</button>
//               </div>

//             </div>
//           </div>



//           <div className="chapter-card">
//             <div style={{ display: 'flex', gap: '5px', width: '100%' }}>
//               <div className="icon-container">
//                 <Image src={Ticket} alt={"ffff"} width={25} height={25} />
//               </div>
//               <div style={{ width: '80%' }}>
//                 <div className="dfjs">
//                   <h4 className="chapter-name">Feedback</h4>
//                   <button className="ticket-button">Ticket No. 12345</button>
//                 </div>
//                 <div >
//                   <p className="class-students" style={{ display: 'flex', flexDirection: 'row' }}> Description <span class="truncate-text" style={{ fontWeight: '700' }}> - My Application is notasdfasdgasdgasgfgasg working</span></p>
//                 </div>
//               </div>
//             </div>

//             <div className="chapter-details">
//               <div className="dfjs">
//                 <div className="class-chapters">
//                   <Image src={Book} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}> Issue Type : <span style={{ color: '#6166AE' }}>Tech</span></p>
//                 </div>

//                 <div className="class-chapters">
//                   <Image src={Calendar} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}>9 Sept 2024</p>
//                 </div>

//               </div>

//               <div className="chapter-card-buttons">
//                 <button className="view-report-button">View Report</button>
//               </div>

//             </div>
//           </div>



//           <div className="chapter-card">
//             <div style={{ display: 'flex', gap: '5px', width: '100%' }}>
//               <div className="icon-container">
//                 <Image src={Ticket} alt={"ffff"} width={25} height={25} />
//               </div>
//               <div style={{ width: '80%' }}>
//                 <div className="dfjs">
//                   <h4 className="chapter-name">Feedback</h4>
//                   <button className="ticket-button">Ticket No. 12345</button>
//                 </div>
//                 <div >
//                   <p className="class-students" style={{ display: 'flex', flexDirection: 'row' }}> Description <span class="truncate-text" style={{ fontWeight: '700' }}> - My Application is notasdfasdgasdgasgfgasg working</span></p>
//                 </div>
//               </div>
//             </div>

//             <div className="chapter-details">
//               <div className="dfjs">
//                 <div className="class-chapters">
//                   <Image src={Book} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}> Issue Type : <span style={{ color: '#6166AE' }}>Tech</span></p>
//                 </div>

//                 <div className="class-chapters">
//                   <Image src={Calendar} alt='book' width={15} height={15} />
//                   <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}>9 Sept 2024</p>
//                 </div>

//               </div>

//               <div className="chapter-card-buttons">
//                 <button className="view-report-button">View Report</button>
//               </div>

//             </div>
//           </div>
//         </div>

//         <div className="mt20 mb20 dfjs">
//           <h3 className="feadbackinnerhead">
//             Quick solution
//           </h3>

//           <button className='viewAll'>View All</button>
//         </div>

//         <div class="faq-container">
//           <div class="faq-item">
//             <div class="faq-header dfjs">
//               <div style={{ display: 'flex', alignItems: 'center' }}>
//                 <Image src={FAQ} alt='book' />
//                 <span class="faq-title">My Application is not....</span>
//               </div>

//               <Image
//                 src={Up}
//                 alt="Up"
//                 width={20}
//                 height={20}
//               />
//               {/* <span class="faq-toggle">+</span> */}
//             </div>

//             <div class="faq-content">
//               Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
//             </div>
//           </div>
//         </div>

//         <div class="faq-container">
//           <div class="faq-item">
//             <div class="faq-header dfjs">
//               <div style={{ display: 'flex', alignItems: 'center' }}>
//                 <Image src={FAQ} alt='book' />
//                 <span class="faq-title">My Application is not....</span>
//               </div>

//               <Image
//                 src={Up}
//                 alt="Up"
//                 width={20}
//                 height={20}
//               />
//               {/* <span class="faq-toggle">+</span> */}
//             </div>

//             <div class="faq-content">
//               Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
//             </div>
//           </div>
//         </div>

//       </div>


//       {/* -------------------POPUP---------------------- */}

//       {isModalOpen && (
//         <div className='modal-overlay'>
//           <div className='modal-content'>
//             <h3>Feedback</h3>

//             <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
//               <label>Class</label>
//               <Select
//                 instanceId='class-select'
//                 value={selectedClass}
//                 onChange={setSelectedClass}
//                 options={classOptions}
//                 placeholder='Select Class'
//                 styles={customStyles}
//                 isSearchable={false}
//                 components={{ DropdownIndicator: () => <FiChevronDown /> }}
//               />
//             </div>

//             <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
//               <label>Subject</label>
//               <Select
//                 instanceId='subject-select'
//                 value={selectedSubject}
//                 onChange={setSelectedSubject}
//                 options={subjectOptions}
//                 placeholder='Select Subject'
//                 styles={customStyles}
//                 isSearchable={false}
//                 components={{ DropdownIndicator: () => <FiChevronDown /> }}
//               />
//             </div>

//             <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
//               <label>Issue Type</label>
//               <Select
//                 instanceId='issue-select'
//                 value={selectedIssueType}
//                 onChange={setSelectedIssueType}
//                 options={issueTypeOptions}
//                 placeholder='Select Issue Type'
//                 styles={customStyles}
//                 isSearchable={false}
//                 components={{ DropdownIndicator: () => <FiChevronDown /> }}
//               />
//             </div>

//             <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
//               <label>Chapter</label>
//               <Select
//                 instanceId='chapter-select'
//                 value={selectedChapter}
//                 onChange={setSelectedChapter}
//                 options={chapterOptions}
//                 placeholder='Select Chapter'
//                 styles={customStyles}
//                 isSearchable={false}
//                 components={{ DropdownIndicator: () => <FiChevronDown /> }}
//               />
//             </div>

//             <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
//               <label>Topic</label>
//               <Select
//                 instanceId='topic-select'
//                 value={selectedTopic}
//                 onChange={setSelectedTopic}
//                 options={topicOptions}
//                 placeholder='Select Topic'
//                 styles={customStyles}
//                 isSearchable={false}
//                 components={{ DropdownIndicator: () => <FiChevronDown /> }}
//               />
//             </div>

//             <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
//               <label>Describe the issue</label>
//               <textarea className='issue-description' placeholder='Enter the issue details...'></textarea>
//             </div>

//             <div className='file-upload-container'>
//               <label>Attachments</label>


//               <div className='dfjs' style={{ gap: '5px' }}>


//                 <div className='file-upload-box' style={{ minWidth: '35%' }}>
//                   <input type='file' className='file-upload-input' multiple accept='image/*, .pdf' onChange={handleFileUpload} />
//                   <span className='file-upload-text'>
//                     <Image src={Calendar} alt='book' width={15} height={15} />
//                     Browse Images
//                   </span>
//                 </div>

//                 <div className='uploaded-files'>
//                   {uploadedFiles.map((file, index) => (
//                     <div key={index} className='uploaded-file'>
//                       <span>{file.name}</span>
//                       <button onClick={() => removeFile(index)}>X</button>
//                     </div>
//                   ))}
//                 </div>


//               </div>

//             </div>

//             <div className="modal-buttons" style={{ padding: '20px' }}>
//               <button onClick={() => setIsModalOpen(false)} className="modal-no-button" >
//                 Cancel
//               </button>
//               <button className="modal-yes-button">
//                 Submit
//               </button>
//             </div>


//           </div>
//         </div>
//       )}

//     </div>
//   );
// };

// export default Feedback;













'use client';
import '../../../../public/style/teacher.css';
import React, { useState } from "react";
import Select from 'react-select';
import { FiChevronDown } from 'react-icons/fi';
import Image from "next/image";
import Book from "../../../../public/images/teacher/book-alt.svg";
import Calendar from "../../../../public/images/teacher/Calendar.svg";
import Up from "../../../../public/images/teacher/up.svg";
import Down from "../../../../public/images/teacher/Down.svg";
import FAQ from "../../../../public/images/teacher/FAQ.svg";
import Ticket from "../../../../public/images/teacher/Ticket.svg";
import TeacherFeadback from '../../../../public/images/teacher/TeacherFeadback.svg';

const customStyles = {
  control: (base) => ({
    ...base,
    border: '1px solid #6166AE',
    borderRadius: '8px',
    padding: '5px',
    cursor: 'pointer',
    '&:hover': {
      borderColor: '#6166AE',
    },
  }),
  valueContainer: (base) => ({ ...base, padding: '5px 15px' }),
  placeholder: (base) => ({
    ...base,
    color: '#949494',
    fontSize: '16px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  }),
  singleValue: (base) => ({ ...base, color: '#3B3B3B', fontSize: '16px' }),
  dropdownIndicator: (base) => ({ ...base, color: '#6166AE' }),
  indicatorSeparator: () => ({ display: 'none' }),
  option: (styles, { isSelected, isFocused }) => ({
    ...styles,
    backgroundColor: isSelected ? '#6166AE26' : isFocused ? 'rgba(246, 246, 246, 1)' : 'white',
    color: isSelected ? '#6166AE' : '#000',
    cursor: 'pointer',
    ':hover': { backgroundColor: '#6166AE26', color: '#6166AE' },
  }),
};

const classOptions = [
  { value: 'class6', label: 'Class 6 - Maths' },
  { value: 'class7', label: 'Class 7 - Science' },
];

const subjectOptions = [
  { value: 'maths', label: 'Maths' },
  { value: 'science', label: 'Science' },
];

const issueTypeOptions = [
  { value: 'content', label: 'Content' },
  { value: 'technical', label: 'Technical' },
  { value: 'other', label: 'Other' },
];

const chapterOptions = [
  { value: 'lines_angles', label: 'Lines and Angles' },
  { value: 'algebra', label: 'Algebra' },
];

const topicOptions = [
  { value: 'parallel_lines', label: 'Parallel Lines' },
  { value: 'quadratic_equations', label: 'Quadratic Equations' },
];

const ticketData = [
  {
    ticketNo: '12345',
    description: 'My Application is not working',
    issueType: 'Tech',
    date: '9 Sept 2024',
  },
  {
    ticketNo: '12345',
    description: 'My Application is not working',
    issueType: 'Tech',
    date: '9 Sept 2024',
  },
  {
    ticketNo: '12345',
    description: 'My Application is not working',
    issueType: 'Tech',
    date: '9 Sept 2024',
  },
  {
    ticketNo: '12345',
    description: 'My Application is not working',
    issueType: 'Tech',
    date: '9 Sept 2024',
  },

  // Add more ticket data here as needed
];

const Feedback = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedIssueType, setSelectedIssueType] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setUploadedFiles([...uploadedFiles, ...files]);
  };

  const removeFile = (index) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="main-content">
      <div className="class-overview-header">
        <div className="classheading">
          <h2>Feedback</h2>
        </div>
      </div>

      <div className="my-classes-section">
        <div className="feedback-card">
          <div className="feedback-content">
            <Image src={TeacherFeadback} alt="Teacher Feedback" width={90} height={90} />
            <div className="feedback-text">
              <h3>Send Feedback</h3>
              <p>Found an issue? Report it here!</p>
            </div>
          </div>
          <div>
            <button className="modal-yes-button" onClick={() => setIsModalOpen(true)}>
              Raise a Ticket
            </button>
          </div>
        </div>

        <div className="mt20 mb20 dfjs">
          <h3 className="feadbackinnerhead">Active and Previous Ticket</h3>
          <button className="viewAll">View All</button>
        </div>


        <div className="chapter-cards">
          {ticketData.map((ticket, index) => (
            <div key={index} className="chapter-card">
              <div className="ticket-header" style={{ display: 'flex', gap: '5px', width: '100%' }}>
                <div className="icon-container">
                  <Image src={Ticket} alt={"ffff"} width={25} height={25} />
                </div>

                <div style={{ width: '80%' }}>
                  <div className="dfjs">
                    <h4 className="chapter-name">Feedback</h4>
                    <button className="ticket-button">Ticket No. {ticket.ticketNo}</button>
                  </div>
                  <div >
                    <p className="class-students" style={{ display: 'flex', flexDirection: 'row' }}> Description <span class="truncate-text" style={{ fontWeight: '700' }}> - {ticket.description}</span></p>
                  </div>
                </div>
              </div>
              <div className="chapter-details">
                <div className="dfjs">
                  <div className="class-chapters">
                    <Image src={Book} alt='book' width={15} height={15} />
                    <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}> Issue Type : <span style={{ color: '#6166AE' }}>{ticket.issueType}</span></p>
                  </div>
                  <div className="class-chapters">
                    <Image src={Calendar} alt='book' width={15} height={15} />
                    <p style={{ margin: '0px', fontSize: '11px', fontWeight: '600' }}>{ticket.date}</p>
                  </div>
                </div>
                <div className="chapter-card-buttons">
                  <button className="view-report-button">View Report</button>
                </div>
              </div>
            </div>
          ))}
        </div>


        <div className="mt20 mb20 dfjs">
          <h3 className="feadbackinnerhead">Quick solution</h3>
          <button className="viewAll">View All</button>
        </div>

        <div className="faq-container">
          {['My Application is not working', 'Another issue'].map((faq, index) => (
            <div key={index} className="faq-item">
              <div className="faq-header dfjs">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Image src={FAQ} alt="FAQ Icon" />
                  <span className="faq-title">{faq}</span>
                </div>
                <Image src={Up} alt="Up" width={20} height={20} />
              </div>
              <div className="faq-content">Details about the FAQ</div>
            </div>
          ))}
        </div>

        {isModalOpen && (
          <div className='modal-overlay'>
            <div className='modal-content'>
              <h3>Feedback</h3>

              <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                <label>Class</label>
                <Select
                  instanceId='class-select'
                  value={selectedClass}
                  onChange={setSelectedClass}
                  options={classOptions}
                  placeholder='Select Class'
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                <label>Subject</label>
                <Select
                  instanceId='subject-select'
                  value={selectedSubject}
                  onChange={setSelectedSubject}
                  options={subjectOptions}
                  placeholder='Select Subject'
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                <label>Issue Type</label>
                <Select
                  instanceId='issue-select'
                  value={selectedIssueType}
                  onChange={setSelectedIssueType}
                  options={issueTypeOptions}
                  placeholder='Select Issue Type'
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                <label>Chapter</label>
                <Select
                  instanceId='chapter-select'
                  value={selectedChapter}
                  onChange={setSelectedChapter}
                  options={chapterOptions}
                  placeholder='Select Chapter'
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                <label>Topic</label>
                <Select
                  instanceId='topic-select'
                  value={selectedTopic}
                  onChange={setSelectedTopic}
                  options={topicOptions}
                  placeholder='Select Topic'
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                <label>Describe the issue</label>
                <textarea className='issue-description' placeholder='Enter the issue details...'></textarea>
              </div>

              <div className='file-upload-container'>
                <label>Attachments</label>


                <div className='dfjs' style={{ gap: '5px' }}>


                  <div className='file-upload-box' style={{ minWidth: '35%' }}>
                    <input type='file' className='file-upload-input' multiple accept='image/*, .pdf' onChange={handleFileUpload} />
                    <span className='file-upload-text'>
                      <Image src={Calendar} alt='book' width={15} height={15} />
                      Browse Images
                    </span>
                  </div>

                  <div className='uploaded-files'>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className='uploaded-file'>
                        <span>{file.name}</span>
                        <button onClick={() => removeFile(index)}>X</button>
                      </div>
                    ))}
                  </div>


                </div>

              </div>

              <div className="modal-buttons" style={{ padding: '20px' }}>
                <button onClick={() => setIsModalOpen(false)} className="modal-no-button" >
                  Cancel
                </button>
                <button className="modal-yes-button">
                  Submit
                </button>
              </div>


            </div>
          </div>
        )}




      </div>
    </div>
  );
};

export default Feedback;
