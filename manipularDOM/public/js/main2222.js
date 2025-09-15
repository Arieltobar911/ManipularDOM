const anti = document.querySelectorAll('.anti-rechage');
const note = document.getElementById('note');
const notas = document.getElementById('notas');
const calc = document.getElementById('calc');
const add = document.getElementById('add');
const odd = document.querySelectorAll('.odd');

let noters = [];
odd.forEach(od => { od.disabled = true; });

note.addEventListener('input', ()=> {
  if (note.value <= 0.90 || note.value >= 7.01) {
    odd.forEach(od => {
      od.disabled = true;
      od.classList.remove('si');
    });
  } else {
    odd.forEach(od => {
      od.disabled = false;
      od.classList.add('si');
    });
  };
});

anti.forEach(ant => { ant.addEventListener('click', (evento)=> { evento.preventDefault(); }); });
add.addEventListener('click', ()=> { noters.push(parseFloat(note.value)); });

calc.addEventListener('click', ()=> {
  let num = 0;
  for(let noter of noters) { num += noter; };
  let num2 = num / noters.length;
  notas.innerHTML += `
    <p class="resultado "> el resultado de tus nostas calculadas es: <span>${num2.toFixed(2)}</span>, con <span>${noters.length}</span> calificadas.</p>
  `
});