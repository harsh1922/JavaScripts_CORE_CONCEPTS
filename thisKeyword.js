'strict'

    //                       1] Playing with Noram and Arrow Functins
/*
console.log(this);

const calAge = function (birthYear) {
    console.log(2040 - birthYear);
    console.log(this);
};
calAge(2003);


const calAgeArrow =(birthYear) => {
console.log(2040 - birthYear);
    console.log(this);
};
calAgeArrow(2003);
 
*/






  ///                2] Playig with Objets 

const harsh ={
    firstName: "Geeky",
    lastName: "Harsh",
    year: 2003,
    calAge : function () {
console.log(this);   ///   this is used inside method so it will call its parent object ie harsh object in this not not windos object so this will console harsh object
console.log(2040-this.year)
    },
};
harsh.calAge();
  
  

             /// Concept of Copying method of onr Object to Another object ******** VVVVVVVVIMP

const yadrishi = {
    firstName: "Yadrishi",
    lastName: "Sharma",
    year: 2002,
    calAge : harsh.calAge   /// Here we are copying harsh calAge()/function but we are not calling it so we don't use ()int hte end of harsh.calAge. 
}
yadrishi.calAge();


