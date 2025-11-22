/*
const a ='Hello';
const b='World 1234'
let res='';
let m=0;

for(let i=0;i<a.length;i++){
    res.append(a[i])
    //res+=b[i];
    m++;
}
console.log(res);
for(i=m;i<b.length;i++){
    res+=b[i]
}
console.log(res);
*/
const a = 'Hello 1234';  
const b = 'World';  
let res = '';  
let m = 0;  
const min = Math.min(a.length, b.length);  
const max = Math.max(a.length, b.length);  

// First loop to append characters from both strings  
for (let i = 0; i < min; i++) {  
    res += a[i]; // Append character from a  
    res += b[i]; // Append character from b  
    m++;  
}  

// Second loop to append remaining characters from the longer string  
for (let i = m; i < max; i++) {   
    if (a.length > b.length) {  
        res += a[i]; // Append remaining characters from a  
    } else {  
        res += b[i]; // Append remaining characters from b  
    }  
}  

console.log(res); // Output: HelloWorld 1234