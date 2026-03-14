const EstadisticaModule = (() => {

    function render() {

        const productos = Storage.get("productos");
        const movimientos = Storage.get("movimientos");

        const listaBajo = document.getElementById("productosBajoStock");
        const listaMas = document.getElementById("productosMasMovimientos");

        if (!listaBajo || !listaMas) return;

        listaBajo.innerHTML = "";
        listaMas.innerHTML = "";

        const bajoStock = productos.filter(p => p.stock <= p.stockMinimo);

        bajoStock.forEach(p => {
            listaBajo.innerHTML += `<li>${p.nombre}</li>`;
        });

        const conteo = {};

        movimientos.forEach(m => {
            conteo[m.productoId] = (conteo[m.productoId] || 0) + 1;
        });

        const ordenados = Object.entries(conteo)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3);

        ordenados.forEach(([id]) => {
            const prod = productos.find(p => p.id === id);
            if (prod) listaMas.innerHTML += `<li>${prod.nombre}</li>`;
        });
    }

    return { render };

})();
