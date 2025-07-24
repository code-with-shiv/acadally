"use client";
import React, { useEffect, useState } from "react";
import * as mammoth from "mammoth";

const Shimmer = () => (
  <div style={{ maxHeight: 600, overflowY: "auto" }}>
    <div className="shimmer" style={{
      height: 400,
      borderRadius: 8,
      background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 37%, #f0f0f0 63%)",
      backgroundSize: "400% 100%",
      animation: "shimmer 1.2s infinite",
      marginBottom: 16
    }} />
    <style>{`
      @keyframes shimmer {
        0% { background-position: -400px 0; }
        100% { background-position: 400px 0; }
      }
    `}</style>
  </div>
);

const PrivacyPolicy = () => {
  const [termsHtml, setTermsHtml] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/file/Acadally_Privacy_Policy.docx")
      .then((res) => res.arrayBuffer())
      .then((arrayBuffer) =>
        mammoth.convertToHtml({ arrayBuffer }).then((result) => {
          setTermsHtml(result.value);
          setLoading(false);
        })
      );
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 24, background: "#fff", borderRadius: 8 }}>
      <h1 style={{ textAlign: "center", marginBottom: 32 }}>Privacy Policy</h1>
      {loading ? (
        <Shimmer />
      ) : (
        <div
          style={{ maxHeight: 600, overflowY: "auto", lineHeight: 1.7, fontSize: 16, paddingRight: 12 }}
          dangerouslySetInnerHTML={{ __html: termsHtml }}
        />
      )}
    </div>
  );
};

export default PrivacyPolicy;