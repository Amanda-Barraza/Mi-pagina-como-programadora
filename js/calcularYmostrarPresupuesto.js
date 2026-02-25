// SELECTORES DEL DOM DE PRESUPUESTO
const productoSelector = document.getElementById('producto')
const plazoInput = document.getElementById('plazo')

// Seleccion de todos los input de tipo checkbox con name="extras"
const extrasSeleccionados = document.querySelectorAll('input[name="optionsExtras"]');


// CONTENEDOR GENERAL DONDE APARECERA EL PRESUPUESTO
const contenedorPresupuesto = document.getElementById('presupuestoContainer')

// CADA VEZ QUE LA PÁGINA SE RECARGE, SE ELIMINARÁ TODOS LOS DATOS DEL LOCALSTORAGE
localStorage.clear()



// CADA VEZ QUE SE HAGA UN CAMBIO EN EL PRODUCTO SE BORRARAN LOS DATOS 
// DEL LOCALSTORAGE PARA ACTUALIZAR EL PRESUPUESTO
function actualizarProducto(){

    localStorage.clear()

    

    // RECUPERA EL PRODUCTO SELECCIONADO
    const productoSelec = productoSelector.options[productoSelector.selectedIndex]
    const valorProducto = productoSelec.value // Y SU VALOR

    

    //  SE DIVIDEN los valores de dicho producto
    const [nombreProd, precioProd] = valorProducto.split(":")

    let nombreProducto = nombreProd // PARA EL NOMBRE DEL PRODUCTO
    let precioProducto = precioProd // PARA EL PRECIO 

    // sera visible cuando haya producto selecionado y se oculta cuando no hay     

    
    // Si el valor de producto es 0, el presupuesto no se muestra
    if(precioProducto == 0){

        contenedorPresupuesto.classList.add('oculto')
        contenedorPresupuesto.classList.remove('visible')
       

        // CUANDO TENGAMOS UN VALOR VALIDO DEL PRODUCTO:
    }else{

        // SE MOSTRARA EL CONTENEDOR DEL PRESUPUESTO

        contenedorPresupuesto.classList.remove('oculto')
        contenedorPresupuesto.classList.add('visible')

        // Y SE GUARDARAN LOS VALORES EN EL LOCALSTORAGE
        localStorage.setItem("nombreProducto", nombreProducto);
        localStorage.setItem("precioProducto", precioProducto);


        // Se muestra el precio del producto en el precio final:
        precioFinal = precioProducto

        // LLAMAMOS A LA FUNCION QUE SE ENCARGA DE MOSTRAR LOS DATOS DEL PRESUPUESTO
        actualizarPresupuesto()        

    }        
    
};


function actualizarPlazoEntrega(){


    // VARIABLE VACIA PARA AÑADIR EL PORCENTAJE DEL DESCUENTO que obtengamos segun la condicion
    let descuentoPorcentaje = ''    

    // RECUPERAMOS EL VALOR DEL IMPUT QUE RECOGE EL PLAZO DE ENTREGA 
    let plazoEntrega = plazoInput.value


    // Segun EL PLAZO DE ENTREGA solicitado se le aplicara un porcentaje de descuento u otro

    //***CONDICION:  **/

    if(plazoEntrega >= 15 && plazoEntrega <= 60){
        descuentoPorcentaje = 10

    }else if(plazoEntrega >= 61 && plazoEntrega <= 90){
        descuentoPorcentaje = 20

    }else{
        descuentoPorcentaje = 30
    }


    // GUARDAMOS EN EL LOCALSTORAGE EL PLAZO DE ENTREGA Y EL DESCUENTO EN PORCENTAJE QUE OBTENGAMOS
    // SEGUN LA CONDICION
    localStorage.setItem("plazoEntrega", plazoEntrega)
    localStorage.setItem("descuentoPorcentaje", descuentoPorcentaje)


    // LLAMAMOS A LA FUNCION QUE SE ENCARGA DE CALCULAR EL DESUENTO TOTAL DEL PRODUCTO
    calcularDescuento()  

    
}



