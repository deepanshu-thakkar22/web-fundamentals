let user = {
    name: "Deepanshu",
    age: 25,   
};
user.sayHi = function (){
    console.log("Hello " + this.name);
}

user.sayHi();

const user2 = {
  name: "Bob",
  greet: () => console.log(`Hello, my name is ${this.name}`),
};

user2.greet(); 
// Output: Hello, my name is undefined (because arrow function doesn't bind this)
