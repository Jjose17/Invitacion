//Toda esta parte va a ser la apertura del sobre y la transición a la pantalla principal
const sobre = document.getElementById('sobre');
const pantallaSobre = document.getElementById('pantalla-sobre');
const contenedorPrincipal = document.getElementById('contenedor-principal');

sobre.addEventListener('click', function() {
    if (sobre.classList.contains('abierto')) return;
    sobre.classList.add('abierto');

    setTimeout(() => {
        pantallaSobre.classList.add('oculto');
        contenedorPrincipal.classList.add('visible');
    }, 1100);
});


//Esta parte va a ser la lluvia de petalos que vamos a poder ver en la pantalla principal
function crearPetalo() {
    const petalo = document.createElement('div');
    petalo.classList.add('petalo');
    
    const tamano = Math.random() * 8 + 6; 
    petalo.style.width = `${tamano}px`;
    petalo.style.height = `${tamano}px`;
    petalo.style.left = Math.random() * 100 + 'vw';
    
    const duracion = Math.random() * 4 + 4; 
    petalo.style.animationDuration = `${duracion}s`;
    
    document.body.appendChild(petalo);

    setTimeout(() => {
        petalo.remove();
    }, duracion * 1000);
}

setInterval(crearPetalo, 400);

// En esta parte vamos a seleccionar las fotos del HTML y vamos a hacer que se agranden cuando la persona haga click
const modal = document.getElementById('modal-visor');
const imgModal = document.getElementById('foto-grande');
const botonCerrar = document.getElementsByClassName('cerrar-modal')[0];
const fotosGaleria = document.querySelectorAll('.foto-galeria');

// Escuchamos el clic en cada una de las fotos de la galería
fotosGaleria.forEach(foto => {
    foto.addEventListener('click', function() {
        modal.style.display = "flex"; //Mostramos el modal
        imgModal.src = this.src;      //Pasamos la ruta de la foto que se hizo click a la foto en vista grande
    });
});

// Función para cerrar la foto grande
function cerrarFoto() {
    modal.style.display = "none";
}

// Cerramos la foto cuando seleccionemos la "X"
botonCerrar.addEventListener('click', cerrarFoto);

// Añadi esto para que cuando se de click en la parte oscura (fuera de la foto) tambien se cierre
modal.addEventListener('click', function(evento) {
    if (evento.target === modal) {
        cerrarFoto();
    }
});