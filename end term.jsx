function findLargest() {
    // Retrieve and parse all 5 inputs
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const n3 = parseFloat(document.getElementById('num3').value);
    const n4 = parseFloat(document.getElementById('num4').value);
    const n5 = parseFloat(document.getElementById('num5').value);

    const resultDiv = document.getElementById('result');

    // Check if any input is empty or invalid
    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4) || isNaN(n5)) {
        alert('Please enter valid numbers in all 5 fields.');
        return;
    }

    let largest;

    // Chained if-else conditions to find the largest value
    if (n1 >= n2 && n1 >= n3 && n1 >= n4 && n1 >= n5) {
        largest = n1;
    } else if (n2 >= n1 && n2 >= n3 && n2 >= n4 && n2 >= n5) {
        largest = n2;
    } else if (n3 >= n1 && n3 >= n2 && n3 >= n4 && n3 >= n5) {
        largest = n3;
    } else if (n4 >= n1 && n4 >= n2 && n4 >= n3 && n4 >= n5) {
        largest = n4;
    } else {
        largest = n5;
    }

    // Display the result on the webpage
    resultDiv.innerHTML = `<strong>Success!</strong> The largest number is: <strong>${largest}</strong>`;
    resultDiv.style.display = 'block';
}