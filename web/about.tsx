"use client";

import React from "react";

const About: React.FC = () => {
  return (
    <div style={{ 
      padding: "20px", 
      border: "1px solid #ccc",
      borderRadius: "8px",
      margin: "20px 0",
      backgroundColor: "#f9f9f9"    
    }}>
      <h2 style={{ color: "#333", marginBottom: "15px" }}>关于我们</h2>
      <p style={{ lineHeight: "1.6", color: "#666" }}>
        这是关于页面的内容，已经加载完成！
      </p>
      <p style={{ lineHeight: "1.6", color: "#666", marginTop: "15px" }}>
        这是一个关于页面，展示了Suspense的fallback效果。
      </p>
    </div>
  );
};


export default About;