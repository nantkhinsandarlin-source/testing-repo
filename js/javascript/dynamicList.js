function additem(){
    let input =document.getElementById("itemInput");
    console.log(input.value);
    let ul=document.getElementById("list");
    console.log (ul);
    let li=document.createElement("li");
    console.log(li);
    li.innerText =input.value;
    console.log(li);
    ul.appendChild(li);
    console.log(ul);
}