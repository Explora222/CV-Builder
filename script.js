// Update preview when inputs change
function updateCV() {
  document.getElementById('previewName').textContent = document.getElementById('fullName').value || "Your Name";
  document.getElementById('previewTitle').textContent = document.getElementById('jobTitle').value || "Your Job Title";
  document.getElementById('previewSummary').textContent = document.getElementById('summary').value || "This is a short summary about you...";
  document.getElementById('previewSkills').textContent = document.getElementById('skills').value || "HTML, CSS, JavaScript";
  document.getElementById('previewExperience').textContent = document.getElementById('experience').value || "Your job experiences will appear here.";
}

// Upload & display profile image
function uploadImage(event) {
  const file = event.target.files[0];
  const reader = new FileReader();

  reader.onload = function () {
    document.getElementById('imagePreview').style.backgroundImage = url('${reader.result}');
  };

  if (file) {
    reader.readAsDataURL(file);
  }
}

// Theme toggle logic
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀ Light Mode" : "🌙 Dark Mode";
});

// Download as PDF (basic print version)
function downloadPDF() {
  window.print();
}