'use client';
import React, { useEffect, useState } from 'react';
import '../../../../public/style/student.css';
import BoosterPaa from '../../components/studentcomponent/BoosterPaa';
import { useSearchParams } from 'next/navigation';

export default function Paa() {

    const searchParams = useSearchParams();
    const idparam = searchParams.get("id");
    const homeparam = searchParams.get("home");
    const startpaaparam = searchParams.get("start");
    const[pathId,setPathId] = useState(0);
     const [startpaaValue,setstartpaavalue] = useState(0);
    const[homeId,setHomeId] = useState(0);
 const resourceValueparam = searchParams.get("resourceValue");
     const [pageStatus, setPageStatus] = useState('');
        const pagestatusparam = searchParams.get("pagestatus");
  
    const [resourceValue, setResourceValue] = useState(0);

    useEffect(() => {
        // Set state based on query parameters
        idparam ? setPathId(idparam) : 0;
        homeparam? setHomeId(homeparam) : 0;
        startpaaparam ? setstartpaavalue(startpaaparam) : 0;
        resourceValueparam ? setResourceValue(resourceValueparam) : 0;
  pagestatusparam ? setPageStatus(pagestatusparam) : '';
      }, [idparam,startpaaparam,resourceValueparam,pagestatusparam]);
  return (
    <div >
      <BoosterPaa pathId={pathId} homeId={homeId} startpaaValue={startpaaValue} resourceValue={resourceValue} pageStatus={pageStatus}/>
  </div>
  );
}
