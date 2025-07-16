// 'use client';
// import React from 'react';
// import Image from 'next/image';
// import errorimg from '../../../../../public/images/studentimg/apierrorimg.svg';

// // export default function ErrorPopup({ message = "Something went wrong!", onClose ,onReportIssue}) {
// //     console.log('ErrorPopup rendered with message:', message);
// //   return (
// //     <div style={{
// //       position: 'fixed',
// //       top: 0, left: 0,
// //       width: '100vw',
// //       height: '100vh',
// //       backgroundColor: 'rgba(247,247,247,0.7)', // semi-transparent overlay
// //       display: 'flex',
// //       alignItems: 'center',
// //       justifyContent: 'center',
// //       zIndex: 9999,
// //       pointerEvents: 'auto'
// //     }}>
// //       <div style={{
// //         background: '#fff',
// //         padding: '40px 30px',
// //         borderRadius: '10px',
// //         boxShadow: '0 0 10px rgba(0,0,0,0.1)',
// //         width: '350px',
// //         textAlign: 'center'
// //       }}>
// //         <Image
// //           src={errorimg}
// //           alt="error"
// //           width={150}
// //           style={{ marginBottom: '30px' }}
// //         />

// //         <h2 style={{ color: '#1e1e1e', fontSize: '22px', marginBottom: '20px' }}>
// //           {/* {message} */}
// //         </h2>
// //         <p style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>
// //           This action couldn’t be completed right now.
// //         </p>
// //         <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px' }}>
// //           We&apos;re currently fixing the issue. In the meantime, please try closing the app completely and reopening it.
// //         </p>

// //         <button
// //           style={{
// //             backgroundColor: '#ff8900',
// //             color: '#fff',
// //             border: 'none',
// //             padding: '12px 20px',
// //             borderRadius: '6px',
// //             fontSize: '15px',
// //             cursor: 'pointer',
// //             marginRight: '10px'
// //           }}
// //         //   onClick={() => {onClose();console.log('Issue reported!')}}
// //           onClick={() => onReportIssue && onReportIssue(message)}
// //         >
// //           Report Issue
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }








// import Loader from '../../../components/studentcomponent/Loader'; // Import your loader component

// export default function ErrorPopup({ message = "Something went wrong!", onClose, onReportIssue, loading = false }) {
//   return (
//     <div style={{
//       position: 'fixed',
//       top: 0, left: 0,
//       width: '100vw',
//       height: '100vh',
//       backgroundColor: 'rgba(247,247,247,0.7)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       zIndex: 9999,
//       pointerEvents: 'auto'
//     }}>
//       <div style={{
//         background: '#fff',
//         padding: '40px 30px',
//         borderRadius: '10px',
//         boxShadow: '0 0 10px rgba(0,0,0,0.1)',
//         width: '350px',
//         textAlign: 'center'
//       }}>
//         <Image
//           src={errorimg}
//           alt="error"
//           width={150}
//           style={{ marginBottom: '30px' }}
//         />
//         <h2 style={{ color: '#1e1e1e', fontSize: '22px', marginBottom: '20px' }}>
//           {/* {message} */}
//         </h2>
//         <p style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>
//           This action couldn’t be completed right now.
//         </p>
//         <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px' }}>
//           We&apos;re currently fixing the issue. In the meantime, please try closing the app completely and reopening it.
//         </p>
//         {loading ? (
//           <Loader /> // Show loader while reporting
//         ) : (
//           <button
//             style={{
//               backgroundColor: '#ff8900',
//               color: '#fff',
//               border: 'none',
//               padding: '12px 20px',
//               borderRadius: '6px',
//               fontSize: '15px',
//               cursor: 'pointer',
//               marginRight: '10px'
//             }}
//             onClick={() => onReportIssue && onReportIssue(message)}
//           >
//             Report Issue
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }




'use client';
import React from 'react';
import Image from 'next/image';
import errorimg from '../../../../../public/images/studentimg/apierrorimg.svg';
import Loader from '../../../components/studentcomponent/Loader'; // Import your loader component
export default function ErrorPopup({ message = "Something went wrong!", onClose, onReportIssue, loading = false }) {
  return (
    <div  className="popup-overlay">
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
          <h3 style={{marginBottom: '10px'}}>This action couldn&apos;t be completed right now.</h3>
          <p style={{fontSize:'13px' , marginBottom: '30px'}}> We&apos;re currently fixing the issue. In the meantime, please try closing the app completely and reopening it.</p>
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
    </div>
  );
}
