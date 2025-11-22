/// this keyword on Arrow() and Regular()  and their mix

" use strict"
//console.log(this);
////            1]Using This in Regular function and hence this will console Undefined

/*
const math = function(a,b){
const c =a+b;
console.log(c);
console.log(this);
}
math(4,5);


///            2]Using This in Arrow function  and hence this will console window object ie {}
const cal = (e,d) => {
    const f =e+d;
    console.log(f);
    console.log(this);
    }
    cal(4,5);

*/
       /// BAAP COncept This Keyword in function(both arrow and regular) inside an MEthod

         const harsh ={
            firstname: "chl",
            year: 2003,

            calAge : function(){
                console.log(this);
                console.log(2040-this.year);
               
       const legal = function(){
        console.log(this);
            console.log(this.year >= 2000 && this.year <= 3000) ;  //// Boool statemnt if  this.year is 2003 si it would true but it returns false cuuz inside method regular function is undefined henvce we'll get false
}
legal();
            }
         }
         harsh.calAge();


              //////                   Fixing above code  MEthod 1- Using a const script data type to store this vlaue in method AND then use script instead of this in that functionto use all this properties 

const sharma ={
            firstname: "chl",
            year: 2003,

            calAge : function(){
                console.log(this);
                console.log(2040-this.year);
                const script = this;
               
       const legal = function(){
        console.log(this);
            console.log(script.year >= 2000 && script.year <= 3000) ;  //// Bool statemnt if  this.year is 2003 si it would true but it returns false cuuz inside method regular function is undefined here we;ll we get True
}
legal();
            }
         }
         sharma.calAge();