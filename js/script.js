function login() {
    event.preventDefault();
    const user = "Danna";
    const password = "danna123"

    let userHtml = document.getElementById("username").value;
    let passwordHtml = document.getElementById("password").value;

    if (userHtml === user && passwordHtml === password){
        alert("Welcome Danna!");
        window.location.href = "inicio.html";
    }
    else{
        alert("Wrong answer");
    }
}
const listado_productos =[];
function saveProduct(){

    const producto = document.getElementById("nombre").value;
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const precio =  parseFloat(document.getElementById("precio").value);


    if (producto == "" || isNaN(cantidad) ||  isNaN(precio)){
        alert("por favor ingrese un valor")
    }
    else{

        const objecto_productos = {
        producto:producto,
        cantidad:cantidad,
        precio:precio
    }

    // agregarobject
    listado_productos.push(objecto_productos);
    alert(`Product got in successfully , ${objecto_productos["producto"]}}`);
 
    document.getElementById("productForm").reset();
    }
mostrarProductos();
}


function mostrarProductos(){
    const tabla = document.getElementById("productTableBody");
    tabla.innerHTML="",
    listado_productos.forEach((pro) => {
        const fila = `
        <td>${pro.producto}</td>
        <td>${pro.cantidad}</td>
        <td>${pro.precio}</td>
        `

    tabla.innerHTML += fila;

    });
}