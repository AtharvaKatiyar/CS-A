const user = {
    name: "Abhishek",
    age: 40,
    welcome: function() {
        console.log(`Welcome, ${this.name}!`);
    }
}
user.welcome();
user.name = "Abhishek Kumar";
user.welcome();

const employee = {
    name: "John Doe",
    position: "Software Engineer",
    place: 'KIET',
    details: function() {
        console.log(`Name: ${this.name}, Position: ${this.position}, Company: ${this.place}`);
    }
}
console.log(employee.name);
employee.details();

let a = 5;
function outer(){
    let b = 10;
    function inner(){
        let c = 15;
        console.log(a, b, c);
    }
    inner()
}
outer();


let abc = {
    name: "Abhishek",
    outer: function() {
        console.log(this.name);
        let inner = () => {
            console.log(this.name);
        }
        inner();
    }
}
abc.outer();


let myObj = {
    name: "Abhishek",
    age: 40,
    key: "value",
};

let duplicate = {name: myObj.name, age: myObj.age, key: myObj.key};
console.log(duplicate);

myObj.name = "Abhishek Kumar";
let {name, age, key} = myObj;
console.log(name, age, key);

let empObject = {
    name: "John Doe",
    position: "Software Engineer",
    place: 'KIET',
};

function show({name, age})  {
    console.log(`Name: ${name}, Age: ${age}`);

}
show(myObj)
