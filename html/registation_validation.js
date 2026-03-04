// Add this code to your script.js
document
  .getElementById("registration-form")
  .addEventListener("submit", function (e) {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      e.preventDefault();
    }
  });



function updateDistricts() {
  // Get the selected province from the first select
  var selectedProvince = document.getElementById("provinceSelect").value;

  // Get the second select element
  var districtSelect = document.getElementById("districtSelect");

  // Remove existing options
  districtSelect.innerHTML = "";

  // Add options based on the selected province
  switch (selectedProvince) {
    case "Central":
      addOption(districtSelect, "Kandy", "Kandy");
      break;
    case "Eastern":
      addOption(districtSelect, "Trincomalee", "Trincomalee");
      break;
    case "North Central":
      addOption(districtSelect, "Anuradhapura", "Anuradhapura");
      break;
    case "Northern":
      addOption(districtSelect, "Jaffna", "Jaffna");
      break;
    case "North Western":
      addOption(districtSelect, "Kurunegala", "Kurunegala");
      addOption(districtSelect, "Puttalam", "Puttalam");
      break;
    case "Sabaragamuwa":
      addOption(districtSelect, "Kegalle", "Kegalle");
      break;
    case "Southern":
      addOption(districtSelect, "Galle", "Galle");
      break;
    case "Uva":
      addOption(districtSelect, "Badulla", "Badulla");
      break;
    case "Western":
      addOption(districtSelect, "Colombo", "Colombo");
      break;
  }
}

// Function to add options to a select element
function addOption(selectElement, text, value) {
  var option = document.createElement("option");
  option.text = text;
  option.value = value;
  // if (value !== undefined) {
  //     option.value = value;
  // }
  selectElement.add(option);
}
// Call updateDistricts initially to populate the districts based on the default province
updateDistricts();



function validateForm() {
  var password = document.getElementById('password').value;
  var confirmPassword = document.getElementById('confirm_password').value;

  // Check if the passwords match
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return false; // Prevent form submission
  }

  // Add additional validation logic here if needed

  return true; // Allow form submission
}
