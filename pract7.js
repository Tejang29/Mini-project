function totalMarks(marks) {
    let sum = 0;

    for (let key in marks) {
        sum += marks[key];
    }

    return sum;
}

console.log(totalMarks({
  maths: 80,
  physics: 70,
  chemistry: 60
}));
