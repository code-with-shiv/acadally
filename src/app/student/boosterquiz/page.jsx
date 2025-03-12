'use client';
import React from 'react';
import '../../../../public/style/student.css';
import BoosterQuiz from '../../components/studentcomponent/BoosterQuiz';
import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';

export default function BoosterQuizData() {

  // const paaTest = localStorage.getItem('paa');
  // console.log('paaTest',JSON.parse(paaTest));
  return (
    <div >
      <BoosterQuiz/>

      {/* <BoosterTestEnvironment/> */}
  </div>
  );
}
