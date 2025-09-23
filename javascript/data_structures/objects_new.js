function Person(name, age) {
  this.name = name;
  this.age = age;
  this.introduce = function() {
    console.log(`Hi, I am ${this.name} and I am ${this.age} years old.`);
  };
}

const person1 = new Person("Charlie", 30);
const person2 = new Person("Dave", 25);
person1.introduce(); 
person2.introduce();
// Output: Hi, I am Charlie and I am 30 years old.


// Optional Chaining
const user = {
  name: "Diana",
  address: {
    city: "New York",
  },
};

console.log(user.address?.city); 
// Output: New York

console.log(user.contact?.phone); 
// Output: undefined (no error!)


