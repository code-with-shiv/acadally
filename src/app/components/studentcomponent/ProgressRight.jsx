`use client`;
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ProficientIcon from '../../../../public/images/studentimg/ProficientIcon.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import DevelopingIcon from '../../../../public/images/studentimg/DevelopingIcon.svg';
import { useRouter } from 'next/navigation';

const ProgressRight = ({progressChapterData,progressChapterDataTab,progressChapterRight,chapterId,courseId,showBeginner,setShowBeginner,showProficient,setShowProficient,showDeveloping,setShowDeveloping,setShowList,showKey,setShowKey}) => {

    

    const router = useRouter();
    console.log('Rsection',chapterId);
    console.log('Rsection',courseId);
    console.log('progressChapterDataTabprogressChapterDataTab',progressChapterDataTab);
    console.log('progressChapterDataprogressChapterData',progressChapterData);
    let beginner_count = 0;
    let developing_count = 0;
    let proficient_count = 0;

    // if (progressChapterData.status == 'Success' && progressChapterData.data.tab_flag == true) {

    if(progressChapterRight == true){

        beginner_count =  progressChapterData.data &&  progressChapterData.data.tab && progressChapterData.data.tab.beginner_count ? progressChapterData.data.tab.beginner_count : 0;
        developing_count = progressChapterData.data && progressChapterData.data.tab && progressChapterData.data.tab.developing_count ? progressChapterData.data.tab.developing_count : 0;
        proficient_count = progressChapterData.data && progressChapterData.data.tab && progressChapterData.data.tab.proficient_count ? progressChapterData.data.tab.proficient_count: 0;
        }else{
    
        beginner_count = progressChapterDataTab.data && progressChapterDataTab.data.tab && progressChapterDataTab.data.tab.beginner_count ? progressChapterDataTab.data.tab.beginner_count :0;
        developing_count = progressChapterDataTab.data && progressChapterDataTab.data.tab && progressChapterDataTab.data.tab.developing_count ? progressChapterDataTab.data.tab.developing_count : 0;
        proficient_count = progressChapterDataTab.data && progressChapterDataTab.data.tab && progressChapterDataTab.data.tab.proficient_count ? progressChapterDataTab.data.tab.proficient_count : 0;
        
        }
    // }
    const handleHomepage = () =>{
        // console.log('test');
        // console.log(chapterId);
        router.push(`/student?courseId=${courseId}&chapterId=${chapterId}&status=1`);

    }

    const handleshow = (id) => {
        if (progressChapterRight) return;
        //showKey progress-card-report
        // setVisibleCard((prev) => (prev === id ? null : id)); // Toggle visibility
            setShowKey((prev) => (prev == id ? 0 : id));
            console.log('setVisibleCard1',showKey);
            console.log('setVisibleCard2',id);
            setShowList(true);
        if(showKey == id){
            setShowBeginner(true);
            setShowProficient(true);
            setShowDeveloping(true);
        }else{
        if(id == 1){
            setShowBeginner(true);
            setShowProficient(false);
            setShowDeveloping(false);
        }else if(id == 2){
            setShowBeginner(false);
            setShowProficient(false);
            setShowDeveloping(true);
        }else if(id == 3){
            setShowBeginner(false);
            setShowProficient(true);
            setShowDeveloping(false);
        }
    }
      };

    return (
        <div className="progress-right">
            {/* Beginner Card */}
            {/* showKey progress-card-report */}
            <div className= {(showKey == 1) ? "progress-card-report" : "progress-card"} onClick={() => handleshow(1)}>
                <div className="progress-content">
                    <span className="progress-title">Beginner</span>
                    <span className="progress-count">{beginner_count}</span>
                </div>
                <div className="progress-icon">
                    <Image src={BeginnerIcon} alt="Beginner Icon" />

                </div>
            </div>

            {/* Developing Card */}
            <div className= {(showKey == 2) ? "progress-card-report" : "progress-card"} onClick={() => handleshow(2)}>
                <div className="progress-content">
                    <span className="progress-title">Developing</span>
                    <span className="progress-count">{developing_count}</span>
                </div>
                <div className="progress-icon">
                    <Image src={DevelopingIcon} alt="Developing Icon" />
                </div>
            </div>

            {/* Proficient Card */}
            <div className= {(showKey == 3) ? "progress-card-report" : "progress-card"} onClick={() => handleshow(3)}>
                <div className="progress-content">
                    <span className="progress-title">Proficient</span>
                    <span className="progress-count">{proficient_count}</span>
                </div>
                <div className="progress-icon">
                    <Image src={ProficientIcon} alt="Proficient Icon" />
                </div>
            </div>

            {/* Chapter Progress Card */}
            <div className="chapter-progress-card">
                <div className="chapter-content">
                    <span>Your chapter progress</span>
                    <button className="journey-button" onClick={handleHomepage}> View Journey</button>
                </div>
                {/* <div className="chapter-illustration">
                    
                </div> */}
            </div>

        </div>
    );
};

export default ProgressRight;
