`use client`;
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ProficientIcon from '../../../../public/images/studentimg/ProficientIcon.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import DevelopingIcon from '../../../../public/images/studentimg/DevelopingIcon.svg';
import { useRouter } from 'next/navigation';


const ProgressRight = ({progressChapterData,progressChapterDataTab,progressChapterRight,chapterId,courseId}) => {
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
    return (
        <div className="progress-right">
            {/* Beginner Card */}
            
            <div className="progress-card">
                <div className="progress-content">
                    <span className="progress-title">Beginner</span>
                    <span className="progress-count">{beginner_count}</span>
                </div>
                <div className="progress-icon">
                    <Image src={BeginnerIcon} alt="Beginner Icon" />

                </div>
            </div>

            {/* Developing Card */}
            <div className="progress-card">
                <div className="progress-content">
                    <span className="progress-title">Developing</span>
                    <span className="progress-count">{developing_count}</span>
                </div>
                <div className="progress-icon">
                    <Image src={DevelopingIcon} alt="Developing Icon" />
                </div>
            </div>

            {/* Proficient Card */}
            <div className="progress-card">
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
