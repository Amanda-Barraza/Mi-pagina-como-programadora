// SCROLL --- NAV-BAR

const navbar = document.getElementById('links-navbar');
const enlaces = document.querySelector('.navbar');
const labelCheck = document.querySelector('.label-check');

//FUNCIÓN PARA QUE EL NAV-BAR SE QUEDE FIJO CUANDO LLEGE A LA PARTE DE ARRIBA DE LA PANTALLA

function scrollNavbar(){
    console.log(window.scrollY)

    if (window.scrollY > 80){
        navbar.classList.add('scroll-navbar');    
        enlaces.classList.add('ocultar-enlaces');        
        labelCheck.classList.add('mostrar-menu');    



    }else{
        navbar.classList.remove('scroll-navbar');        
        enlaces.classList.remove('ocultar-enlaces');    
        labelCheck.classList.remove('mostrar-menu');       


    }

}


window.addEventListener('scroll', scrollNavbar);

// DESPLEGAR EL ENLACE DE NAVEGACION AL HACER CLICK EN EL LABEL DEL MENU

function mostrarMenuNavegacion(){

    if( enlaces.classList.contains("ocultar-enlaces")  ){
        enlaces.classList.remove('ocultar-enlaces');
        enlaces.classList.add('mostrar-enlaces');   

    }else{
        enlaces.classList.remove('mostrar-enlaces');
        enlaces.classList.add('ocultar-enlaces');      
    }

}

labelCheck.addEventListener('click', mostrarMenuNavegacion);

// SI EL MENU DE NAVEGACION ESTA ABIERTO AL HACER SCROLL.. SE CIERRA.

function ocultarElementosScroll(){
    if(enlaces.classList.contains("mostrar-enlaces") ){
        enlaces.classList.remove('mostrar-enlaces');

    }
}


window.addEventListener('scroll', ocultarElementosScroll);




