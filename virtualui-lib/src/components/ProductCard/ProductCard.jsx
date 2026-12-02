import React, { useState } from "react";

export const ProductCard = ({
  title = "Wireless Headphones",
  description = "Premium noise cancelling with 30hr battery life",
  price = 199.99,
  currency = "$",
  image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  rating = 4.5,
  accent = "#6366f1",
  bg = "#0f172a",
  onAddToCart = () => {},
  onViewDetails = () => {}
}) => {
  const [hovered, setHovered] = useState(false);
  const alpha = (hex, op) => {
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
    return "rgba(" + r + "," + g + "," + b + "," + op + ")";
  };
  
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: bg,
        borderRadius: "16px",
        overflow: "hidden",
        width: "280px",
        border: "1px solid " + (hovered ? alpha(accent, 0.3) : "rgba(255,255,255,0.07)"),
        fontFamily: "system-ui,sans-serif",
        transition: "transform 0.25s, box-shadow 0.25s",
        transform: hovered ? "translateY(-4px)" : "translateY(0px)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.3)"
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "200px", overflow: "hidden" }}>
        <img 
          src={image} 
          alt={title} 
          style={{ 
            width: "100%", 
            height: "100%", 
            objectFit: "cover", 
            transform: hovered ? "scale(1.05)" : "scale(1)", 
            transition: "transform 0.4s ease" 
          }} 
        />
        <div style={{ 
          position: "absolute", 
          bottom: "12px", 
          left: "12px", 
          padding: "4px 8px", 
          borderRadius: "4px", 
          background: "rgba(0,0,0,0.7)", 
          color: "#fff", 
          fontSize: "12px", 
          fontWeight: "700", 
          display: "flex", 
          alignItems: "center", 
          gap: "4px"
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#ffd700" stroke="none"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
          {rating}
        </div>
      </div>
      <div style={{ padding: "18px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#fff", margin: "0 0 8px" }}>{title}</h3>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5, margin: "0 0 12px" }}>{description}</p>
        
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
          <div style={{ fontSize: "20px", fontWeight: "800", color: accent }}>{currency}{price.toFixed(2)}</div>
          <div style={{ 
            padding: "4px 10px", 
            borderRadius: "6px", 
            background: alpha(accent, 0.1), 
            color: accent, 
            fontSize: "11px", 
            fontWeight: "700", 
            border: "1px solid " + alpha(accent, 0.3)
          }}>
            In Stock
          </div>
        </div>
        
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={onAddToCart}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              background: accent,
              color: "#fff",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              fontFamily: "inherit"
            }}
          >
            Add to Cart
          </button>
          <button
            onClick={onViewDetails}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid " + alpha(accent, 0.3),
              background: "transparent",
              color: accent,
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              fontFamily: "inherit"
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};