document.addEventListener("DOMContentLoaded", async () => {
    const complaintsContainer = document.getElementById("complaints-container");

    try {
        const response = await fetch("http://localhost/WEBPROJECT/admin.php");
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.status === "success") {
            const complaints = data.data;

            // Clear the container
            complaintsContainer.innerHTML = "";

            if (complaints.length === 0) {
                complaintsContainer.innerHTML = "<p>No complaints registered yet.</p>";
            } else {
                // Render each complaint
                complaints.forEach((complaint, index) => {
                    const complaintElement = document.createElement("div");
                    complaintElement.classList.add("complaint");

                    complaintElement.innerHTML = `
                        <h3>${complaint.category}</h3>
                        <p><strong>Name:</strong> ${complaint.name}</p>
                        <p><strong>System ID:</strong> ${complaint.systemId}</p>
                        <p><strong>Date:</strong> ${complaint.date}</p>
                        <p><strong>Description:</strong> ${complaint.description}</p>
                        <p><strong>Timestamp:</strong> ${complaint.timestamp}</p>
                        <button class="delete-btn" data-index="${index}">Delete</button>
                    `;

                    complaintsContainer.appendChild(complaintElement);

                    // Attach delete functionality
                    complaintElement.querySelector(".delete-btn").addEventListener("click", async (event) => {
                        const confirmDelete = confirm("Are you sure you want to delete this complaint?");
                        if (confirmDelete) {
                            try {
                                const deleteResponse = await fetch("http://localhost/WEBPROJECT/deleteComplaint.php", {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify({ systemId: complaint.systemId }),
                                });

                                if (!deleteResponse.ok) {
                                    throw new Error(`HTTP error! Status: ${deleteResponse.status}`);
                                }

                                const deleteResult = await deleteResponse.json();
                                if (deleteResult.status === "success") {
                                    alert("Complaint deleted successfully.");
                                    // Remove complaint from UI
                                    complaintElement.remove();
                                } else {
                                    alert("Failed to delete complaint: " + deleteResult.message);
                                }
                            } catch (error) {
                                console.error("Error deleting complaint:", error);
                                alert("An error occurred while deleting the complaint.");
                            }
                        }
                    });
                });
            }
        } else {
            complaintsContainer.innerHTML = `<p>Error: ${data.message}</p>`;
        }
    } catch (error) {
        console.error("Error fetching complaints:", error);
        complaintsContainer.innerHTML = `<p>An error occurred while loading complaints.</p>`;
    }
});
