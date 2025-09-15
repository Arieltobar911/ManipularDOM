const namae = document.getElementById('name');
const age = document.getElementById('age');
const morning = document.getElementById('morning');
const later = document.getElementById('later');

const submit = document.getElementById('submit');
const estudiante = document.getElementById('estudiante');
const curso = document.getElementById('curso');
const check = document.getElementById('check');

let array = [];
submit.disabled = true;

check.addEventListener('change', ()=> {
  let valu = check.checked;
  (valu === false) ? submit.classList.remove('si') : submit.classList.add('si');
  submit.disabled = !valu;
})

function verificarJornada(metal01, metal02){
  (metal01 === '') ? console.log('jornada manana valor nulo') : array.push(metal01);
  (metal02 === '') ? console.log('jornada tarde valor nulo') : array.push(metal02);
};

function crearEstudiante(){
  let NameVal = namae.value;
  console.log(NameVal.length)
  if (NameVal.length >= 2 && age.value >= 14){
    estudiante.innerHTML += `
      <p class="resultado ">
        El estudiante de nombre: <span>${array[0]}</span>, de: <span>${array[1]} años</span>, 
        del curso <span>${array[2]}° Medio</span> y de jornada: <span>${array[3]}</span>,
        a sido registrado exitosamente
      </p>
    `
  } else if (NameVal.length <= 2 || age.value <= 14) {
    estudiante.innerHTML += `
      <p class="error sentry">
        Error: uno o mas campos estan <span>incompletos</span> o no cumplen con los <span>requisitos</span>
      </p>
  `};
  document.getElementById('formID').reset();
  submit.classList.remove('si');
  submit.disabled = true;
  array = [];
};

submit.addEventListener('click', (evento)=>{
  array.push(namae.value, age.value, curso.value);
  verificarJornada(morning.value, later.value);
  crearEstudiante();
});



