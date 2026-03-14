const MovimientoModule = (() => {

    const KEY = "movimientos";

    function registrar(productoId, tipo, cantidad) {

        const movimientos = Storage.get(KEY);

        movimientos.push({
            id: Storage.generateId(),
            productoId,
            tipo,
            cantidad,
            fecha: new Date().toLocaleString()
        });

        Storage.set(KEY, movimientos);
        render();
    }

    function render() {

        const tabla = document.getElementById("tablaMovimientos");
        if (!tabla) return;

        tabla.innerHTML = "";

        const productos = Storage.get("productos");

        Storage.get(KEY).forEach(m => {

            const producto = productos.find(p => p.id === m.productoId);

            tabla.innerHTML += `
                <tr>
                    <td>${producto ? producto.nombre : "Eliminado"}</td>
                    <td>${m.tipo}</td>
                    <td>${m.cantidad}</td>
                    <td>${m.fecha}</td>
                </tr>
            `;
        });
    }

    return { registrar, render };

})();
