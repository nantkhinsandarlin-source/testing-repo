// console.log("i am working")

// let get_dom = document.getElementById("dom"); //id
// console.log(get_dom);
// let get_className = document.getElementsByClassName("abc"); //class
// console.log(get_className[0].innerHTML);
// let get_tag = document.getElementsByTagName("h3"); //tag
// console.log(get_tag[2].innerText);
// let getheading = document.querySelector(".heading3");
// console.log(getheading.textContent);
// let geth3 = document.querySelector("#heading3");
// console.log(geth3.innerHTML);
// let getTag = document.querySelector("h2");
// console.log(getTag);
// let geth2 = document.querySelectorAll(".heading2");
// console.log(geth2);
// let getQueryAll = document.querySelectorAll("h2");
// console.log(getQueryAll);
// console.log(get_className[0].innerText);
// console.log(get_dom);
// console.log(get_dom.innerText);
// console.log(get_dom.innerHTML);
// console.log(get_dom.textContent);

// getElementsByClassName => HTMLCollection[]
// getElementsByTagName   => HTMLCollection[]
// querySelectorAll       => NodeList[]

// Tag
// --------
// 1.getElementById
// 2.querySelector

// HTMLCollection ([])
// --------------------
// 1.getElementsByClassName
// 2.getElementsByTagName

// NodeList
// -----------
// 1.querySelectorAll

// function changetext(){
//     let para =document.getElementById("hello");
//     para.innerrTwxt = "you click the button ";
//     para.style.color="red";
//     para.style.fontsize="20px";
//     para.textDecoration ="underline";
//     para.style.textTransform ="uppercase";
// }

// function addElement(){
//     let newpara =document.createElement("p");
//     let containerr =document.getElementById("container");
//     // console.log (container);
//     // console.log(newpara);
//     newpara.innerHTML="HELLO I AM PARAGRAPH TAG INSERTED "
//     console.log(newpara);
//     containerr.appendChild(newpara);
// }

// function changecolor(){
//     let apple=document.getElementById("changecolor");
//     apple.innerHTML ="i click";
//     apple.style.color="blue";
//    apple.document.body.style.backgroundColor="blue";
// }

 let count= document.getElementById("original");
 console.log(count.innerHTML);
 let num=0;


function DE(){
 num--;
 count.innerHTML=num;
 
 

}

function IN(){
     num++;
     count.innerHTML=num;

}

