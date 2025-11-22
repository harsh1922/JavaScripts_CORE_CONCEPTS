'use strict';

// THIS  Keyword IN PRACTISE
console.log(this); /// This will to Window Object in Strict Mode normally

function calAge(birthyear) {
    console.log(2025 - birthyear);
    console.log(this); // Inside regular function this willl refer to undefined
}
calAge(2003);

const calAgeArrow = (birthyear) => {
    console.log(2025 - birthyear);
    console.log(this); // Inside arrow function this will refer to the global object ie window 
}
calAgeArrow(2003);


//Ths Keyword in Object Method /// BAAAP CONCEPTS ******************
const harsh = {
    fName: "harsh",
    year: 2003,
    calAge: function() {
        console.log(this);
        console.log(2025 - this.year);

        //CREATING A Regular function insde a MEthod 
        //IT will Give undefined cuz we know inside a regular funct this refer to undefined, SO to deal with this Probloem we have two Soluton as Follows =>
        const isLegal = () => {
            console.log(this); // Here this will refer to Undefined cuz it a regular function inside an method
            console.log(2025 - this.year >= 15);
        }
        isLegal();

        // Sol 1 =>> USe a SElf Variable TO Store this{}
        const self = this;
        const isLegal1 = function() {
            console.log(self);
            console.log(2025 - self.year >= 15);
        }
        isLegal1();

        //SOL 2 =>> Use a Arrow Function 
        const isLegal2 = () => {
            console.log(this);
            console.log(2025 - this.year >= 15);
        }
        isLegal2();
    },

    greet: () => {
        console.log(this);
        console.log(this.fName);
    },
};
harsh.calAge();
harsh.greet();



/// METHOD BORROWING
const harsh1 = {
    fName: "harsh",
    year: 2003,
    calAge: function() {
        console.log(2025 - this.year);
    }
};
const yadrishi = {
    fName: "yadrishi",
    year: 2004,
};

yadrishi.calAge = harsh1.calAge; // Borrowing the Method calAge from harsh1 Object
yadrishi.calAge(); // Now yadrishi can use the calAge method from harsh1, and it will correctly refer to yadrishi's year