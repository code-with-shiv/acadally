'use client';

import React from 'react';
import '../../../../public/style/student.css';
import { createPortal } from 'react-dom';

const Loader = () => {
  if (typeof window === 'undefined') {
    return null;
  }
  
  return (
    createPortal(<div style={{zIndex:10000}} className="std-loader-container">
      <div className="std-loader"></div>
    </div> , document.body)
  );
};

export default Loader;
