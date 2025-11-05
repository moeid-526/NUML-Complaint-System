document.getElementById("complaintForm").addEventListener("submit", async (event) => {
  event.preventDefault(); // Prevent default form submission
  console.log("Form submitted");

  const complaint = {
    name: document.getElementById("name").value,
    systemId: document.getElementById("systemId").value,
    date: document.getElementById("date").value,
    category: document.getElementById("category").value,
    complaintDescription: document.getElementById("complaintDescription").value,
    timestamp: new Date().toISOString() // Add the current timestamp in ISO format
  };

  try {
    // Send the POST request to the correct PHP endpoint
    const response = await fetch("http://localhost/WEBPROJECT/server.php", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json"
      },
      body: JSON.stringify(complaint),
    });

    // Check if the response status is not OK (not in the 200 range)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Read the response as text
    const data = await response.text();

    let jsonResponse = {};
    try {
      // Try parsing the response as JSON
      jsonResponse = JSON.parse(data);
    } catch (error) {
      console.error('Failed to parse JSON:', error);
      console.log('Raw response:', data); // Log raw response for debugging
    }

    // If the response contains a JSON object, show the message
    if (jsonResponse.status === 'success') {
      alert("Complaint submitted successfully!");
      document.getElementById("complaintForm").reset(); // Reset form fields
    } else {
      alert("Failed to submit complaint: " + (jsonResponse.message || "Unknown error."));
    }
  } catch (error) {
    console.error("Error submitting complaint:", error);
    alert("An error occurred while submitting the complaint.");
  }
});

document.getElementById('logout-btn').addEventListener("click", (event) =>{
  event.preventDefault();
  alert("Logout successfull");
  window.location.href = "cmslogin.html";

});
