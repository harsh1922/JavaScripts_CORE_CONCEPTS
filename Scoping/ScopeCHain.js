//Scope Chain  In practise

function calAge(birthyear) { //First Value Expresion (FVE)
    const age = 2025 - birthyear;

    function printAge() { //Seconnd Vlaue Expression ie (SVE)
        const output = `${name}, you are ${age}, born in ${birthyear}`;
        console.log(output);
    }
    printAge();
    return age;
}

const name = 'Harsh'; //Global VAriable
calAge(2003);
//printAge();  /// here printAge() wil gibe reference error cuz its in the SVe and we are calling it in Global ie its Global Scope Child and Scope Chain is from parent to child scope  ie child can use global scope variables ans parent can't use child scope variables.

// NOTE ->>Each scope can use its variables and its parent variables only