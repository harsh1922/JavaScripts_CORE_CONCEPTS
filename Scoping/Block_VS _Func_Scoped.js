// Block Scoped(let and Cosnt) vs Function Scoped(Var) Practical difference

function sum(a, b) {
    const c = a + b;
    if (c < 10) {
        const ans = `The sum is below 10`;
        var output = `Sum < 10`;
        console.log(ans); // since we are consoling ans in the sanme block so t will be print th output correct 
        console.log(output); // its is function scoped ir var so it will accesible thorugh the in which it's created
    }
    // console.log(ans);  // here ans will give refernce erro cuz ans is const and const and let are block scoped means that are accesible in the same block in which they are used

    console.log(output); /// here ouyput will console ccorrectly cuz var are function scoped ie that they are accessible all aacross the function in which it s created
}
sum(1, 2);