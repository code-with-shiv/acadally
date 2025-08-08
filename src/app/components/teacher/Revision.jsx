import React, { useState } from 'react';
import Image from 'next/image';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useRouter } from 'next/navigation';
import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import BookAlt from '../../../../public/images/teacher/book-alt.svg';

const Revision = () => {
  const router = useRouter();
  const [selectedGrade, setSelectedGrade] = useState('Grade: 6');

  // Sample data - replace with actual data from API
  const revisionData = [
    {
      id: '6001',
      title: 'Revision Test',
      subject: 'Science',
      chapters: '03 (Integers, Fractions, Decimals)',
      questionsCount: 25,
      assignedOn: '1 Nov, 2025, 4:55 pm',
      grade: 'Grade 6',
      classes: [
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 60, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 60, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 }
      ]
    },
    {
      id: '6001',
      title: 'Revision Test',
      subject: 'Science',
      chapters: '03 (Integers, Fractions, Decimals)',
      questionsCount: 25,
      assignedOn: '1 Nov, 2025, 4:55 pm',
      grade: 'Grade 6',
      classes: [
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 60, completion: 24 },
        { name: 'Class 6A', students: 32, accuracy: 80, completion: 24 }
      ]
    }
  ];

  const handleRevisionReport = () => {
    // Navigate to Revision Report page
    router.push('/teacher/revision_report');
  };

  const handleGenerateRevision = () => {
    // Navigate to Generate Revision page
    router.push('/teacher/generate-revision');
  };

  return (
    <div className="revision-container">
      {/* Header Section */}
      <div className="revision-header">
        <h1>Revision</h1>
        <div className="revision-header-actions">
          <button className="modal-no-button" style={{width:'170px'}}>Draft (1)</button>
          <button 
            className="modal-yes-button" 
            style={{width:'170px'}}
            onClick={handleGenerateRevision}
          >
            Generate Revision
          </button>
        </div>
      </div>

      {/* Revision History Section */}
      <div className="revision-history">
        <div className="revision-history-header">
          <h2>Revision History</h2>
          <div className="revision-filters">
            <div className="search-container">
              <input type="text" placeholder="Search" className="search-input" />
            </div>
            <div className="sort-container">
              <select className="sort-select">
                <option>Sort by</option>
                <option>Date Created</option>
                <option>Subject</option>
                <option>Grade</option>
              </select>
            </div>
            <div className="grade-filter">
              <select 
                className="grade-select" 
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
              >
                <option>Grade: 6</option>
                <option>Grade: 7</option>
                <option>Grade: 8</option>
                <option>Grade: 9</option>
                <option>Grade: 10</option>
              </select>
            </div>
          </div>
        </div>

        {/* Revision Items */}
        <div className="revision-items">
          {revisionData.map((revision, index) => (
            <div key={index} className="revision-item">
              <div className="revision-item-header">
                <div className="revision-item-left">
                   <Image src={CLTIcon} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                  <div className="revision-details">
                    <h3>{revision.id} - {revision.title} - {revision.subject}</h3>
                    <p>{revision.chapters} |  <span>{revision.questionsCount} Questions</span></p>
                  </div>
                </div>
                <div className="revision-item-right">
                  <div className="assigned-info">
                    <Image src={BookAlt} alt="book" width={15} height={15} />
                    <span>Assigned On: {revision.assignedOn}</span>
                  </div>
                  <div className="grade-badge">{revision.grade}</div>
                </div>
              </div>

              <div className="assigned-to-section">
                <h4>Assigned to</h4>
                <div className="class-cards-container">
                  {revision.classes.map((classItem, classIndex) => (
                    <div key={classIndex} className="revision-class-card">
                      <div className="class-info">
                        <h5>{classItem.name}</h5>
                        <p>Students: {classItem.students}</p>
                      </div>
                      <div className="class-metrics">
                        <div className="accuracy-section">
                          <span className="accuracy-label">{classItem.accuracy}%</span>
                          <span className="metric-label">Accuracy</span>
                        </div>
                        <div style={{ width: 40, height: 40 }}>
                          <CircularProgressbar
                            value={classItem.completion !== null ? Math.round((classItem.completion / classItem.students) * 100) : 0}
                            text={classItem.completion !== null ? `${Math.round((classItem.completion / classItem.students) * 100)}%` : "0%"}
                            strokeWidth={12}
                            styles={buildStyles({
                              textSize: '24px',
                              pathColor: `#3B82F6`,
                              textColor: '#3B82F6',
                              trailColor: '#E2E8F0',
                            })}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="revision-actions">
                  {/* <button className="modal-no-button" style={{width:'170px'}}>Assign to More</button> */}
                  <button className="modal-yes-button" style={{width:'170px'}}  onClick={handleRevisionReport}>Reports</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Revision;
