#object leterals
let s={
    'rno': 1,
    'name': 'John Doe',
    'age': 30,  
    'sem': 5,
};
#arrow function
const display=(s)=>{
    console.log(s['rno' ]);
    console.log(s['name']);
    console.log(s['age']);
    console.log(s['sem']);
};
#function call
display(s);