const CategoriaModule = (() => {

    const KEY = "categorias";

    function agregar(nombre) {
        if (!nombre.trim()) return;

        const categorias = Storage.get(KEY);

        categorias.push({
            id: Storage.generateId(),
            nombre
        });

        Storage.set(KEY, categorias);
        render();
    }

    function eliminar(id) {
        let categorias = Storage.get(KEY);
        categorias = categorias.filter(c => c.id !== id);
        Storage.set(KEY, categorias);
        render();
    }

    function render() {
        const lista = document.getElementById("listaCategorias");
        const select = document.getElementById("categoria");

        if (!lista || !select) return;

        lista.innerHTML = "";
        select.innerHTML = `<option value="">Seleccione categoría</option>`;

        Storage.get(KEY).forEach(c => {

            lista.innerHTML += `
                <li>
                    ${c.nombre}
                    <button onclick="CategoriaModule.eliminar('${c.id}')">X</button>
                </li>
            `;

            select.innerHTML += `
                <option value="${c.nombre}">${c.nombre}</option>
            `;
        });
    }

    return { agregar, eliminar, render };

})();
