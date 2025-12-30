function calculateGrade() {

   
    let subject1 = 91;
    let subject2 = 95;
    let subject3 = 90;
    let subject4 = 95;
    let subject5 = 91;

    
    let total = subject1 + subject2 + subject3 + subject4 + subject5;


    let average = total / 5;

    let grade;

 
    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Displaying results using alert
    alert(
        "Total Marks: " + total +
        "\nAverage Marks: " + average.toFixed(2) +
        "\nGrade: " + grade
    );
}
