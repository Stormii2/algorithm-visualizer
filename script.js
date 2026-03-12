let array=[];
let container=document.getElementById("array");
function generateArray(){
container.innerHTML="";
array=[];
for(let i=0;i<30;i++){
let val=Math.floor(Math.random()*200)+20;
array.push(val);
let bar=document.createElement("div");
bar.classList.add("bar");
bar.style.height=val+"px";
container.appendChild(bar);
}
}
function sleep(ms){
return new Promise(resolve=>setTimeout(resolve,ms));
}
async function bubbleSort(){
let bars=document.getElementsByClassName("bar");
let speed=document.getElementById("speed").value;
for(let i=0;i<array.length;i++){
for(let j=0;j<array.length-i-1;j++){
bars[j].style.background="red";
bars[j+1].style.background="red";
await sleep(speed);
if(array[j]>array[j+1]){
[array[j],array[j+1]]=[array[j+1],array[j]];
bars[j].style.height=array[j]+"px";
bars[j+1].style.height=array[j+1]+"px";
}
bars[j].style.background="#00aaff";
bars[j+1].style.background="#00aaff";
}
}
}
async function selectionSort(){
let bars=document.getElementsByClassName("bar");
let speed=document.getElementById("speed").value;

for(let i=0;i<array.length;i++){
let min=i;
for(let j=i+1;j<array.length;j++){
bars[j].style.background="red";
await sleep(speed);
if(array[j]<array[min]) min=j;
bars[j].style.background="#00aaff";
}
[array[i],array[min]]=[array[min],array[i]];
bars[i].style.height=array[i]+"px";
bars[min].style.height=array[min]+"px";
}
}
async function insertionSort(){
let bars=document.getElementsByClassName("bar");
let speed=document.getElementById("speed").value;
for(let i=1;i<array.length;i++){
let key=array[i];
let j=i-1;
while(j>=0 && array[j]>key){
array[j+1]=array[j];
bars[j+1].style.height=array[j+1]+"px";
j--;
await sleep(speed);
}
array[j+1]=key;
bars[j+1].style.height=key+"px";
}
}
function startSort(){
let algo=document.getElementById("algo").value;
if(algo==="bubble") bubbleSort();
if(algo==="selection") selectionSort();
if(algo==="insertion") insertionSort();
}
generateArray();