document.addEventListener("DOMContentLoaded", function () {
    const addStudentButton = document.getElementById("addStudentButton");
    const tableBody = document.getElementById("table-content");

    addStudentButton.addEventListener("click", function () {
        // Retrieve input values
        const idNumber = document.getElementById("idNumber").value.trim();
        const firstName = document.getElementById("firstName").value.trim();
        const middleName = document.getElementById("middleName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();

        // Basic validation: ensure required fields are not empty
        if (!idNumber || !firstName || !lastName) {
            alert("Please fill in at least the ID Number, First Name, and Last Name.");
            return;
        }

        // Create a new table row element
        const newRow = document.createElement("tr");

        // Insert input values into table cells
        newRow.innerHTML = `
            <td>${idNumber}</td>
            <td>${firstName}</td>
            <td>${middleName}</td>
            <td>${lastName}</td>
        `;

        // Append the new row to the table body
        tableBody.appendChild(newRow);

        // Reset the form fields
        document.getElementById("studentForm").reset();
    });
});