'use client';
import React, { useEffect, useState } from 'react';
import '../../../../public/style/student.css';
import BoosterRemedial from '../../components/studentcomponent/BoosterRemedial';
import { useSearchParams } from 'next/navigation';

export default function Booster() {

  const searchParams = useSearchParams();
    const idparam = searchParams.get("home");
    const[homeId,setHomeId]= useState(1);
    const [resourceValue, setResourceValue] = useState(0);
    const [pageStatus, setPageStatus] = useState('');
    const[showStaticpopup,setShowStaticpopup] = useState(0);
    const showstaticpopupparam = searchParams.get("showstaticpopup");
    const pagestatusparam = searchParams.get("pagestatus");
      const resourceValueparam = searchParams.get("resourceValue");
  useEffect(() => {
    // Set state based on query parameters
    idparam ? setHomeId(idparam) : 0;
    resourceValueparam ? setResourceValue(resourceValueparam) : 0;
    pagestatusparam ? setPageStatus(pagestatusparam) : '';
    showstaticpopupparam ? setShowStaticpopup(showstaticpopupparam) : 0;
  }, [idparam,resourceValueparam,pagestatusparam],showstaticpopupparam);

  return (
    <div >
      <BoosterRemedial homeId={homeId} resourceValue={resourceValue} pageStatus={pageStatus} showStaticpopup={showStaticpopup}/>
  </div>
  );
}
