const imagen = document.getElementById("img-id");

imagen.addEventListener("click", function(event) {
    event.preventDefault();
    // togle crear la clase "borde-activo" dentro del img de html (class="borde-activo")
    // cuando el documento identifica esa clase aplica la configuracion realizada en css (agregar borde)
    imagen.classList.toggle("borde-activo");
});

//////////////////

const input1 = document.getElementById("input-1");
const input2 = document.getElementById("input-2");
const input3 = document.getElementById("input-3");
const texto = document.getElementById("result");
const verificabtn = document.getElementById("btn-verificar")

verificabtn.addEventListener("click", function(event){
    const valor1 = Number(input1.value);
    const valor2 = Number(input2.value);
    const valor3 = Number(input3.value);

    const suma = valor1 + valor2 + valor3;

    if(suma <= 10){
        texto.textContent = "Llevas: " + suma + " stickers";
    } else {
        texto.textContent = "Llevas demasiados stickers, deben ser maximo 10";
    }
});



////////////////

// Seleccionamos los selects
const selects = [
    document.getElementById("sel1"),
    document.getElementById("sel2"),
    document.getElementById("sel3")
];

// Llenar cada select con números del 0 al 9, el metodo for each aplica la logica para cada uno de los elemento en un array, en este caso el grupo de 3 selects
selects.forEach(select => {
    //para cada elemento del array crea un valor del 0 al 9, que se crea como una opcion
    for (let i = 0; i <= 9; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        select.appendChild(option);
    }
});

// Definir el password correcto
const passwordCorrecto1 = "911";
const passwordCorrecto2 = "714";


// Botón de verificar
document.getElementById("btn-verificar-pass").addEventListener("click", () => {
    // Obtener la combinación seleccionada
    const valor = selects.map(s => s.value).join("");

    const resultado = document.getElementById("resultado");
    if (valor === passwordCorrecto1 || valor === passwordCorrecto2) {
        resultado.textContent = "Password correcto!";
    } else {
        resultado.textContent = "Password incorrecto!";
    }
});


