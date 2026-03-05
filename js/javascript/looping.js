let person={
    name:"mg mg",
    age:23,
    city:"yangon",
    county:"myanmar",

};
for (let key in person){
    console.log(person[key]);
    document.write(`${key} = ${person[key]}<br/>`);
}
let fruits=["apple", "banana","orange","grape","kiwi"];
for (let index in fruits){
    console.log(fruits[index]);

    for (let fruit of fruits){
        console.log(`for of=$(fruit)`);
    }
}
let numbers=[1,2,3,4,5,6,7,8,9,10];
for(var number of number){
    document.write(`for of number=${number}`<br><hr/>);
}
string="hello world";
let str="hello world";
for(let char of str){
    document.write(`character=${char}<br/>`);
}

let dowhile=0;
do{
    console.log("he result of i=",dowhile);
    dowhile++;
}while(dowhile<10);

let x=0;
do{
    console.log("th result of x=",x);
}while(x<10);

const correctpassword="12345";
let input;
let attempts=0;
const maxattempts=3;
do{
    input=prompt("enter your password:");
    attempts++;
    if (input ===correctpassword){
        console.log("login successful");
        break;
    }else{
        console.log("incorrect password,please try again!");
    }
}while(attempts<maxattempts);
if(input !==correctpasssword){
    console.log("account locked after 3attempts");
}

let color=["red","green","blue","grey","black"];
let c=0;
do{
document.write("the color result is"+ color[c]+"<br>");
c++;
}while(c<color.length);

let arraycolor=["red","green","blue","grey","black"];
arraycolors.forEach(function(colors){
    console.log(colors);
});

// 7. map
const country = ["Myanmar", "USA", "UK", "Japan", "Korea", "Canada"];
country.forEach(function (name) {
  console.log(`forEach result = ${name}`);
});

country.map(function (name) {
  console.log(`map result = ${name}`);
  console.log(typeof name);
});

const country_data = country.map(function (name) {
  return` Country = ${name}`;
});
console.log("New Country Data = ", country_data);
console.log("Country Data = ", country);
// console.log(typeof country_data);
// console.log(
//   "Map Data = " + country_data + ", Data Type = " + typeof country_data
// );

const country_data_1 = country.forEach(function (name) {
  return `${name}`;
});
console.log(country_data_1);
console.log(typeof country_data_1);

const counts = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
const getnum1=counts.filter((count) => count ===10);
console.log(getnum1);
const getnum2=counts.filter((count) => count >10);
console.log(getnum2);
