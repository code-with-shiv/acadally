'use client';
import React from 'react';
import '../../../../public/style/student.css';
import BoosterRemedial from '../../components/studentcomponent/BoosterRemedial';
import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';

export default function Booster() {

  // const paaTest = localStorage.getItem('paa');
  // console.log('paaTest',JSON.parse(paaTest));
  return (
    <div >
      <BoosterRemedial/>

      {/* <BoosterTestEnvironment/> */}
  </div>
  );
}
