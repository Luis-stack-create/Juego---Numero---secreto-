//let parrafo = document.querySelector('p');
//parrafo.innerHTML = 'Ingrese un número entre 1 y 10'; 
//la linea anterior  se hace sin funcion
let numeroSecreto = 0;
let intentos = 0; 
let listaNumerosSorteados= [];   
let numeroMaximo=10;  
//console.log(numeroSecreto);
function asignarTextoElemento (elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML= texto;
    return;
}
function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(typeof(numeroUsuario));
    //console.log(typeof(numeroSecreto));
   // console.log(numeroUsuario);
   // console.log(intentos);
    
    if (numeroUsuario===numeroSecreto){
        asignarTextoElemento('p',`Acertaste el Numero secreto¡ en ${intentos} ${(intentos===1)? 'vez':'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        //si el usuario no acierta
        if(numeroUsuario>numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        }
        else{
             asignarTextoElemento('p','El numero secreto es mayor');
        }
        intentos++;
        limpiarCampo();
    }

    return;     
}
function limpiarCampo(){
    
   document.querySelector('#valorUsuario').value='';
    // esto es forma normal, en la parte de arriba esta en codigo pequeño
    //let valorCampo=document.querySelector('#valorUsuario');
    //valorCampo.value='';
}

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);
   //si ya sorteamos todos los numeros
   if(listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    
    } else{ 
    // Si el numero generado esta incluido en la lista
        if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
        } else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }    
    }
 }   
    
function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del Numero secreto!');
    asignarTextoElemento('p',`Ingrese un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos=1;
   // console.log(numeroSecreto);
}
function reiniciarJuego(){
    //esto limpia el campo
    limpiarCampo();
    //indicar el numero intervalo del 1 al 10
    //generar el numero aleatorio
    //inicialiar el numero de intentos
    condicionesIniciales();
     //desabilitar el boton de nuevo juego
   // document.getElementById('reiniciar').setAttribute('disabled','true');
    document.querySelector('#reiniciar').setAttribute('disabled','true');  
}
condicionesIniciales(); 
