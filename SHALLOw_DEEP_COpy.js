//COPYING OBJECT 
const harsh = {
    lName: 'Sharma',
    fam: ['Sak', 'mum', 'papa', 'yashi'],
};

// //NORMAL WAY
// const ya = harsh;
// ya.lName = 'Dt';
// console.log(harsh, yasi); // HEre both object will get Dt as Lname cuz Object are passed by Refernce ie No new memoey is created in heap so ya object lNAme property will replace lNam eof harsh as dixit as well

// //Solution to this Problem

// //Shallow Copy -> Copy Only first layer
// const ya = {...harsh };
// ya.lName = 'Dt'; // it will have dt only in ya object
// console.log(harsh, yas)
// ya.fam.push('harsh'); // here shallow copy failed cuz harsh will be pushed in both objects fam array , cyz shallow only works in 1 layer

//DEEP COPY  -> Clone FUll object 
const ya = structuredClone(harsh);
ya.lName = 'Dt';
ya.fam.push('harsh');
console.log(harsh, ya) // HEre Deep copy will work ie harsh will be pushed only n fam property of ya array