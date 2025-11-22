
//Challenge 1 and 2 sol
/*
const massMark = 78;
const heightMark = 1.69;
const massJohn = 92;
const heightJohn = 1.95;

const BMIMark = massMark / (heightMark * heightMark);
const BMIJohn = massJohn / (heightJohn * heightJohn);
console.log(BMIMark, BMIJohn);
if(BMIMark > BMIJohn){
    console.log(`"Mark's BMI (${BMIMark}) is higher than John's (${BMIJohn})!"`);
}
else {
    console.log(`"John's BMI (${BMIJohn}) is higher than Mark's (${BMIMark})!"`);
}


*/ 







/*
Good Arrow Functio Question// Coding Challenge 3/4

const calAverage = (s1,s2,s3)=> {
    const avgScore = (s1+s2+s3)/3;
    return avgScore;
}

const scoreDolphin= calAverage(44,23,71);
const scoreKoalas=calAverage(65,54,49);

function checkWinner(scoreDolphin,scoreKoalas){
    if(scoreDolphin < scoreKoalas) console.log(`Koalas win ${scoreKoalas} vs ${scoreDolphin}`);
    else if(scoreDolphin > scoreKoalas) console.log(`Dolphin win ${scoreDolphin} vs ${scoreKoalas}`);
    else console.log(`No team wins`);
}
checkWinner(scoreDolphin, scoreKoalas);
*/




//Coding Challenge [5] on Object MEthods

const mark= {
    fullName : 'Mark Miller',
    mass :  78,
    height : 1.69,

    calcBMI : function (mass,height){
        const ans = mass / (height * height);
        return ans;
   }
};
//console.log(mark);
const a=(mark.calcBMI(mark.mass,mark.height));  //Storing mark result in a .

const john= {
    fullName : 'John Smith',
    mass :  92,
    height : 1.95,

    calcBMI : function (mass,height){
        const ans = mass / (height * height);
        return ans;
   }
};

const b=(john.calcBMI(john.mass,john.height)); // Storing John results in B.
console.log(a);  //mark
console.log(b);  // john

if(a>b){
    console.log(`"${mark.fullName}'s BMI (${a}) is higher than ${john.fullName}'s (${b})!"`);
}
else {
    console.log(`"${john.fullName}'s BMI (${b}) is higher than ${mark.fullName}'s (${a})!"`);
}





     //Coding challnege 8 create calacAvg fuction which taks arr as argument and return its avg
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







