let total = 0;

function agregarProducto(nombre, precio) {

    const lista = document.getElementById("listaPedido");

    const item = document.createElement("li");

    item.textContent = nombre + " $" + precio;

    lista.appendChild(item);

    total += precio;

    document.getElementById("total").textContent = total;
}

function mostrarCarrito() {
    const carrito = document.getElementById("carrito");
    carrito.style.display = "block";
}

function buscadorProducto() {
    const input = document.getElementById("buscador").value.toLowercase();
    const productos = document.getElementsByClassName(producto);

    for (let i = 0; i < productos.length; i++) {
        let nombre = productos[i].getElementsByTagName("h3")[0].textContent.toLowerCase();

        if (nombre.includes(input)) {
            productos[i].style.display = "block";
        } else {
            productos[i].style.display = "none";
        }
    }
}