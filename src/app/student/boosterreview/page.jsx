'use client';
import React, { useEffect, useState } from 'react';
import '../../../../public/style/student.css';
import BoosterReview from '../../components/studentcomponent/BoosterReview';
import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';
import { useSearchParams } from 'next/navigation';

export default function Review() {

  // const paaTest = localStorage.getItem('paa');
  // console.log('paaTest',JSON.parse(paaTest));
  const searchParams = useSearchParams();
  const idparam = searchParams.get("home");
  const[homeId,setHomeId]= useState(1);
// const paaTest = localStorage.getItem('paa');
// console.log('paaTest',JSON.parse(paaTest));
useEffect(() => {
  // Set state based on query parameters
  idparam ? setHomeId(idparam) : 0;
}, [idparam]);
  return (
    <div >
      <BoosterReview homeId={homeId}/>

      {/* <BoosterTestEnvironment/> */}
  </div>
  );
}
