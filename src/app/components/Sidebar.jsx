'use client'
import React, { useState } from 'react';
import { FaSchoolFlag } from "react-icons/fa6";
import { FaBookOpen } from "react-icons/fa";
import Image from 'next/image';
import Acadally_logo from '../../../public/images/acadallyLogo.svg';
import '../../../public/style/onboarding.css';
import Acadally_collapsed_logo from '../../../public/images/Acadally_Logo_colleps.svg'; 


// export default function Sidebar({ isCollapsed, className }) {
//   const [active, setActive] = useState('Schools'); // Initialize active state

//   return (
//     <div className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${className}`}>
//       <Image src={Acadally_logo} alt="Acadally logo" className="comp_logo" />
//       <nav>
//         <button className={`sidenav_top ${active === 'Schools' ? 'active' : ''}`} onClick={() => setActive('Schools')}>
//         <FaSchoolFlag />
//           <p>Schools</p>
//         </button>
//         <button className={`sidenav_top ${active === 'Courses' ? 'active' : ''}`} onClick={() => setActive('Courses')}>
//         <FaBookOpen />
//           <p>Courses</p>
//         </button>
      
//       </nav>
//     </div>
//   );
// }


export default function Sidebar({ isCollapsed, className }) {
  const [active, setActive] = useState('Schools'); // Initialize active state

  // Toggle logo based on the isCollapsed state
  const logoSource = isCollapsed ? Acadally_collapsed_logo : Acadally_logo;

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${className}`}>
      {/* Add conditional class or inline style */}
      <Image 
        src={logoSource} 
        alt="Acadally logo" 
        className={`comp_logo ${isCollapsed ? 'collapsed-logo' : ''}`} // Conditionally add a class
        style={isCollapsed ? { width: '35px', height: '35px', marginTop:"15px" } : {}} // Inline styles for collapsed state
      />
      <nav>
        <button className={`sidenav_top ${active === 'Schools' ? 'active' : ''}`} onClick={() => setActive('Schools')}>
          <FaSchoolFlag />
          <p>Schools</p>
        </button>
        <button className={`sidenav_top ${active === 'Courses' ? 'active' : ''}`} onClick={() => setActive('Courses')}>
          <FaBookOpen />
          <p>Courses</p>
        </button>
      </nav>
    </div>
  );
}
