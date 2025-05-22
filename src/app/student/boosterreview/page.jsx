'use client';
import React, { useEffect, useState } from 'react';
import '../../../../public/style/student.css';
import BoosterReview from '../../components/studentcomponent/BoosterReview';
import { useSearchParams } from 'next/navigation';

export default function Review() {

  const searchParams = useSearchParams();
  const idparam = searchParams.get("home");
  const resourceValueparam = searchParams.get("resourceValue");
  const [resourceValue, setResourceValue] = useState(0);

  const[homeId,setHomeId]= useState(1);

useEffect(() => {
  // Set state based on query parameters
  idparam ? setHomeId(idparam) : 0;
  resourceValueparam ? setResourceValue(resourceValueparam) : 0;
}, [idparam,resourceValueparam]);
  return (
    <div >
      <BoosterReview homeId={homeId} resourceValue={resourceValue}/>
  </div>
  );
}
