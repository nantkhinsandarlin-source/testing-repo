let arr=new Array("mama", "ayeaye","zaw zaw", "yun tun" );
console.log(arr);
console.log(arr[1]);
console.table(arr);
console.warn(arr[2]);
console.error(arr[3]);

console.log(arr.length);

let arr1 =[1,2,3,4,5,6,7,8];
console.log(arr[1]);

let arr2=[
    "ma ma",
    "aye aye",
    20,
    true,
    undefined,
    null,
    new Date,
    {
        city: "yangon",
        address: 121,
    },

];
console.log(arr2);
console.log(arr2[4]);
console.log(arr2[7]);
console.log(arr2[8].city);
console.log(arr2[8].adress);

console.log(arr2.indexOf("aye aye"));
console.log(arr2.indexOf(40));

let a = [];
a[1] = "red";
a[2] = "green";
a[3] = "blue";
a[2] = "black";
a[0] = "purple";
a[5] = "pink";
a[4] = "skyblue";
a[7] = "violet";
a[6] = "white";
a[8] = "yellow";
a[8] = "white & black";
console.log(a);

let b=[1000,1100,12200,1300];
console.log(typeof b);
console.log(b.indexOf(1300));
console.log(b[2]);
console.log(b.indexOf(1400));

let username="khin sandar lin";
console.log(username);
console.log(username.length);
console.log(username[3]);
console.log(username.indexOf("d"));
console.log(username[4]);

console.log(a.toString());
console.log(a.join("/"));
console.log(a.join("-"));
console.log(typeof a.join("/"));

const c = ["red", "green", "blue"];
console.log(c);

c[3] = "pink";
console.log(c);

c.push("black");
c.push("gold");
console.log(c);
// console.log(c.length);

c.shift(); //remove from front
c.shift();
console.log(c);


delete c[3];
console.log(c);
console.log(c.length);

c[3]=red;
console.log(c);

c.unshift("silver");
c.unshift("gold");
console.log(c);
console.log(c.length);
console.log(c.indexOf("siler"));
console.log(c.indexOf("pink"));

c.shift();
console.log(c);
c.pop();
console.log(c);

c.push("white","green");
console.log(c);
c.unshift("green");
c.unshift("red");
console.log(c);

let d=c.splice(1,5);
console.log(d);
consolre.log(c);

let var1=["mg mg","aye aye","tun tun","zaw zaw","su su"];
console.log(var1);
let name1=var1.splice(2,5);
console.log(name1);
console.log(var1);

let var2=[10,20,30,40,50,60];
console.log(var2);
console.log(var2.length);
console.log(var2.indexOf(50));

let var3=vae2.slice(2,5);
console.log(var3);
console.log(var2);

const num1=[1,2,3,4,5];
const name=["ma ma","zaw zaw","tun tun","kyaw kyaw","hla hla"];
const address=["yangon","mandalay","bagan","bagop","pathein"];
console.log(window);
let arr_combine=num1.concat(name);
let arr_conbile1=name.concat(address);
console.log(arr_combine);
console.log(arr_combine1);
console.log(num1.concat(name,address));






