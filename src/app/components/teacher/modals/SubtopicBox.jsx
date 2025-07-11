'use client';
import React from 'react';
import Image from 'next/image';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';
import BoosterUpArrow from '../../../../../public/images/studentimg/BoosterUpArrow.svg';
import BoosterUpBigArrow from '../../../../../public/images/studentimg/BoosterUpBigArrow.svg';
import RightArrow from '../../../../../public/images/teacher/rightArrow.svg';
import LockedPaa from '../../../../../public/images/teacher/paaLock.svg';
import PaaChest from '../../../../../public/images/teacher/PaaChest.svg';

const SubtopicBox = ({ 
    status, 
    title, 
    id, 
    activeSubtopicId, 
    toggleSubtopic, 
    paaFeedback, 
    preCategory, 
    lu_ids,
    studentData,
    borderCardLu
}) => {
    return (
        <div 
            className={`BoosterReportsubtopic ${status.toLowerCase()}`} 
            style={{ marginBottom: '10px', cursor: 'pointer' }} 
            onClick={status.toLowerCase() !== 'unattempted' ? () => toggleSubtopic(id) : null}
        >
            <div className="dfa g5" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="subtopic-line" style={{ height: '50px' }}></span>
                    <p className="df g5">
                        <span style={{ fontSize: '14px' }}>{title}</span>
                        {preCategory ? (
                            <div className="popup-student-info" style={{gap:'15px'}}>
                                <span className={`status-badge ${preCategory.toLowerCase()}`} style={{width:'110px'}}>
                                    {preCategory.charAt(0).toUpperCase() + preCategory.slice(1)}
                                </span>
                                <span><Image src={RightArrow} alt="Arrow" width={25} height={25} /></span>
                                <span className={`status-badge ${status.toLowerCase()}`}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </span>
                            </div>
                        ) : (
                            <div className="popup-student-info" style={{gap:'15px'}}>
                                <span className={`status-badge ${status.toLowerCase()}`} style={{width:'110px'}}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </span>
                            </div>
                        )}
                    </p>
                </div>

                {status.toLowerCase() !== 'unattempted' && (
                    <div
                        className="subtopic-toggle-icon"
                        style={{ cursor: 'pointer', fontSize: '24px' }}
                    >
                        {activeSubtopicId === id ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                )}
            </div>

            {activeSubtopicId === id && (
                <div className="subtopic-content" style={{ gap: '10px' }}>
                    {paaFeedback?.map((feedback, feedbackIndex) => (
                        <div key={feedbackIndex} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {/* Parent Learning Unit */}
                            <div className="d-flex feedback-needscard1">
                                <div 
                                    className={`booster-feedback-topcard1
                                    ${
                                    feedback?.enable == false
                                        ? "lockedPaa-card"
                                        : feedback?.tag === "Proficient"
                                        ? feedback?.lu_id === borderCardLu
                                        ? "proficient-card proficient-card-border"
                                        : "proficient-card"
                                        : feedback?.tag === "Need Practice"
                                        ? feedback?.lu_id === borderCardLu
                                        ? "needspractice-card needspractice-card-border"
                                        : "needspractice-card"
                                        : ""
                                    }`}
                                >
                                    <div className="dfac1">
                                        <div className="paa-tag-button">
                                            <div>
                                                {feedback?.enable === true ? (
                                                    feedback?.tag && (
                                                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                            {!lu_ids.includes(feedback.lu_id) && (
                                                                <div className="tch_repo_tooltip-container">
                                                                    <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                    <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                        <div className='paaChestTooltipimg'>
                                                                            <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                        </div>
                                                                        <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            <div>
                                                                <button className={feedback.tag === "Proficient" ? "reportBtnProficient" : feedback.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                    {feedback.tag}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )
                                                ) : (
                                                    <button className="reportBtnlockedPaa">
                                                        Locked
                                                    </button>
                                                )}
                                            </div>
                                            <div>
                                                {feedback?.enable == false && (
                                                    <Image src={LockedPaa} width={30} height={30} />
                                                )}
                                            </div>
                                        </div>
                                        
                                        <p className="topcard-txt">{feedback.lu_name}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Child Learning Units */}
                            {Array.isArray(feedback.child) &&
                                feedback.child.map((child, childIndex) => (
                                    <div key={childIndex} >
                                        {childIndex == 0 && (
                                            <div className="d-flex feedback-needscard1">
                                                <div className="flexarrow" style={{ top: "-10px", left: "5px" }} >
                                                    <Image src={BoosterUpArrow} alt="Coin Icon" width={70} height={70} />
                                                </div>
                                                <div
                                                    className={`${
                                                        {
                                                        0: "booster-feedback-topcard3 ",
                                                        1: "booster-feedback-topcard4 ",
                                                        2: "booster-feedback-topcard5 ",
                                                        }[childIndex] || ""
                                                    } ${
                                                        child?.enable == false
                                                        ? "lockedPaa-card"
                                                        : child?.tag == "Proficient"
                                                        ? child?.lu_id == borderCardLu
                                                            ? "proficient-card proficient-card-border"
                                                            : "proficient-card"
                                                        : child?.tag == "Need Practice"
                                                        ? child?.lu_id == borderCardLu
                                                            ? "needspractice-card needspractice-card-border"
                                                            : "needspractice-card"
                                                        : ""
                                                    }`}
                                                >
                                                    <div className="dfac1">
                                                        <div className="paa-tag-button">
                                                            <div>
                                                                {child?.enable === true ? (
                                                                    child?.tag && (
                                                                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                                            {!lu_ids.includes(child.lu_id) && (
                                                                                <div className="tch_repo_tooltip-container">
                                                                                    <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                                    <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                                        <div className='paaChestTooltipimg'>
                                                                                            <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                                        </div>
                                                                                        <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                                    </div>
                                                                                </div>
                                                                            )}

                                                                            <div>
                                                                                <button className={child.tag === "Proficient" ? "reportBtnProficient" : child.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                                    {child.tag}
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    )
                                                                ) : (
                                                                    <button className="reportBtnlockedPaa">
                                                                        Locked
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div>
                                                                {child?.enable == false && (
                                                                    <Image src={LockedPaa} width={30} height={30} />
                                                                )}
                                                            </div>
                                                        </div>
                                                        <p className="topcard-txt">{child.lu_name}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {childIndex > 0 && (
                                            <div className="d-flex feedback-needscard1">
                                                <div className="flexarrow" style={{ top: "-100px", left: "9px", }}>
                                                    <Image src={BoosterUpBigArrow} alt="Coin Icon" width={70} height={150} />
                                                </div>

                                                <div 
                                                className={`booster-feedback-topcard3
                                                    ${child?.enable == false
                                                        ? "lockedPaa-card"
                                                        : child?.tag === "Proficient"
                                                        ? child?.lu_id === borderCardLu
                                                        ? "proficient-card proficient-card-border"
                                                        : "proficient-card"
                                                        : child?.tag === "Need Practice"
                                                        ? child?.lu_id === borderCardLu
                                                        ? "needspractice-card needspractice-card-border"
                                                        : "needspractice-card"
                                                        : ""
                                                    }`}
                                                >
                                                    <div className="dfac1">
                                                        <div className="paa-tag-button">
                                                            <div>
                                                                {child?.enable === true ? (
                                                                    child?.tag && (
                                                                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                                            {!lu_ids.includes(child.lu_id) && (
                                                                                <div className="tch_repo_tooltip-container">
                                                                                    <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                                    <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                                        <div className='paaChestTooltipimg'>
                                                                                            <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                                        </div>
                                                                                        <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                                    </div>
                                                                                </div>
                                                                            )}

                                                                            <div>
                                                                                <button className={child.tag === "Proficient" ? "reportBtnProficient" : child.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                                    {child.tag}
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    )
                                                                ) : (
                                                                    <button className="reportBtnlockedPaa">
                                                                        Locked
                                                                    </button>
                                                                )}
                                                            </div>
                                                            <div>
                                                                {child?.enable == false && (
                                                                    <Image src={LockedPaa} width={30} height={30} />
                                                                )}
                                                            </div>
                                                        </div>
                                                        <p className="topcard-txt">{child.lu_name}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Grandchild Learning Units */}
                                        {Array.isArray(child.child) &&
                                            child.child.map((grandchild, grandchildIndex) => (
                                                <div key={grandchildIndex} style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '10px 0px' }}>

                                                    {grandchildIndex == 0 && (
                                                        <div className="d-flex feedback-needscard1">
                                                            <div className="flexarrow" style={{ top: "-10px", left: "5px" }} >
                                                                <Image src={BoosterUpArrow} alt="Coin Icon" width={70} height={70} />
                                                            </div>
                                                            <div
                                                                className={`${
                                                                    {
                                                                    0: "booster-feedback-topcard4 ",
                                                                    1: "booster-feedback-topcard5 ",
                                                                    2: "booster-feedback-topcard6 ",
                                                                    }[grandchildIndex] || ""
                                                                } ${
                                                                    grandchild?.enable == false
                                                                    ? "lockedPaa-card"
                                                                    : grandchild?.tag == "Proficient"
                                                                    ? grandchild?.lu_id == borderCardLu
                                                                        ? "proficient-card proficient-card-border"
                                                                        : "proficient-card"
                                                                    : grandchild?.tag == "Need Practice"
                                                                    ? grandchild?.lu_id == borderCardLu
                                                                        ? "needspractice-card needspractice-card-border"
                                                                        : "needspractice-card"
                                                                    : ""
                                                                }`}
                                                            >
                                                                <div className="dfac1">
                                                                    <div className="paa-tag-button">
                                                                        <div>
                                                                            {grandchild?.enable === true ? (
                                                                                grandchild?.tag && (
                                                                                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                                                        {!lu_ids.includes(grandchild.lu_id) && (
                                                                                            <div className="tch_repo_tooltip-container">
                                                                                                <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                                                <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                                                    <div className='paaChestTooltipimg'>
                                                                                                        <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                                                    </div>
                                                                                                    <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                                                </div>
                                                                                            </div>
                                                                                        )}

                                                                                        <div>
                                                                                            <button className={grandchild.tag === "Proficient" ? "reportBtnProficient" : grandchild.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                                                {grandchild.tag}
                                                                                            </button>
                                                                                        </div>
                                                                                    </div>
                                                                                )
                                                                            ) : (
                                                                                <button className="reportBtnlockedPaa">
                                                                                    Locked
                                                                                </button>
                                                                            )} 
                                                                        </div>
                                                                        <div>
                                                                            {grandchild?.enable == false && (
                                                                                <Image src={LockedPaa} width={30} height={30} />
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                    <p className="topcard-txt">
                                                                        {grandchild.lu_name}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {grandchildIndex > 0 && (
                                                        <div className="d-flex feedback-needscard1">
                                                            <div className="flexarrow" style={{ top: "-100px", left: "9px" }}>
                                                                <Image src={BoosterUpBigArrow} alt="Coin Icon" width={70} height={150} />
                                                            </div>
                                                            <div
                                                            className={`booster-feedback-topcard4
                                                            ${grandchild?.enable == false
                                                                ? "lockedPaa-card"
                                                                : grandchild?.tag === "Proficient"
                                                                ? grandchild?.lu_id === borderCardLu
                                                                ? "proficient-card proficient-card-border"
                                                                : "proficient-card"
                                                                : grandchild?.tag === "Need Practice"
                                                                ? grandchild?.lu_id === borderCardLu
                                                                ? "needspractice-card needspractice-card-border"
                                                                : "needspractice-card"
                                                                : ""
                                                            }`}
                                                            >
                                                              <div className="dfac1">
                                                                <div className="paa-tag-button">
                                                                        <div>
                                                                            {grandchild?.enable === true ? (
                                                                                grandchild?.tag && (
                                                                                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                                                        {!lu_ids.includes(grandchild.lu_id) && (
                                                                                            <div className="tch_repo_tooltip-container">
                                                                                                <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                                                <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                                                    <div className='paaChestTooltipimg'>
                                                                                                        <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                                                    </div>
                                                                                                    <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                                                </div>
                                                                                            </div>
                                                                                        )}

                                                                                        <div>
                                                                                            <button className={grandchild.tag === "Proficient" ? "reportBtnProficient" : grandchild.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                                                {grandchild.tag}
                                                                                            </button>
                                                                                        </div>
                                                                                    </div>
                                                                                )
                                                                            ) : (
                                                                                <button className="reportBtnlockedPaa">
                                                                                    Locked
                                                                                </button>
                                                                            )}
                                                                        </div>
                                                                        <div>
                                                                            {grandchild?.enable == false && (
                                                                                <Image src={LockedPaa} width={30} height={30} />
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                    <p className="topcard-txt">
                                                                        {grandchild.lu_name}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Nested Sub-Children */}
                                                    {Array.isArray(grandchild.child) &&
                                                        grandchild.child.map((subchild, subIndex) => (
                                                              <div key={subIndex}  >
                                                                {subIndex == 0 && (
                                                                    <div className="d-flex feedback-needscard1">
                                                                        <div className="flexarrow" style={{ top: "-10px", left: "5px" }} >
                                                                            <Image src={BoosterUpArrow} alt="Coin Icon" width={70} height={70} />
                                                                        </div>
                                                                        <div
                                                                            className={`${
                                                                                {
                                                                                0: "booster-feedback-topcard5 ",
                                                                                1: "booster-feedback-topcard6 ",
                                                                                2: "booster-feedback-topcard7 ",
                                                                                }[subIndex] || ""
                                                                            } ${
                                                                                subchild?.enable == false
                                                                                ? "lockedPaa-card"
                                                                                : subchild?.tag == "Proficient"
                                                                                ? subchild?.lu_id == borderCardLu
                                                                                    ? "proficient-card proficient-card-border"
                                                                                    : "proficient-card"
                                                                                : subchild?.tag == "Need Practice"
                                                                                ? subchild?.lu_id == borderCardLu
                                                                                    ? "needspractice-card needspractice-card-border"
                                                                                    : "needspractice-card"
                                                                                : ""
                                                                            }`}
                                                                        >
                                                                            <div className="dfac1">
                                                                                <div className="paa-tag-button">
                                                                                    <div>
                                                                                        {subchild?.enable === true ? (
                                                                                            subchild?.tag && (
                                                                                                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                                                                    {!lu_ids.includes(subchild.lu_id) && (
                                                                                                        <div className="tch_repo_tooltip-container">
                                                                                                            <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                                                            <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                                                                <div className='paaChestTooltipimg'>
                                                                                                                    <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                                                                </div>
                                                                                                                <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                                                            </div>
                                                                                                        </div>
                                                                                                    )}

                                                                                                    <div>
                                                                                                        <button className={subchild.tag === "Proficient" ? "reportBtnProficient" : subchild.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                                                            {subchild.tag}
                                                                                                        </button>
                                                                                                    </div>
                                                                                                </div>
                                                                                            )
                                                                                        ) : (
                                                                                            <button className="reportBtnlockedPaa">
                                                                                                Locked
                                                                                            </button>
                                                                                        )} 
                                                                                    </div> 
                                                                                    <div>
                                                                                        {subchild?.enable == false && (
                                                                                            <Image src={LockedPaa} width={30} height={30} />
                                                                                        )}
                                                                                    </div>
                                                                                </div>
                                                                                <p className="topcard-txt">
                                                                                    {subchild.lu_name}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                                {subIndex > 0 && (
                                                                    <div className="d-flex feedback-needscard1">
                                                                        <div className="flexarrow" style={{ top: "-100px", left: "9px" }}>
                                                                            <Image src={BoosterUpBigArrow} alt="Coin Icon" width={70} height={150} />
                                                                        </div>
                                                                        <div
                                                                        className={`booster-feedback-topcard3
                                                                        ${subchild?.enable == false
                                                                            ? "lockedPaa-card"
                                                                            : subchild?.tag === "Proficient"
                                                                            ? subchild?.lu_id === borderCardLu
                                                                            ? "proficient-card proficient-card-border"
                                                                            : "proficient-card"
                                                                            : subchild?.tag === "Need Practice"
                                                                            ? subchild?.lu_id === borderCardLu
                                                                            ? "needspractice-card needspractice-card-border"
                                                                            : "needspractice-card"
                                                                            : ""
                                                                        }`} 
                                                                        >
                                                                            <div className="dfac1">
                                                                                <div className="paa-tag-button">
                                                                                    <div>
                                                                                        {subchild?.enable === true ? (
                                                                                            subchild?.tag && (
                                                                                                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                                                                    {!lu_ids.includes(subchild.lu_id) && (
                                                                                                        <div className="tch_repo_tooltip-container">
                                                                                                            <Image src={PaaChest} alt="Issue" width={25} height={25} />
                                                                                                            <div className="tch_repo_tooltip" style={{ left: '125px', width: '280px' , display:'flex', alignItems: 'center', gap: '10px' , padding: '10px'}}>
                                                                                                                <div className='paaChestTooltipimg'>
                                                                                                                    <Image src={PaaChest} alt="Issue" width={20} height={20} />
                                                                                                                </div>
                                                                                                                <p>This is a prior knowledge concept that students need to learn first to understand this topic.</p>
                                                                                                            </div>
                                                                                                        </div>
                                                                                                    )}

                                                                                                    <div>
                                                                                                        <button className={subchild.tag === "Proficient" ? "reportBtnProficient" : subchild.tag === "Need Practice" ? "reportBtnNeedspractice" : ""}>
                                                                                                            {subchild.tag}
                                                                                                        </button>
                                                                                                    </div>
                                                                                                </div>
                                                                                            )
                                                                                        ) : (
                                                                                            <button className="reportBtnlockedPaa">
                                                                                                Locked
                                                                                            </button>
                                                                                        )} 
                                                                                    </div>
                                                                                    <div>
                                                                                        {subchild?.enable == false && (
                                                                                            <Image src={LockedPaa} width={30} height={30} />
                                                                                        )}
                                                                                    </div>
                                                                                </div>
                                                                                <p className="topcard-txt">
                                                                                    {subchild.lu_name}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                </div>
                                            ))}
                                    </div>
                                ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SubtopicBox;
