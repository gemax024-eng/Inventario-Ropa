document.addEventListener("DOMContentLoaded", () => {
    // 1. Inicializar la lógica de la tabla
    calcularYDarFormatoInventario();
    crearBarraBusqueda();
});

/**
 * Recorre la tabla para calcular el Stock Actual dinámicamente
 * y aplica alertas visuales si el stock es bajo.
 */
function calcularYDarFormatoInventario() {
    const filas = document.querySelectorAll("tbody tr");

    filas.forEach(fila => {
        // Obtenemos las celdas numéricas por su posición (índice basado en 0)
        const celdaPrecio     = fila.cells[6];
        const celdaStockInit  = fila.cells[7];
        const celdaEntradas   = fila.cells[8];
        const celdaSalidas    = fila.cells[9];
        const celdaStockAct   = fila.cells[10];

        // Convertir valores de texto a números
        const precio      = parseFloat(celdaPrecio.textContent);
        const stockInicial = parseInt(celdaStockInit.textContent) || 0;
        const entradas     = parseInt(celdaEntradas.textContent) || 0;
        const salidas      = parseInt(celdaSalidas.textContent) || 0;

        // Regla de negocio: Stock Actual = Inicial + Entradas - Salidas
        const stockActual = stockInicial + entradas - salidas;

        // Asignar el resultado calculado a la celda de Stock Actual
        celdaStockAct.textContent = stockActual;

        // Formatear el precio a dos decimales de manera limpia
        if (!isNaN(precio)) {
            celdaPrecio.textContent = precio.toFixed(2);
        }

        // --- Alerta de Stock Bajo ---
        // Si el stock actual es 20 o menos, aplicamos un estilo de advertencia
        if (stockActual <= 20) {
            celdaStockAct.style.color = "#e53e3e"; // Rojo de alerta
            celdaStockAct.style.backgroundColor = "#fff5f5"; // Fondo rosa sutil
            celdaStockAct.title = "Alerta: Stock crítico. Requiere reabastecimiento.";
        }
    });
}

/**
 * Crea e inyecta un input de búsqueda en el DOM para filtrar la tabla en tiempo real
 */
function crearBarraBusqueda() {
    const contenedorTabla = document.querySelector(".table-container");
    if (!contenedorTabla) return;

    // Crear el elemento input para la búsqueda
    const buscador = document.createElement("input");
    buscador.type = "text";
    buscador.placeholder = "🔍 Buscar accesorio por nombre, modelo o marca...";
    
    // Estilos rápidos para el buscador (puedes moverlos a tu CSS)
    buscador.style.width = "100%";
    buscador.style.maxWidth = "400px";
    buscador.style.padding = "10px 14px";
    buscador.style.marginBottom = "15px";
    buscador.style.border = "1px solid #cbd5e0";
    buscador.style.borderRadius = "6px";
    buscador.style.fontSize = "14px";
    buscador.style.outline = "none";

    // Insertar el buscador justo antes de la tabla
    contenedorTabla.parentNode.insertBefore(buscador, contenedorTabla);

    // Evento de escucha para filtrar mientras el usuario escribe
    buscador.addEventListener("keyup", (evento) => {
        const textoBusqueda = evento.target.value.toLowerCase();
        const filas = document.querySelectorAll("tbody tr");

        filas.forEach(fila => {
            // Evaluamos el contenido de las columnas de Producto, Modelo y Marca
            const producto = fila.cells[1].textContent.toLowerCase();
            const modelo   = fila.cells[2].textContent.toLowerCase();
            const marca    = fila.cells[5].textContent.toLowerCase();

            // Si coincide con alguna, se muestra; si no, se oculta
            if (producto.includes(textoBusqueda) || modelo.includes(textoBusqueda) || marca.includes(textoBusqueda)) {
                fila.style.display = "";
            } else {
                fila.style.display = "none";
            }
        });
    });
}