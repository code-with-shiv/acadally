'use client';
import React from 'react';
import { RxCross2 } from "react-icons/rx";
import { FiX, FiCopy, FiCheck } from 'react-icons/fi';
import { useState } from 'react';

const PasswordPopup = ({ isOpen, onClose, passwordData, studentName }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyPassword = async () => {
    try {
      await navigator.clipboard.writeText(passwordData.new_password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy password:', err);
    }
  };

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  return (
    <div className="tch-modal-overlay">
      <div className="tch-modal-content">
        <div className="dfjs">
          <h3>Password Restored Successfully</h3>
          <button className="close-button" onClick={handleClose}>
            <RxCross2 />
          </button>
        </div>
        
        <div className="password-popup-content">


          <div className="pass-student-info">
            <p><span>Student:</span> {studentName}</p>
            <p><span>Username:</span> {passwordData.username}</p>
            {/* <p><span>School:</span> {passwordData.school_name}</p> */}
          </div>
          

          <div className="password-section">
            <label>New Password:</label>
            <div className="password-display">
              <input 
                type="text" 
                value={passwordData.new_password} 
                readOnly 
                className="password-input"
              />
              <button 
                className="copy-button" 
                onClick={handleCopyPassword}
                title="Copy password"
              >
                {copied ? <FiCheck size={16} color="#24AD60" /> : <FiCopy size={16} />}
              </button>
            </div>
            {copied && (
              <p className="copy-success">Password copied to clipboard!</p>
            )}
          </div>
          
          <div className="password-info">
            <p className="info-text">
              <strong>Note:</strong> This password has been generated using the standard format and is now active for this student.
            </p>
          </div>
        </div>
        
        {/* <div className="password-popup-footer">
          <button className="close-popup-button" onClick={handleClose}>
            Close
          </button>
        </div> */}
      </div>

    </div>
  );
};

export default PasswordPopup;
