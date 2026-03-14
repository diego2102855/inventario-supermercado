const ProductoModule = (() => {

    const KEY = "productos";

    function guardar(producto) {

        let productos = Storage.get(KEY);

        if (producto.id) {
            productos = productos.map(p => p.id === producto.id ? producto : p);
        } else {
            producto.id = Storage.generateId();
            producto.fechaCreacion = new Date().toLocaleString();
            productos.push(producto);

            MovimientoModule.registrar(producto.id, "entrada", producto.stock);
        }

        Storage.set(KEY, productos);
        render();
        renderEmpleado();
        EstadisticaModule.render();
    }

    function eliminar(id) {
        let productos = Storage.get(KEY);
        productos = productos.filter(p => p.id !== id);
        Storage.set(KEY, productos);
        render();
        renderEmpleado();
    }

    function editar(id) {

        const producto = Storage.get(KEY).find(p => p.id === id);

        document.getElementById("productoId").value = producto.id;
        document.getElementById("nombre").value = producto.nombre;
        document.getElementById("categoria").value = producto.categoria;
        document.getElementById("precio").value = producto.precio;
        document.getElementById("stock").value = producto.stock;
        document.getElementById("stockMinimo").value = producto.stockMinimo;
    }

    function actualizarStock(id, tipo, cantidad) {

        let productos = Storage.get(KEY);

        productos = productos.map(p => {

            if (p.id === id) {

                if (tipo === "entrada") {
                    p.stock += cantidad;
                }

                if (tipo === "salida") {

                    if (p.stock < cantidad) {
                        alert("Stock insuficiente");
                        return p;
                    }

                    p.stock -= cantidad;
                }

                MovimientoModule.registrar(id, tipo, cantidad);
            }

            return p;
        });

        Storage.set(KEY, productos);
        render();
        renderEmpleado();
        EstadisticaModule.render();
    }

    function render() {

        const tabla = document.getElementById("tablaProductos");
        if (!tabla) return;

        tabla.innerHTML = "";

        Storage.get(KEY).forEach(p => {

            const bajoStock = p.stock <= p.stockMinimo ? "style='color:red'" : "";

            tabla.innerHTML += `
                <tr ${bajoStock}>
                    <td>${p.nombre}</td>
                    <td>${p.categoria}</td>
                    <td>$${p.precio}</td>
                    <td>${p.stock}</td>
                    <td>${p.stockMinimo}</td>
                    <td>
                        <button onclick="ProductoModule.editar('${p.id}')">Editar</button>
                        <button onclick="ProductoModule.eliminar('${p.id}')">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    }

    function renderEmpleado() {

        const tabla = document.getElementById("tablaInventarioEmpleado");
        const select = document.getElementById("productoMovimiento");

        if (!tabla || !select) return;

        tabla.innerHTML = "";
        select.innerHTML = "";

        Storage.get(KEY).forEach(p => {

            tabla.innerHTML += `
                <tr>
                    <td>${p.nombre}</td>
                    <td>${p.stock}</td>
                </tr>
            `;

            select.innerHTML += `
                <option value="${p.id}">${p.nombre}</option>
            `;
        });
    }

    return { guardar, eliminar, editar, render, actualizarStock, renderEmpleado };

})();
