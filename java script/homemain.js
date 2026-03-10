// Simple button interactions

document.querySelectorAll(".primary").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Action triggered!");
  });
});

document.querySelector(".outline").addEventListener("click", () => {
  alert("Demo coming soon!");
});