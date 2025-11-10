import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const Loader = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    createPortal(<div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex justify-center items-center z-[9999] w-screen h-screen" style={{ zIndex: 10000, background: 'rgba(0, 0, 0, 0.7)' }}>
      <div
        className="w-[100px] h-[100px] rounded-full inline-block relative box-border"
        style={{
          border: '5px solid',
          borderColor: '#8AB424 #8AB424 transparent #8AB424',
          animation: 'rotation 1.5s linear infinite'
        }}
      >
        <div
          className="absolute top-0 bottom-0 left-0 right-0 m-auto rounded-full box-border w-[85px] h-[85px]"
          style={{
            border: '4px solid',
            borderColor: 'transparent transparent #ff8a00 #ff8a00',
            animation: 'rotationBack 0.7s linear infinite'
          }}
        ></div>
        <div
          className="absolute top-0 bottom-0 left-0 right-0 m-auto rounded-full box-border w-[70px] h-[70px]"
          style={{
            border: '4px solid',
            borderColor: '#fff #fff transparent transparent',
            animation: 'rotation 2s linear infinite'
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes rotation {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes rotationBack {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
      `}</style>
    </div>, document.body)
  );
};

export default Loader;
