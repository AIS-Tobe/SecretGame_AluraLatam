 let numeroSecreto = 0;
 let intentos = 0;
 let listaNumeroSorteado =[];
 let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos) === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acerto
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p','El numero es menor');
        } else{
            asignarTextoElemento('p','El numero es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    /* 
    Forma 1: Uso el queryselector para escoger por ID usando el # 
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
    Forma 2: Uso similar pero usando el .value y sin usar una variable adicional */
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumeroSorteado);
    //Si ya sorteamos todos los numero
    if (listaNumeroSorteado.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los numero posibles');
    } else{
        //Si el numero generado esta incluido en la lista
        if (listaNumeroSorteado.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        } else {
        listaNumeroSorteado.push(numeroGenerado);
        return numeroGenerado;
        }
    }

    
}

function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del numero secreto');
    asignarTextoElemento('P',`Indique entre el 1 - ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    console.log('numero secreto: ' +numeroSecreto);
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar caja
    limpiarCaja();
    //Indicar mensaje de numeros 1-10
    //Generar numero aleatorio
    //Reiniciar el contador
    condicionesIniciales();
    //Deshabilitar el boton nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',true);
}
 condicionesIniciales();


