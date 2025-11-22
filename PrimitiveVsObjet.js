///OBJECT /REFRENCES  DataTYPE

const harsh = {
name:'Geeky',
id: 351
}

const sharma =harsh;   /// Copying harsh object fully 
sharma.id =321;

console.log(harsh);  /// Here we can see changes is sharma{} also rflect in harsh{} cuz shrama{} copies harsh{} so their address will be same in heap hnce call stack for shhrama will also call harsh{} that;s why they have same output
console.log(sharma);
  

////Primitive DATA typpe 

let a =20;
let b=40;
a =30;
b=60;
console.log(a);  //Here all will create new function/space  in JS call stack and hence all will have diff address so that;s why their will be as expected
console.log(b);  