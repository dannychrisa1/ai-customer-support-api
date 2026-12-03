
class Employee {
    name: string;
    department: string;

    constructor(name: string, department: string){
        this.name = name;
        this.department = department;
    }

    introduce():void{
        console.log(`My name is ${this.name} and I work in ${this.department} department.`)
    }

}

// const employee1 = new Employee('John', 'Computer Engineering');
// const employee2 = new Employee('David', 'Electrical Engineering');

const employees: Employee[] = [
    new Employee('John', 'Engineering'),
    new Employee('David', 'Finance'),
    new Employee('Sarah', 'Marketing')
]

console.log(employees[0].name);

employees.forEach((employee) => {
    employee.introduce();
})

// employee1.introduce();
// employee2.introduce();