"use strict";

// const name = document.querySelector('#name');
// const LastName = document.querySelector('#LastName');

// LastName.addEventListener('change', function(){
//     alert(`User typed: ${name.value} ${LastName.value}`)
// })
// =========================================================
const x = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]
const y =[];
for(let el of x){
    // let y = el**2;
    // console.log(`x = ${el}`, `y = ${y}`);

    y.push(el**2);
}

const a = document.querySelector('#a')

const chart = document.querySelector('#chart')

new Chart(chart, {
    type: 'line',
    data: {
      labels: x,
      datasets: [{
        label: 'garbuz',
        data: y,
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });