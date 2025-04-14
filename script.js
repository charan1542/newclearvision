function handleUpload(type) {
  const result = document.getElementById("result");
  result.textContent = `Processing ${type} image... (Mock prediction)`;
}
function handleSymptomSubmit() {
  const checkboxes = document.querySelectorAll('input[name="symptom"]:checked');
  const selected = Array.from(checkboxes).map(cb => cb.value);
  const result = document.getElementById("symptomResult");
  if (selected.length === 0) {
    result.textContent = "Please select at least one symptom.";
  } else {
    result.textContent = `Based on symptoms: ${selected.join(", ")}, possible diagnosis is being generated... (Mock response)`;
  }
}

// Show the loading spinner
function showSpinner() {
  document.getElementById("spinner").style.display = "block";
}

// Hide the loading spinner
function hideSpinner() {
  document.getElementById("spinner").style.display = "none";
}

// Show a toast message
function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = isError ? "toast error" : "toast";
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}

// Example of showing the toast and spinner
// showToast('Upload successful!');
// showSpinner();
// hideSpinner();
