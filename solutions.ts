// PB-Solve : 1 
const filterEvenNumbers = (items:number[]):number[] => {
    const result = items.filter((number: number) => number % 2 === 0)
    return result
}


// PB-Solve: 2
const reverseString = (str:string):string=>{
    const result:string = str.split("").reverse().join("");
    return result
}


// PB - Solve : 3
type StringOrNumber = string | number;

const checkType = (item:StringOrNumber):string=>{
    return typeof item === 'string' ? "String" : "Number";
}


// PB - Solve : 4 
const getProperty=<T, K extends keyof T> (obj:T, key:K):T[K]=>{
    const result = obj[key] 
    return result
}


// PB - Solve : 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface ReadBook extends Book {
    isRead : boolean
}

const toggleReadStatus =(book:Book):ReadBook=>{
    return {
        ...book,
        isRead:true
    };
}


//PB - Solve : 6 
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name:string,age:number,grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails():string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}



// PB - Solve : 7
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    const result = arr1.filter((number: number) => arr2.includes(number));
    return result;
};