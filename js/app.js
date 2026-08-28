// Function to handle adding a new subject to the table
function addSubject(event) {
    // Prevent form page reload if bound to a submit event
    if (event) event.preventDefault();

    // 1. Capture input values from HTML elements
    const codeInput = document.getElementById('subjectCode');
    const titleInput = document.getElementById('subjectTitle');
    const unitsInput = document.getElementById('subjectUnits');

    const code = codeInput ? codeInput.value.trim() : '';
    const title = titleInput ? titleInput.value.trim() : '';
    const units = unitsInput ? unitsInput.value.trim() : '';

    // 2. Input validation
    if (!code || !title || !units) {
        alert('Please fill in all subject details!');
        return;
    }

    // 3. Get the subject table body element
    const tableBody = document.getElementById('subjectTableBody') || document.querySelector('#subjectTable tbody');

    if (!tableBody) {
        console.error('Subject table body element not found in HTML.');
        return;
    }

    // 4. Create a new table row element
    const newRow = document.createElement('tr');

    // 5. Insert cell data into the row
    newRow.innerHTML = `
        <td>${code}</td>
        <td>${title}</td>
        <td>${units}</td>
    `;

    // 6. Append the new row to the subject table
    tableBody.appendChild(newRow);

    // 7. Clear the input fields
    if (codeInput) codeInput.value = '';
    if (titleInput) titleInput.value = '';
    if (unitsInput) unitsInput.value = '';
}

// Event listener setup (if form submit is used)
document.addEventListener('DOMContentLoaded', () => {
    const subjectForm = document.getElementById('subjectForm');
    if (subjectForm) {
        subjectForm.addEventListener('submit', addSubject);
    }  
});