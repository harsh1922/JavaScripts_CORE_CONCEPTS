/*
let country= 'India';
let continent='Dnow';
let population='Bhot';
console.log(country);
console.log(continent);
console.log(population);
*/







     //typeof and Dynamic variable changing according to value concepts ;
/*
let myName="harsh";
console.log(myName);
console.log(typeof myName);
myName=12;  //here value is 12 ie number so variable myNames is alos convereted to Number and it can be checked using Typeof
console.log(myName);
console.log(typeof myName);
let integer;
console.log(integer);
console.log(typeof integer);
*/








   //BMI calculation code
/*
let massMark=80;
let massJohn=100;
let heightMark=1.84;
let heightJohn=1.74;
let BMIMark= massMark/(heightMark*heightMark);
let BMIJohn= massJohn/(heightJohn*heightJohn);
console.log(BMIMark);
console.log(BMIJohn);
*/
   








     //STRING AND TEMPLATE LITERALS CONCEPT 
     /*
     const firstName ='Harsh';
     const job='Student';
     const birthYear='2003';

     const harsh= "I'm " + firstName + ', a ' + job +' born in ' + birthYear;
     console.log(harsh);

     //Now Temlate literals made it easy to print string without that "",''shit

     const Dev= `I'm ${firstName},a ${2024 - birthYear} years old ${job}!`;
     console.log(Dev);
     console.log('I\n\am\n\Harsh');
     console.log(`      I 
     am 
     harsh`);
*/







                   // Use of '===' operator(It does not use Type Coericon)

                   /*
    const s= Number(prompt("Pass me our age"));
    console.log(s);
    console.log(typeof s);
    if(s===20) console.log('We will make it happen whatever consequences it have');
    else if(s===21) console.log('Out time is coming soon');
    else{
     console.log("Fuck cllg placement i'll get job on my own");
    }
    */

    // Use of '==' operator(It use Type Coericon)    and use of PROMPT()
    /*
    const s= Number(prompt("Pass me your age"));
    console.log(s);
    console.log(typeof s);
    if(s===20) console.log('We will make it happen whatever consequences it have');
    else if(s==21) console.log('Out time is coming soon');
*/





/*            Fuction in JAVA SCRIPT ,Diff B/W normaland arrow function[declarative and expressive];

1] ARROW FUNTION =>






































*/



/*
                           //  OBJECTS BASICS IN JAVASCRIPT

                           const harsh={
                            firstName: 'Harsh',
                            lastName: 'Sharma',
                            age: 2024-2003,
                            friends:['No', 'one']
                           };

                           //DIFF B/W DOT/. AND BRACKET/[] OPERATOR IN JS 
                           //VVIMP CONCEPT
                           //console.log(harsh.age);
                           const insert=prompt("Provide your any credentials");
                           //console.log(harsh.insert);
                           console.log(harsh[insert]); //DOnt't use '' when proprerty is dynamic checking

                           harsh.Location="INDIA";
                           harsh[ 'Email' ]="sharmaharsh50698@gmail.com";
                           console.log(harsh.Location);
                           console.log(harsh['Email']);  ///Here property is been adding within objexr so we'll use harsh['email']

                           console.log(harsh);

                           */




                           ///OBECTS METOHODS ?FUNCTION INSIDE OBJECT
/*

                           const harsh={
                              firstName: 'Harsh',
                              lastName: 'Sharma',
                              age: 2024-2003,
                              friends:['No', 'one'],
                          calcAge : function(age){
                                   return age - 18;
                              }
                             };

                             console.log(harsh.calcAge(harsh.age));
                             console.log(harsh);
                             console.log(harsh['calcAge'](harsh.age));   ///Since we know calcAge is property within object so we'll use harsh['calcAge'];

*/




                             //LOOPS IN JAVASCRIPTSm-->

                             //Basic array 
                             const myArr =[
                              'harsh',
                              'Sharma',
                              28,
                              true
                             ]
                                  for(let i=0 ;i<myArr.length;i++){
                                   console.log(myArr[i], typeof myArr[i]);
                                  }
                                            

                                  //Coding Challenge 8 SOL->>
                            
 const calcAvg = function(arr) {
     let sum=0;
     for(let i=0;i<arr.length;i++){
         sum+=arr[i];
     }
     const avg =sum / (arr.length);
     return avg;
  }
  const arr=[10,20,30,40];
  const ans= calcAvg(arr);
  console.log(ans);
 

                             






    