// Select DOM elements
const nameInput = document.getElementById("name");
const mathInput = document.getElementById("math");
const engInput = document.getElementById("english");
const sciInput = document.getElementById("science");
const statusDiv = document.getElementById("status");

const submitBtn = document.getElementById("submitBtn");
const viewBtn = document.getElementById("viewBtn");
const avgBtn = document.getElementById("avgBtn");

// Store student info
let student = {};

// Validate score
function validScore(value) {
  return !isNaN(value) && value >= 1 && value <= 100;
}

// Grade calculator
function calculateGrade(avg) {
  if (avg >= 70) return "A";
  if (avg >= 60) return "B";
  if (avg >= 50) return "C";
  if (avg >= 40) return "D";
  return "F";
}

// Display status
function setStatus(message, color = "text-blue-600") {
  statusDiv.className = `mt-6 text-center font-medium ${color}`;
  statusDiv.textContent = message;
}

// Submit info
submitBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const math = parseInt(mathInput.value);
  const eng = parseInt(engInput.value);
  const sci = parseInt(sciInput.value);

  if (!name || !validScore(math) || !validScore(eng) || !validScore(sci)) {
    setStatus(
      "Please enter valid information (scores must be between 1–100).",
      "text-red-600"
    );
    return;
  }

  student = { name, math, eng, sci };
  setStatus(
    `Student info submitted successfully for ${name}!`,
    "text-green-600"
  );
});

// View full info
viewBtn.addEventListener("click", () => {
  if (!student.name) {
    setStatus(
      "No student info found. Please submit info first.",
      "text-red-600"
    );
    return;
  }

  setStatus(
    `Student: ${student.name} | Math: ${student.math} | English: ${student.eng} | Science: ${student.sci}`,
    "text-gray-700"
  );
});

// View average and grade
avgBtn.addEventListener("click", () => {
  if (!student.name) {
    setStatus("No record available. Submit info first.", "text-red-600");
    return;
  }

  const avg = ((student.math + student.eng + student.sci) / 3).toFixed(2);
  const grade = calculateGrade(avg);
  setStatus(`Average Score: ${avg} | Grade: ${grade}`, "text-purple-700");
});
