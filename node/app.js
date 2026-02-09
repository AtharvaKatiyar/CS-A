let sum = (a, b=50) =>{
    return a + b;    
}

console.log(sum(10));
console.log(sum(10, 20));

class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

}
const students = [
    new Student('Alice', 85),
    new Student('Bob', 92),
    new Student('Charlie', 78),
    new Student('David', 90),
    new Student('Eve', 88)
];
const topStudents = students.sort((a, b) => b.marks - a.marks);
console.log(topStudents[0]);

let k = function (a,b){
    return a>b?a:b;
}
console.log(k(10,20));