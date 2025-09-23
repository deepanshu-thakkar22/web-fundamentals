// file: var-example.js
function testVar() {
  var x = 5;  
  if (true) {
    var x = 10;
  }
  console.log(x); // Output: 10
}
testVar();


function varTest() {
  var a = 1; // function-scoped
  if (true) {
    var a = 2; // same variable!
    console.log("Inside if (var):", a); // 2
  }
  console.log("Outside if (var):", a); // 2
}
varTest();