function calcularDescuento(){

    // RECUPERAMOS DEL LOCALSTORAGE CONVERTIENDO A NUMERO LOS VALORES QUE VAMOS A CALCULAR

    let precioProducto = parseInt(localStorage.getItem("precioProducto"))
    let descuentoPorcentaje = parseInt(localStorage.getItem("descuentoPorcentaje"))

    // Calculamos el descuento total:
    let descuentoTotal = precioProducto*descuentoPorcentaje/100

      
   // Restamos el descuento al precio original del producto
    let precioConDescuento = precioProducto - descuentoTotal
    
    //GUARDAMOS LOS VALORES OBTENIDOS EN EL LOCALTORAGE
    localStorage.setItem("descuentoTotal", descuentoTotal)
    localStorage.setItem("precioConDescuento", precioConDescuento)


    // Se mostrara el precio con el descuento añadido en el precio final:
    precioFinal = precioConDescuento

    //LLAMAMOS A LA FUNCION PARA ACTUALIZAR LOS DATOS DEL PRESUPUESTO
    actualizarPresupuesto()

}



// FUNCION PARA ACTUALIZAR LOS EXTRAS SELECCIONADOS


function actualizarExtras() {

    // Guardamos el checkbox que disparó el evento
    let extraSelect = event.target
    // y su valor:
    let valorExtra = extraSelect.value

    
    // RECUPERAMOS EL ARRAY DEL LOCALSTORAGE o ARRAY VACIO
    let arrayExtras = JSON.parse(localStorage.getItem("extrasSeleccionados")) || []

    localStorage.removeItem("sumaExtras")  // Se resetea el valor de la suma de los extras en el local
    // cada vez que se seleccione un checkbox, para no repetir código

    // SI EL CHECKBOX SELECCIONADO ESTÁ DENTRO DEL ARRAY
    
    if(arrayExtras.includes(valorExtra)){

        //Se guarda el array recuperado borrando el checkbox seleccionado
        let nuevoArray = arrayExtras.filter(valoresNuevos => valoresNuevos !== valorExtra)
        

        // Y se guarda en el localstorage
        localStorage.setItem("extrasSeleccionados", JSON.stringify(nuevoArray))


        // SI NO ESTABA YA DENTRO DEL ARRAY, ÉSTE SE AÑADE:        
    }else{


        // se guarda en el array 
        arrayExtras.push(valorExtra)

        // y dicho array guardamos en el localstorage     
        localStorage.setItem("extrasSeleccionados", JSON.stringify(arrayExtras))

    }

    // SI NO HAY NINGÚN EXTRA SELECCIONADO, el contenido que se visualiza en el presupuesto se borrarán
    // esto pasará si se agrega y depués se borra el extra seleccionado SE VACIAN:

    if(arrayExtras == ''){
        localStorage.removeItem("extrasSeleccionados")
    }
    
    actualizarPresupuesto()
}


/************************************ FUNCION ENCARGADA DE MOSTRAR EL PRESUPUESTO*************************
******************************* SEGUN LOS DATOS RECOGIDOS ANTERIORMENTE****************************/


