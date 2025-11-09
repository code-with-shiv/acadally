"use client";
import React from "react";
import "../../../../public/style/student.css";
import { createPortal } from "react-dom";

const LoaderPaa = () => {
  return createPortal(
    <div style={{ zIndex: 10000 }} className="std-loader-container">
      <div className="std-loader"></div>
    </div>,
    document.body
  );
};

export default LoaderPaa;

// import React from "react";
// import Image from "next/image";
// import Prepare1 from "../../../../public/images/studentimg/prepare1.svg";
// import Prepare2 from "../../../../public/images/studentimg/prepare2.svg";
// import { useRouter } from "next/navigation";
// import axiosInstance from "../../auth";
// import { FaChevronRight } from "react-icons/fa6";

// const Prepare = () =>  {
//   const router = useRouter();

//   return (
//     <div className="raiseAticket">
//       <h2 className="progresstitle">Prepare</h2>

//         <div className="prepare-cards-container">
//             <div className="prepare-card">
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
//                     <Image
//                     src={Prepare1}
//                     alt="Revision Zone"
//                     width={100}
//                     height={100}
//                     />
//                     <div className="prepare-card-content">
//                         <h3 className="prepare-card-title">Revision Zone</h3>
//                         <p className="prepare-card-description">
//                         Revise and test yourself on multiple chapters together.
//                         </p>
//                     </div>
//                 </div>
//                 <FaChevronRight style={{ color: '#3EA8FF'}} />
//             </div>

//             <div className="prepare-card">
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
//                     <Image
//                     src={Prepare2}
//                     alt="Olympiad Zone"
//                     width={100}
//                     height={100}
//                     />

//                     <div className="prepare-card-content">
//                         <h3 className="prepare-card-title">Olympiad Zone</h3>
//                         <p className="prepare-card-description">
//                         Prepare for Olympiads with focused, expert-level practice.
//                         </p>
//                     </div>
//                 </div>
//                 <FaChevronRight style={{ color: '#FF8A00'}} />
//             </div>
//           </div>

//     </div>
//   );
// };

// export default Prepare;
