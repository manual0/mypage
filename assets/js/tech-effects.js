// Tech-savvy interactive effects for Hugo Blowfish theme
// Safe version - only non-intrusive effects

document.addEventListener("DOMContentLoaded", function () {
  // Safety check - ensure we don't interfere with content rendering
  if (!document.body) {
    console.warn("Tech effects: document.body not available");
    return;
  }

  // Only add effects after content is fully loaded
  setTimeout(() => {
    initSafeEffects();
  }, 100);
});

function initSafeEffects() {
  try {
    // Mouse tracking cursor effect - only on desktop
    if (window.innerWidth > 768) {
      try {
        const cursor = document.createElement("div");
        cursor.className = "tech-cursor";
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(59, 130, 246, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(cursor);

        let mouseX = 0,
          mouseY = 0;
        let cursorX = 0,
          cursorY = 0;

        document.addEventListener("mousemove", (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
        });

        function updateCursor() {
          cursorX += (mouseX - cursorX) * 0.1;
          cursorY += (mouseY - cursorY) * 0.1;
          cursor.style.left = cursorX - 10 + "px";
          cursor.style.top = cursorY - 10 + "px";
          requestAnimationFrame(updateCursor);
        }
        updateCursor();
      } catch (e) {
        console.warn("Tech effects cursor failed:", e);
      }
    }

    // Interactive hover effects - only if cursor exists
    if (window.innerWidth > 768) {
      const interactiveElements = document.querySelectorAll(
        ".card, .btn, a, button"
      );

      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          const cursor = document.querySelector(".tech-cursor");
          if (cursor) {
            cursor.style.transform = "scale(1.5)";
            cursor.style.borderColor = "rgba(99, 179, 237, 1)";
            cursor.style.boxShadow = "0 0 20px rgba(59, 130, 246, 0.6)";
          }
        });

        el.addEventListener("mouseleave", () => {
          const cursor = document.querySelector(".tech-cursor");
          if (cursor) {
            cursor.style.transform = "scale(1)";
            cursor.style.borderColor = "rgba(59, 130, 246, 0.8)";
            cursor.style.boxShadow = "none";
          }
        });
      });
    }

    // Optimized particle system - reduced count and improved performance
    function createParticleSystem() {
      // Check device performance - reduce particles on slower devices
      const isLowEndDevice =
        navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
      const particleCount = isLowEndDevice ? 8 : 12;

      const particlesContainer = document.createElement("div");
      particlesContainer.className = "particles";
      particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            will-change: transform;
        `;

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 1}px;
                height: ${Math.random() * 3 + 1}px;
                background: rgba(59, 130, 246, ${Math.random() * 0.4 + 0.1});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                animation: float ${Math.random() * 20 + 25}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
                will-change: transform;
            `;
        particlesContainer.appendChild(particle);
      }

      document.body.appendChild(particlesContainer);
    }

    // Matrix rain effect
    function createMatrixRain() {
      const canvas = document.createElement("canvas");
      canvas.id = "matrix-canvas";
      canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -2;
            opacity: 0.03;
        `;

      document.body.appendChild(canvas);

      const ctx = canvas.getContext("2d");
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const matrix =
        "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const matrixArray = matrix.split("");

      const fontSize = 14;
      const columns = canvas.width / fontSize;
      const drops = [];

      for (let x = 0; x < columns; x++) {
        drops[x] = 1;
      }

      function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#0ea5e9";
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
          const text =
            matrixArray[Math.floor(Math.random() * matrixArray.length)];
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);

          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }

      setInterval(draw, 35);
    }

    // Scroll-triggered animations
    function handleScrollAnimations() {
      const elements = document.querySelectorAll(
        ".card, .article-item, .post-card"
      );

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.style.transform = "translateY(0)";
              entry.target.style.opacity = "1";
            }
          });
        },
        { threshold: 0.1 }
      );

      elements.forEach((el) => {
        el.style.transform = "translateY(30px)";
        el.style.opacity = "0";
        el.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
        observer.observe(el);
      });
    }

    // Code block enhancements
    function enhanceCodeBlocks() {
      const codeBlocks = document.querySelectorAll("pre code");

      codeBlocks.forEach((block) => {
        // Add copy button
        const copyBtn = document.createElement("button");
        copyBtn.textContent = "📋";
        copyBtn.className = "code-copy-btn";
        copyBtn.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                background: rgba(0, 0, 0, 0.7);
                color: white;
                border: none;
                border-radius: 4px;
                padding: 5px 10px;
                cursor: pointer;
                font-size: 12px;
                opacity: 0;
                transition: opacity 0.3s;
            `;

        const pre = block.parentElement;
        pre.style.position = "relative";
        pre.appendChild(copyBtn);

        pre.addEventListener("mouseenter", () => {
          copyBtn.style.opacity = "1";
        });

        pre.addEventListener("mouseleave", () => {
          copyBtn.style.opacity = "0";
        });

        copyBtn.addEventListener("click", () => {
          navigator.clipboard.writeText(block.textContent).then(() => {
            copyBtn.textContent = "✅";
            setTimeout(() => {
              copyBtn.textContent = "📋";
            }, 2000);
          });
        });
      });
    }

    // Initialize effects based on user preferences and performance
    const techMode = localStorage.getItem("techMode") !== "false";

    // Performance check - disable heavy effects on low-end devices
    const isLowEndDevice =
      navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (techMode && !prefersReducedMotion) {
      // Always enable lightweight effects
      handleScrollAnimations();
      enhanceCodeBlocks();

      // Only enable particles on capable devices
      if (!isLowEndDevice) {
        createParticleSystem();
      }

      // Matrix rain only on larger screens and capable devices
      if (window.innerWidth > 768 && !isLowEndDevice) {
        createMatrixRain();
      }
    }

    // Performance optimization - reduce effects on mobile
    if (window.innerWidth < 768) {
      document.querySelectorAll(".glow-text, .neon-border").forEach((el) => {
        el.style.animation = "none";
      });
    }

    // Theme toggle enhancement
    const themeToggle = document.querySelector(
      ".theme-toggle, [data-toggle-theme]"
    );
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        setTimeout(() => {
          // Reinitialize effects after theme change
          document
            .querySelectorAll(".tech-cursor, .particles, #matrix-canvas")
            .forEach((el) => {
              el.remove();
            });
          // Recreate effects with new theme
          setTimeout(() => {
            if (techMode) {
              createParticleSystem();
              if (window.innerWidth > 768) {
                createMatrixRain();
              }
            }
          }, 300);
        }, 100);
      });
    }
  } catch (e) {
    console.warn("Tech effects initialization failed:", e);
  }
}
