'use client';
import React from 'react';
import '../../../../public/style/student.css';
import BoosterPaa from '../../components/studentcomponent/BoosterPaa';
import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';

export default function Paa() {

  // const paaTest = localStorage.getItem('paa');
  // console.log('paaTest',JSON.parse(paaTest));
  return (
    <div >
      <BoosterPaa/>

      {/* <BoosterTestEnvironment/> */}
  </div>
  );
}
