class Student {
    name:string;
    age:number;

    constructor(name:string, age:number){
        this.name = name;
        this.age = age
    }

    introduce():void {
        console.log(`My name is ${this.name} and I am ${this.age} years old`);
    }
}

const student1 = new Student('Daniel', 25);
const student2 = new Student('Micheal', 28);

student1.introduce();
student2.introduce();

console.log(student1);
console.log(student2);