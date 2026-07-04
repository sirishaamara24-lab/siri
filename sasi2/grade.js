functin getGrade(marks){
    if (marks>=90)
        return "A";
}else if (marks>=75){
        return "B";
}else if(marks>=50){
        return "C";
}else{
    return "Fail";
}
}
let studentMarks=82;
let grade = getGrade(studentMarks);
console.log("marks "+studentMarks);
console.log("grade "+grade);