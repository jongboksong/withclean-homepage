import React from "react";
import { createRoot } from "react-dom/client";

function Maintenance() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#f1f5f9",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      <section style={{
        width: "100%",
        maxWidth: "520px",
        background: "#ffffff",
        padding: "40px 24px",
        borderRadius: "24px",
        textAlign: "center",
        boxSizing: "border-box",
        boxShadow: "0 10px 40px #00000010"
      }}>
        <div style={{
          background: "#2563eb",
          color: "#fff",
          borderRadius: "16px",
          width: "64px",
          lineHeight: "64px",
          fontSize: "40px",
          fontWeight: "bold",
          margin: "0 auto"
        }}>W</div>

        <h2 style={{color:"#172554"}}>위드크린</h2>

        <h1 style={{color:"#0f172a"}}>
          홈페이지 시스템 점검 안내
        </h1>

        <p style={{color:"#64748b",lineHeight:1.8}}>
          더 편리하고 안정적인 서비스를 제공하기 위해
          홈페이지를 업그레이드하고 있습니다.
          <br/><br/>
          점검 중에도 전화 상담은 정상적으로 가능합니다.
        </p>

        <a href="tel:01056371716" style={{
          display: "block",
          background: "#2563eb",
          color: "#ffffff",
          padding: "16px",
          borderRadius: "12px",
          textDecoration: "none",
          fontWeight: "bold",
          marginTop: "24px"
        }}>
          전화 상담 010-5637-1716
        </a>

        <p style={{
          color:"#94a3b8",
          fontSize:"12px",
          marginTop:"32px"
        }}>
          WITHCLEAN · PROFESSIONAL CLEANING
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root"))
  .render(<Maintenance />);
