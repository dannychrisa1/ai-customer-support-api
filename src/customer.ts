interface Customer{
    name: string;
    email:string;
    age?:number;

    submmitComplaint(): void;
}

interface Ticket{
    title:string;
    description:string;
    priority: 'low' | 'medium' | 'high';
}

class SupportCustomer implements Customer {
    name:string;
    email:string;

    constructor(name:string, email:string){
        this.name = name;
        this.email = email;
    }

    submmitComplaint():void{
        console.log(`${this.name} submitted a complaint`)
    }
}


const ticket1: Ticket = {
    title:"Unable to Log in",
    description:"Can't access my account",
    priority:"high"
}


// const customer1: Customer = {
//     name:'John',
//     email:'john@gmail.com',
//     age:30,
// } 

// console.log(customer1);