// // console.log("welcome to javascript");
// // var x = 10 ;
// // console.log(x + 'is of type'   + typeof (x));
// // var y = '20';
// // console.log(y + "is of type"   + typeof(y));
// // // type casting

// // var z = parseInt(y);
// // console.log( z + "is of type " + typeof(z));

// // //adding numbers
// // var total = x+z ;
// // console.log(total);

// //array

 var aFruits = ["apple","banana" , "orange"];
 console.log(aFruits);

// //PRINT FIRST ELEMENT
 console.log("first item is" + aFruits[0]);

// //print last elemnet

 console.log("last element is " + aFruits[aFruits.length-1]);

// //array length 

console.log("length of the array is " + aFruits.length);

// //insert an element

 aFruits.push("watermelon");
 console.log(aFruits);

// //removes the last element inserted in the array

 aFruits.pop() ;
console.log(aFruits); //removes watermelon
 
// //adding an item in middle of an array

 aFruits.splice(3,0,"guava");
 console.log(aFruits);

// //deleting an element

 aFruits.splice(0,1);
 console.log(aFruits);
 
//loop at an array
 for (let i =0 ; i<=aFruits.length ; i++){
    const element =aFruits[i];
    console.log(element);
 }