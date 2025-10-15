import React, { useState } from "react";
import Image from "next/image";
import Prepare1 from "../../../../public/images/studentimg/prepare1.svg";
import Prepare2 from "../../../../public/images/studentimg/prepare2.svg";
import { FaChevronRight } from "react-icons/fa6";
import axiosInstance from "../../auth";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";

const Prepare = () => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const handleRevision = () => {
    setIsLoader(true);
    router.push(`/student/revisionzone`);
  };

  return (
    <div className="raiseAticket">
      <h2 className="progresstitle">Prepare</h2>
      <div className="prepare-cards-container">
        <div className="prepare-card" onClick={() => handleRevision()}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <Image
              src={Prepare1}
              alt="Revision Zone"
              width={100}
              height={100}
            />
            <div className="prepare-card-content">
              <h3 className="prepare-card-title">Revision Zone</h3>
              <p className="prepare-card-description">
                Revise and test yourself on multiple chapters together.
              </p>
            </div>
          </div>
          <FaChevronRight style={{ color: "#3EA8FF" }} />
        </div>

        {/* <div className="prepare-card" onClick={() => openFlashcard('olympiad')}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Image 
                    src={Prepare2} 
                    alt="Olympiad Zone" 
                    width={100} 
                    height={100}
                    />
                
                    <div className="prepare-card-content">
                        <h3 className="prepare-card-title">Olympiad Zone</h3>
                        <p className="prepare-card-description">
                        Prepare for Olympiads with focused, expert-level practice.
                        </p>
                    </div>
                </div>
                <FaChevronRight style={{ color: '#FF8A00'}} />
            </div> */}
      </div>
      {/* {isLoader && <Loader />} */}
      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default Prepare;
