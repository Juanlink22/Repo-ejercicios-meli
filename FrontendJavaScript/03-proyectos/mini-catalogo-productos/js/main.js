const salida = document.querySelector("#salida");

async function ejecutarPruebas() {
  const productoNuevo = {
    id: 4,
    nombre: "Audifonos",
    precio: 150000,
    stock: 3
  };

  try {
    const productosConNuevo = agregarProducto(productos, productoNuevo);
    const primerProductoFormateado = formatearProducto(productos[0]);
    const disponibles = obtenerDisponibles(productosConNuevo);
    const valorInventario = calcularValorInventario(productosConNuevo);
    const nombres = obtenerNombres(productosConNuevo);
    const productosApi = await simularFetchProductos();

    const resultado = {
      productosOriginales: productos,
      productosConNuevo,
      primerProductoFormateado,
      disponibles,
      valorInventario,
      nombres,
      productosApi
    };

    console.log(resultado);
    salida.textContent = JSON.stringify(resultado, null, 2);
  } catch (error) {
    console.error(error);
    salida.textContent = "Hay un error en algun reto. Revisa la consola.";
  }
}

ejecutarPruebas();
