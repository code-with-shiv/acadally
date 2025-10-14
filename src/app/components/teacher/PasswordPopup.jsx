'use client';
import React from 'react';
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
    <div className="password-popup-overlay">
      <div className="password-popup-container">
        <div className="password-popup-header">
          <h3>Password Restored Successfully</h3>
          <button className="close-button" onClick={handleClose}>
            <FiX size={20} />
          </button>
        </div>
        
        <div className="password-popup-content">
          <div className="student-info">
            <p><strong>Student:</strong> {studentName}</p>
            <p><strong>Username:</strong> {passwordData.username}</p>
            <p><strong>School:</strong> {passwordData.school_name}</p>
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
        
        <div className="password-popup-footer">
          <button className="close-popup-button" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
      
      <style jsx>{`
        .password-popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        
        .password-popup-container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          max-width: 500px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
        }
        
        .password-popup-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid #e0e0e0;
        }
        
        .password-popup-header h3 {
          margin: 0;
          color: #333;
          font-size: 18px;
          font-weight: 600;
        }
        
        .close-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          color: #666;
          transition: background-color 0.2s;
        }
        
        .close-button:hover {
          background-color: #f0f0f0;
        }
        
        .password-popup-content {
          padding: 24px;
        }
        
        .student-info {
          margin-bottom: 24px;
        }
        
        .student-info p {
          margin: 8px 0;
          color: #555;
          font-size: 14px;
        }
        
        .password-section {
          margin-bottom: 24px;
        }
        
        .password-section label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #333;
          font-size: 14px;
        }
        
        .password-display {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .password-input {
          flex: 1;
          padding: 12px 16px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 16px;
          font-family: 'Courier New', monospace;
          background-color: #f8f9fa;
          color: #333;
        }
        
        .password-input:focus {
          outline: none;
          border-color: #6166AE;
        }
        
        .copy-button {
          background: #6166AE;
          border: none;
          color: white;
          padding: 12px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s;
        }
        
        .copy-button:hover {
          background: #4f5a9e;
        }
        
        .copy-success {
          color: #24AD60;
          font-size: 12px;
          margin-top: 8px;
          font-weight: 500;
        }
        
        .password-info {
          background-color: #f8f9fa;
          padding: 16px;
          border-radius: 8px;
          border-left: 4px solid #6166AE;
        }
        
        .info-text {
          margin: 0;
          color: #666;
          font-size: 13px;
          line-height: 1.4;
        }
        
        .password-popup-footer {
          padding: 16px 24px;
          border-top: 1px solid #e0e0e0;
          display: flex;
          justify-content: flex-end;
        }
        
        .close-popup-button {
          background: #6166AE;
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: background-color 0.2s;
        }
        
        .close-popup-button:hover {
          background: #4f5a9e;
        }
      `}</style>
    </div>
  );
};

export default PasswordPopup;
