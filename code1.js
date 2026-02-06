

const t1= performance.now()

for(let i=1; i<=100; i++){
let para=document.createElement('p');
para.textContent="this is para" + i;
document.body.appendChild(para);
 }
const t2= performance.now()
 console.log("total time taken by code 1"+(t2-t1));