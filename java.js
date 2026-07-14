const text =
[
"Software Developer",
"Web Developer",
"Problem Solver",
"Technology Enthusiast"
];

let index=0;
let char=0;

const typing=document.getElementById("typing");

function type(){

if(char<text[index].length){

typing.textContent+=text[index].charAt(char);

char++;

setTimeout(type,100);

}else{

setTimeout(erase,1500);

}

}

function erase(){

if(char>0){

typing.textContent=text[index].substring(0,char-1);

char--;

setTimeout(erase,50);

}else{

index++;

if(index>=text.length)
index=0;

setTimeout(type,300);

}

}

type();

const theme=document.getElementById("themeBtn");

theme.onclick=()=>{

document.body.classList.toggle("light");

theme.innerHTML=document.body.classList.contains("light")
?"☀️":"🌙";

};