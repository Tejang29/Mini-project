function totalMarks(marks) {
    let total =0;
    for(let key in  marks){
        total +=marks[key];  
    }
    return total;
 }
