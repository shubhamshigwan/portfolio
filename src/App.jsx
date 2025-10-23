import React, { useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // const width = Math.floor(window.innerWidth / 8);
    // const height = Math.floor(window.innerHeight / 14);

    // Star field - static twinkling stars
    function createStars(count) {
      const starChars = ["·", "·", "·", "∗", "+"];
      for (let i = 0; i < count; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.textContent =
          starChars[Math.floor(Math.random() * starChars.length)];
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";
        star.style.fontSize = Math.random() * 4 + 6 + "px";
        canvas.appendChild(star);
      }
    }

    // Meteors with trails
    function createMeteor() {
      const meteor = document.createElement("div");
      meteor.className = "meteor";
      const meteorTrails = [
        "────═══━━━>>",
        "═══━━━━>>",
        "----===>>",
        "~~~~≈≈≈>>",
        "∼∼∼∼━━>>",
      ];
      meteor.textContent =
        meteorTrails[Math.floor(Math.random() * meteorTrails.length)];
      meteor.style.left = Math.random() * 80 + 20 + "%";
      meteor.style.top = Math.random() * 40 + "%";
      meteor.style.animationDuration = Math.random() * 3 + 2 + "s";
      meteor.style.animationDelay = Math.random() * 5 + "s";
      canvas.appendChild(meteor);

      setTimeout(() => meteor.remove(), 8000);
    }

    // Physics equations floating
    function createEquations() {
      const equations = [
        "E = mc²",
        "ds² = -c²dt² + dx² + dy² + dz²",
        "Rμν - ½gμνR = 8πG/c⁴ Tμν",
        "ψ(x,t) = Ae^(i(kx-ωt))",
        "∇·E = ρ/ε₀",
        "S = k ln Ω",
        "F = GMm/r²",
        "∂μF^μν = μ₀J^ν",
        "Λ + 8πGρ/3 = H²",
        "τ = √(1-v²/c²) t₀",
        "L = T - V",
        "∮E·dl = -dΦ/dt",
      ];

      equations.forEach((eq, index) => {
        const element = document.createElement("div");
        element.className = "equation";
        element.textContent = eq;
        element.style.left = Math.random() * 90 + "%";
        element.style.top = 100 + Math.random() * 20 + "%";
        element.style.animationDelay = index * 2 + "s";
        element.style.fontSize = Math.random() * 4 + 10 + "px";
        canvas.appendChild(element);
      });
    }

    // Black hole ASCII art - REMOVED
    function createBlackHole() {
      // Black hole removed for cleaner background
    }

    // Constellations
    function createConstellation(x, y, pattern) {
      const constellation = document.createElement("div");
      constellation.className = "constellation";
      constellation.innerHTML = pattern;
      constellation.style.left = x + "%";
      constellation.style.top = y + "%";
      canvas.appendChild(constellation);
    }

    function drawConstellations() {
      const patterns = [
        `  ∗     ∗
                 
  ∗           ∗
    
        ∗`,
        `∗       ∗
   ∗   
     ∗     ∗`,
        `    ∗
  ∗   ∗
∗       ∗`,
      ];

      createConstellation(70, 15, patterns[0]);
      createConstellation(25, 60, patterns[1]);
      createConstellation(85, 70, patterns[2]);
    }

    // Particle trajectories
    function createParticles() {
      const particleSymbols = ["·", "∘", "○", "◦", "⊙", "⊚"];
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.textContent =
          particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";
        particle.style.animationDuration = Math.random() * 5 + 5 + "s";
        particle.style.animationDelay = Math.random() * 8 + "s";
        canvas.appendChild(particle);
      }
    }

    // Binary streams
    function createBinaryStream() {
      const stream = document.createElement("div");
      stream.className = "equation";
      let binary = "";
      for (let i = 0; i < 20; i++) {
        binary += Math.random() > 0.5 ? "1" : "0";
      }
      stream.textContent = binary;
      stream.style.left = Math.random() * 90 + "%";
      stream.style.top = "110%";
      stream.style.animationDuration = Math.random() * 15 + 15 + "s";
      stream.style.fontSize = "10px";
      stream.style.opacity = "0.1";
      canvas.appendChild(stream);

      setTimeout(() => stream.remove(), 35000);
    }

    // Spacetime grid - REMOVED
    function createSpacetimeGrid() {
      // Grid removed for cleaner background
    }

    // Initialize
    createStars(150);
    createEquations();
    createBlackHole();
    drawConstellations();
    createParticles();
    createSpacetimeGrid();

    // Continuous meteor generation
    const meteorInterval = setInterval(createMeteor, 3000);

    // Continuous binary streams
    const binaryInterval = setInterval(createBinaryStream, 5000);

    // Additional floating elements
    const symbolInterval = setInterval(() => {
      const symbols = [
        "∫",
        "∂",
        "∇",
        "∑",
        "∏",
        "√",
        "∞",
        "≈",
        "≠",
        "±",
        "∓",
        "⊕",
        "⊗",
        "φ",
        "ψ",
        "ω",
        "λ",
        "μ",
        "ν",
        "π",
        "σ",
        "τ",
        "Ω",
      ];
      const element = document.createElement("div");
      element.className = "equation";
      element.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      element.style.left = Math.random() * 95 + "%";
      element.style.top = "110%";
      element.style.animationDuration = Math.random() * 20 + 15 + "s";
      element.style.fontSize = Math.random() * 10 + 12 + "px";
      element.style.opacity = "0.12";
      canvas.appendChild(element);

      setTimeout(() => element.remove(), 40000);
    }, 4000);

    // Cleanup on unmount
    return () => {
      clearInterval(meteorInterval);
      clearInterval(binaryInterval);
      clearInterval(symbolInterval);
    };
  }, []);

  return (
    <div style={{ margin: 0, padding: 0, boxSizing: "border-box" }}>
      <div
        id="space-canvas"
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          background: "#000000",
          overflow: "hidden",
        }}
      ></div>

      <div className="content-overlay">
        <h1>Shubham Shigwan</h1>
        <p className="subtitle">Developer</p>
      </div>
    </div>
  );
}