function actualizarPresupuesto(){


    // RECUPERAMOS LOS DATOS DEL PRODUCTO DESDE EL LOCALSTORAGE:

    let nombreProducto = localStorage.getItem("nombreProducto")
    let precioProducto = localStorage.getItem("precioProducto")


    //MOSTRAMOS EN EL HTML EL CONTENIDO RECUPERADO:

    document.getElementById('contenidoProducto').innerHTML = nombreProducto
    document.getElementById('contenidoPrecio').innerHTML= precioProducto + ` €`


    /***************************************************************************************************
    *************************** PLAZO DE ENTREGA Y VALORES DEL DESCUENTO: *****************/


    // RECUPERAMOS VALORES:

    let plazoEntrega = localStorage.getItem("plazoEntrega")
    let descuentoPorcentaje = localStorage.getItem("descuentoPorcentaje")
    let descuentoTotal = Number(localStorage.getItem("descuentoTotal"))
    let precioConDescuento = Number(localStorage.getItem("precioConDescuento"))

    
    // Si no hay plazo de entrega, 

    if(!plazoEntrega){

        // Habrá un comentario en su contenedor y sin datos de plazo ni descuento
        document.getElementById('contenidoPlazo').innerHTML = `No ha seleccionado ningun plazo aún`

      // Cuando obtengamos un valor del plazo de entrega:
      // agregamos TODOS los datos que debemos mostrar

    }else{    

        // Plazo de entrega y porcentaje del descuento a aplicar:
        //  cuando haya PLAZO SELECCIONADO:
    
        document.getElementById('contenidoPlazo').innerHTML = plazoEntrega + ` días`
        document.getElementById('contenidoPorcentaje').innerHTML = descuentoPorcentaje + ` %`

        // Datos del descuento que se le aplica 
        // y el precio final del producto con el descuento aplicado:

        document.getElementById('contenidoDescuento').innerHTML = `- `+ descuentoTotal + ` €`
        document.getElementById('contenidoProductoDescuento').innerHTML = precioConDescuento+ ` €`

    }


    /***************************************************************************************************
    **************************************************************************************************
    ********************************** EXTRAS SELECCIONADOS**************************************/


    // RECUPERAMOS EL ARRAY DE LOS EXTRAS SELECCIONADOS:
    
    let extrasSelec = JSON.parse(localStorage.getItem("extrasSeleccionados")) || []

        
    // CREAMOS ARRAYS VACIOS PARA LOS VALORES QUE VAMOS A RECUPERAR DEL ARRAY DE LOS EXTRAS
    let nombreExtras = []
    let precioExtras = []


    //Si no hay extras seleccionados
    if(!extrasSelec){

        // Se muestra un comentario en el presupuesto
        document.getElementById('extrasPresupuesto').innerHTML = `No hay extras seleccionado`

        //SE VACIA EL CONTENEDOR DE LA SUMA DE LOS EXTRAS

        document.getElementById('sumaExtras').innerHTML =  ''


    }else {

        //Cuando haya extras seleccionados

        // por cada extra se separa el nombre del precio
        // en constantes diferentes:

        extrasSelec.forEach(extra => {

            const [nombreExt, precioExt] = extra.split(":")
            let nombreExtra = nombreExt
            let precioExtra = Number(precioExt)


            // AGREGAMOS CADA VALOR A SU ARRAY CORRESPONDIENTE
            nombreExtras.push(nombreExtra)
            precioExtras.push(precioExtra)        
            
        })


        // SUMAMOS LOS VALORES DENTRO DEL ARRAY
        let resultadoSuma = precioExtras.reduce((valor, acumulador) => valor + acumulador, 0)

        // Y MOSTRAMOS EL RESULTADO DE LA SUMA EN EL PRESUPUESTO:

        document.getElementById('sumaExtras').innerHTML = resultadoSuma + '€' 
        localStorage.setItem("sumaExtras", resultadoSuma)

    }

    // SI TENEMOS VALORES DENTRO DE LOS ARRAYS
        
    if(nombreExtras.length > 0){

        let contenidoNombre = ``
        let contenidoPrecio = ``
        
        //** POR CADA NOMBRE RECOGIDO */
        // Se guarda en la variable vacia de los nombres:

        nombreExtras.forEach(nombre => {
            contenidoNombre += `
                <div>${nombre}</div>
            `

        })


        // POR CADA PRECIO SE GUARDA EN LA VARIABLE PARA EL CONTENIDO

        precioExtras.forEach(precio => {
            contenidoPrecio += `
            <div>+ ${precio}€</div>
            `

        
        })


        // AGREGAMOS LOS CONTENIDO AL HTML
        document.getElementById('nombreExtras').innerHTML = contenidoNombre      
        document.getElementById('precioExtras').innerHTML = contenidoPrecio  

    
    }

    // LLAMAMOS A LA FUNCIÓN PARA ACTUALIZAR EL PRECIO FINAL CADA VEZ QUE SE ACTUALICE EL PRESUPUESTO
    actualizarPrecioFinal()    

}


function actualizarPrecioFinal(){

    // RECUPERAMOS LOS DATOS QUE DEBEMOS CALCULAR, convirtiendo a número

    let precioProducto = Number(localStorage.getItem("precioProducto"))
    let descuentoTotal = Number(localStorage.getItem("descuentoTotal"))
    let sumaExtras = Number(localStorage.getItem("sumaExtras"))
    

    let resultado = ''

    // Si no hay valor en el array recuperado de los extras
    if(sumaExtras.length == 0){

        //El resultado para mostrar en el precio final será el producto con el descuento aplicado
        resultado = precioProducto - descuentoTotal

    }else{
        //Si hay extras seleccionados, se suman los extras a dicho precio

        resultado = (precioProducto - descuentoTotal) + sumaExtras

    }
        

    document.getElementById('precioFinal').innerHTML = resultado + '€'


}


//******************************************
// EVENTOS:
  

productoSelector.addEventListener('change', actualizarProducto)
plazoInput.addEventListener('change', actualizarPlazoEntrega)

// EVENTO A CADA UNO DE LOS CHECKBOX
document.querySelectorAll('input[name= "optionsExtras"]').forEach(extra => {
    extra.addEventListener('input', actualizarExtras);
})

