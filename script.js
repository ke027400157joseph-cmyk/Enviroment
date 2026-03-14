function animateValue(id,start,end,duration){
let obj=document.getElementById(id);
let range=end-start;
let startTime=null;

function step(timestamp){
if(!startTime) startTime=timestamp;

let progress=Math.min((timestamp-startTime)/duration,1);
obj.innerHTML=Math.floor(progress*range+start);

if(progress<1){
requestAnimationFrame(step);
}
}

requestAnimationFrame(step);
}

animateValue("co2",0,420,2000);
animateValue("pm25",0,85,2000);
animateValue("trees",0,1200,2000);
animateValue("temp",0,27,2000);

const ctx=document.getElementById('pollutionChart').getContext('2d');

new Chart(ctx,{
type:'line',
data:{
labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
datasets:[{
label:'Air Pollution Level',
data:[60,70,65,80,75,90,85],
borderColor:'green',
fill:false
}]
},
options:{
responsive:true
}
});
const form = document.getElementById("contactForm");

if(form){
form.addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("response").innerText =
"✅ Thank you! Your message has been sent.";

form.reset();

});
}
