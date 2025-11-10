'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import errorimg from '../../../../../public/images/studentimg/apierrorimg.svg';
import Loader from '../../../components/studentcomponent/Loader'; // Import your loader component
import { createPortal } from 'react-dom';
export default function ErrorPopup({ message = "Something went wrong!", onClose, onReportIssue, loading = false }) {
  const [mounted, setMounted] = useState(false);
 useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  
  return (
    createPortal(<div 
      className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm flex justify-center items-center z-[10000] text-center">
      <div 
          className="absolute sm:relative bottom-0 sm:bottom-auto bg-white p-2 rounded-lg  sm:max-w-[500px] w-full max-h-[90vh] overflow-y-auto shadow-[0_4px_8px_rgba(0,0,0,0.2)]">
        <div className="flex justify-center items-center mb-2 relative">
          <h2 className="text-2xl font-bold text-[#5E5E5E] m-0">Something went wrong!</h2>
        </div>
        <Image
          src={errorimg}
          alt="error"
          className='mb-2 w-full max-w-[300px] mx-auto'
        />
        <div>
          <h3  className="text-base text-[#5E5E5E] font-bold m-0">This action couldn&apos;t be completed right now.</h3>
          <p className="text-sm text-[#5E5E5E] font-normal mb-12"> We&apos;re currently fixing the issue. In the meantime, please try closing the app completely and reopening it.</p>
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
