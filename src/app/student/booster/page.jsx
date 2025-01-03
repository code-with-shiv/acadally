'use client';
import React from 'react';
import '../../../../public/style/student.css';
import BoostMainContent from '../../components/studentcomponent/booster/BoostMainContent';
import BoostRightSection from '../../components/studentcomponent/booster/BoostRightSection';

export default function Booster() {
  return (
    <div className="booster_container">
      <BoostMainContent />
      <BoostRightSection />
    </div>
  );
}
