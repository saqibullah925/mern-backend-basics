// <-- facrony function -->

// function personMaker = (name, age) => {
//     const person = {
//         name: name,
//         age: age,
//         talk() {
//             console.log(`My name is ${this.name} and I am ${this.age} years old.`);
//         },
//     };
//     return person;
// };

// constructor function
// funtion Person(name, age){
//     this.name = name;
//     this.age = age;
//     console.log(this);
// };
// Person.prototype.talk = function(){
//         console.log(`My name is ${this.name} and I am ${this.age} years old.`);
//     };
// // let saqib = new Person('Saqib', 30);
// let khan = new Person('Khan', 25);

// class fuction
// class Person{
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }
//     talk(){
//         console.log(`My name is ${this.name} and I am ${this.age} years old.`);
//     }
// }
// let saqib = new Person('Saqib', 30);

// inheritance in class
class Person{
    constructor(name, age){
        console.log('Person Constructor Called');
        this.name = name; 
        this.age = age;
    };
    talk(){
        console.log(`My name is ${this.name} and I am ${this.age} years old.`);
    }
};

class Student extends Person{
    constructor(name, age, major){
        console.log('Student Constructor Called');
        super(name, age);
        this.major = major;
    }
}

class Teacher extends Person{
    constructor(name, age, subject){
        console.log('Teacher Constructor Called');
        super(name, age);
        this.subject = subject;
    }
}

let student1 = new Student('Alice', 20, 'Computer Science');
let teacher1 = new Teacher('Mr. Smith', 40, 'Mathematics');

student1.talk();
teacher1.talk();

// saqib.talk();
// khan.talk();

