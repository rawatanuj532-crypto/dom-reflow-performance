const t3=performance.now();

let mydiv = document.createElement('div');

for(let i =1; i<=100; i++){

    let para = document.createElement('p');
    para.textContent="hey you";
    mydiv.appendChild(para);
}

document.body.appendChild(mydiv);

const t4=performance.now();

console.log("time taken by code2 is:"+ (t4-t3));