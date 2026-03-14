// js/ui.js

function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(sec => {
        sec.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
}

document.addEventListener("DOMContentLoaded", () => {

    CategoriaModule.render();
    ProductoModule.render();
    MovimientoModule.render();
    EstadisticaModule.render();

    document.getElementById("formCategoria").addEventListener("submit", e => {
        e.preventDefault();
        const nombre = document.getElementById("nombreCategoria").value;
        CategoriaModule.agregar(nombre);
        e.target.reset();
    });

    document.getElementById("formProducto").addEventListener("submit", e => {
        e.preventDefault();

        const producto = {
            id: document.getElementById("productoId").value,
            nombre: nombre.value,
            categoria: categoria.value,
            precio: parseFloat(precio.value),
            stock: parseInt(stock.value),
            stockMinimo: parseInt(stockMinimo.value)
        };

        ProductoModule.guardar(producto);
        e.target.reset();
    });

});
function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(sec => {
        sec.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
}

function aplicarPermisos(rol) {

    const menu = document.querySelector(".menu");

    if (rol === "admin") {
        menu.style.display = "flex";
        mostrarSeccion("productos");
    }

    if (rol === "empleado") {
        menu.style.display = "none";
        mostrarSeccion("empleadoPanel");
        ProductoModule.renderEmpleado();
    }
}

document.addEventListener("DOMContentLoaded", () => {

    CategoriaModule.render();
    ProductoModule.render();
    MovimientoModule.render();
    EstadisticaModule.render();

    aplicarPermisos("admin");

    document.getElementById("rolSelector").addEventListener("change", e => {
        aplicarPermisos(e.target.value);
    });

    document.getElementById("formCategoria").addEventListener("submit", e => {
        e.preventDefault();
        const nombre = document.getElementById("nombreCategoria").value;
        CategoriaModule.agregar(nombre);
        e.target.reset();
    });

    document.getElementById("formProducto").addEventListener("submit", e => {
        e.preventDefault();

        const producto = {
            id: document.getElementById("productoId").value,
            nombre: document.getElementById("nombre").value,
            categoria: document.getElementById("categoria").value,
            precio: parseFloat(document.getElementById("precio").value),
            stock: parseInt(document.getElementById("stock").value),
            stockMinimo: parseInt(document.getElementById("stockMinimo").value)
        };

        ProductoModule.guardar(producto);
        e.target.reset();
    });

    document.getElementById("formMovimiento").addEventListener("submit", e => {
        e.preventDefault();

        const productoId = document.getElementById("productoMovimiento").value;
        const tipo = document.getElementById("tipoMovimiento").value;
        const cantidad = parseInt(document.getElementById("cantidadMovimiento").value);

        ProductoModule.actualizarStock(productoId, tipo, cantidad);

        e.target.reset();
    });

});
