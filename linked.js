// Initialize syntax highlighting
hljs.highlightAll();

function toggleAnswer(button) {
  const card = button.closest(".qa-card");
  const content = card.querySelector(".answer-content");

  content.classList.toggle("hidden");
  button.classList.toggle("rotated");

  if (content.classList.contains("hidden")) {
    button.textContent = "\u00A0\u00A0▶";
  } else {
    button.textContent = "\u00A0▼";
  }
}

// Add some interactive animations on load
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".qa-card");

  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.style.animation = "fadeInUp 0.6s ease forwards";
  });
});

// Add CSS for fade in animation
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .qa-card {
        opacity: 0;
    }
`;
document.head.appendChild(style);
