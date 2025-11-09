'use client';
import React from 'react';
import Image from 'next/image';
import errorimg from '../../../../../public/images/studentimg/apierrorimg.svg';
import Loader from '../../../components/studentcomponent/Loader'; // Import your loader component
import { createPortal } from 'react-dom';
export default function ErrorPopup({ message = "Something went wrong!", onClose, onReportIssue, loading = false }) {
  return (
    createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
      <div className="popup-box">
        <div className="popup-header">
          <h2>Something went wrong!</h2>
        </div>
        <Image
          src={errorimg}
          alt="error"
          style={{ marginBottom: '30px', width: '100%' }}
        />
        <div className="popup-content" style={{ marginTop: "0px" }}>
          <h3 style={{ marginBottom: '10px' }}>This action couldn&apos;t be completed right now.</h3>
          <p style={{ fontSize: '13px', marginBottom: '30px' }}> We&apos;re currently fixing the issue. In the meantime, please try closing the app completely and reopening it.</p>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <button
            className="understood-btn"
            onClick={() => onReportIssue && onReportIssue(message)}
          >
            Report Issue
          </button>
        )}
      </div>
    </div>, document.body)
  );
}
