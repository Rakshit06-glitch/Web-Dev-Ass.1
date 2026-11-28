let name = "Rakshit";
let s1 = 85;
let s2 = 90;
let s3 = 78;

let total = s1 + s2 + s3;
let percent = (total / 300) * 100;

let grade;
if (percent >= 75) {
  grade = "A";
} else if (percent >= 60) {
  grade = "B";
} else if (percent >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

let scholarship = (percent > 80 && s1 > 60 && s2 > 60 && s3 > 60)
  ? "Eligible for scholarship"
  : "Not eligible for scholarship";

let sum = 0;
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    sum += i;
  }
}

console.log(name, total, percent + "%", grade, scholarship, "Sum:", sum);
alert(name + "\nTotal: " + total + "\nPercent: " + percent + "%\nGrade: " + grade + "\n" + scholarship + "\nEven Sum: " + sum);