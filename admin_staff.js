// Staff Manager requires the companion Node.js server (server.js).
const staffForm = document.getElementById("staffForm");
const staffStatus = document.getElementById("staffList");

if (staffForm && staffStatus) {
  staffForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = staffForm.querySelector('button[type="submit"]');
    const formData = new FormData(staffForm);

    if (submitButton) submitButton.disabled = true;
    staffStatus.className = "alert alert-info";
    staffStatus.textContent = "Submitting staff details…";

    try {
      const response = await fetch("/add-staff", {
        method: "POST",
        body: formData,
      });
      const message = await response.text();

      if (!response.ok) {
        throw new Error(message || `Server returned HTTP ${response.status}`);
      }

      staffStatus.className = "alert alert-success";
      staffStatus.textContent = message || "Staff details added successfully.";
      staffForm.reset();
    } catch (error) {
      staffStatus.className = "alert alert-warning";
      staffStatus.textContent =
        "Unable to contact the staff-management server. This page needs the Node.js backend (server.js) and will not submit changes when hosted on GitHub Pages. Run the backend locally and open this page through http://localhost:3000/admin_staff.html.";
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}
