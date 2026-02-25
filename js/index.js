
//********* SECTION 2 -->  **** */



let plegable1 = document.querySelector("#plegable1");
let plegable2 = document.querySelector('#plegable2');
let plegable3 = document.querySelector('#plegable3');
let plegable4 = document.querySelector('#plegable4');


let contenido1 = document.querySelector('.contenido1');
let contenido2 = document.querySelector('.contenido2');
let contenido3 = document.querySelector('.contenido3');
let contenido4 = document.querySelector('.contenido4');




function mostrarContenido1(){

    if(contenido1.style.display == "block"){
        contenido1.style.display = "none";


    }else{
        contenido1.style.display = "block";

    }
}



function mostrarContenido2(){

    if(contenido2.style.display == "block"){
        contenido2.style.display = "none";

    }else{
        contenido2.style.display = "block";

    }
}




function mostrarContenido3(){

    if(contenido3.style.display== "none"){
        contenido3.style.display = "block";
      

    }else{
        contenido3.style.display = "none";
        

    }
}

function mostrarContenido4() {
       
    if(contenido4.style.display== "none"){
        contenido4.style.display = "block";
      

    }else{
        contenido4.style.display = "none";
        

    }




}





plegable1.addEventListener('click', mostrarContenido1);
plegable2.addEventListener('click', mostrarContenido2);
plegable3.addEventListener('click', mostrarContenido3);
plegable4.addEventListener('click', mostrarContenido4); 




































// ANIMACIÓN PARA EL CONTENEDOR DE LAS IMG DEL INDEX Y SU TITULO

const elementosTop = document.querySelectorAll('.scroll-img, .titulo-top, .container-scale, .derecha, .izquierda, .abajo, .title-abajo')


function mostrarElementos() {
    const altura = window.innerHeight * 0.8

    elementosTop.forEach(elemento => {
        const elementTop = elemento.getBoundingClientRect().top

        if (elementTop < altura){
            elemento.classList.add('show')
        }else{
            elemento.classList.remove('show')
        }

    })

}

window.addEventListener('scroll', mostrarElementos)






