'use client';
import React from 'react';
import '../../../../public/style/student.css';
import BoosterReview from '../../components/studentcomponent/BoosterReview';
import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';

export default function Review() {

  // const paaTest = localStorage.getItem('paa');
  // console.log('paaTest',JSON.parse(paaTest));
  return (
    <div >
      <BoosterReview/>

      {/* <BoosterTestEnvironment/> */}
  </div>
  );
}
