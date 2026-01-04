// const t1 = performance.now();

// for(let i = 1; i <= 100; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent = "This is para " + i;
//     document.body.appendChild(newElement);
// }

// const t2 = performance.now();

// console.log("This took " + (t2-t1) + "ms");


// const t3 = performance.now();


// let myDiv = document.createElement('div');
// for(let i = 0; i<= 100; i++){
//     let element = document.createElement('p');
//     element.textContent = "This is Para " + i;
//     myDiv.appendChild(element);
// }

// document.body.appendChild(myDiv);

// const t4 = performance.now();

// console.log("This took " + (t4-t3) + "ms");

// let fragment = document.createDocumentFragment();

// for(let i = 1; i <= 100; i++){
//     let newElement = document.createElement('p');
//     newElement.textContent = "This is para " + i;
//     fragment.appendChild(newElement);
// }

// document.body.appendChild(fragment);

// function addPara(){
//     let para = document.createElement('p');
//     para.textContent = "JS is single";
//     document.body.appendChild(para);
// }

// function appendMessage(){
//     let para = document.createElement('p');
//     para.textContent = "kya tum single ho!";
//     document.body.appendChild(para);
// }

// addPara();
// appendMessage();

// let meraPromise1 = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log('i am inside promise1');
//     },5000);
//     // resolve(1998);
//     reject(new Error("Error aaye hai"));
// });

// meraPromise1.then((value) => { console.log(value)}, (error) => { console.log(error)});
// meraPromise1.catch((error) => { console.log(error)});

// let meraPromise2 = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log('i am inside promise2');
//     },3000);
//     // resolve(1998);
//     // reject(new Error("Error aaye hai"));
// });

// console.log("Phela");


// let waadaa1 =new Promise(function(resolve, reject){
//     setTimeout(() => {
//         console.log("setTimeout1 started");
//     },2000);
//     resolve(true);
// })

// let output = waadaa1.then(() => {
//     let waadaa2 =new Promise(function(resolve, reject){
//         setTimeout(() => {
//             console.log("setTimeout2 started");
//         },3000);
//         resolve("Waadaa2 resolve");
//     })
//     return waadaa2;
// })

// output.then((val) => {console.log(val)});

// async function abcd(){
//     return 7;
// }


// async function utility() {
//     let sikarMausam = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Sikar mai bhut garmi hai!");
//         },1000);
//     }); 

//     let jaipurMausam = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Jaipur mai bhut garmi hai!");
//         },3000);
//     }); 

//     let sm = await sikarMausam;
//     let jm = await jaipurMausam;

//     return [sm,jm];
// }

//  let url = 'https://jsonplaceholder.typicode.com/todos/1';

//  async function utility(url) {
//     let content = await fetch(url);
//     let output = await content.json();
//     console.log(output);
//  }

//  utility(url);


// function init(){
//     let name = 'Sachin';
//     function displayName(){
//         console.log(name);
//     }
//     displayName();
// }
// init();