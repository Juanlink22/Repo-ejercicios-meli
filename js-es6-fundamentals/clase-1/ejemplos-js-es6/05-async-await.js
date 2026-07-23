// ============================================================
// TEMA 5: ASYNC/AWAIT - Promises y llamadas asíncronas
// ============================================================

// ------------------------------------------------------------
// Función base: simula una llamada a una API con Promise + setTimeout
// ------------------------------------------------------------
function obtenerUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("id inválido"));
      } else {
        resolve({ id, nombre: `Usuario ${id}` });
      }
    }, 500);
  });
}

function obtenerPedidos(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([`Pedido A del usuario ${id}`, `Pedido B del usuario ${id}`]);
    }, 500);
  });
}

// Orquestamos todo dentro de una función async para controlar el orden
// en que se van mostrando los bloques (fines didácticos).
async function main() {
  // ------------------------------------------------------------
  // 1. Forma antigua: .then() / .catch()
  // ------------------------------------------------------------
  console.log("--- 1. Forma antigua: .then()/.catch() ---");
  await new Promise((resolve) => {
    obtenerUsuario(1)
      .then((usuario) => {
        console.log("Resultado con .then():", usuario);
      })
      .catch((error) => {
        console.log("Error capturado con .catch():", error.message);
      })
      .finally(() => resolve());
  });

  // ------------------------------------------------------------
  // 2. Forma moderna: async/await + try/catch
  // ------------------------------------------------------------
  console.log("\n--- 2. Forma moderna: async/await + try/catch ---");
  try {
    const usuario = await obtenerUsuario(2);
    console.log("Resultado con await:", usuario);
  } catch (error) {
    console.log("Error capturado con try/catch:", error.message);
  }

  // Mismo código, pero mostrando cómo se captura el error con await
  console.log("\n--- 2b. async/await + try/catch, caso con error ---");
  try {
    const usuarioInvalido = await obtenerUsuario(-1);
    console.log("Resultado con await:", usuarioInvalido);
  } catch (error) {
    console.log("Error capturado con try/catch:", error.message);
  }

  // ------------------------------------------------------------
  // 3. Promise.all(): ejecutar dos "llamadas" en paralelo
  // ------------------------------------------------------------
  // Sin Promise.all tendríamos que esperar una llamada y luego la otra
  // (1000ms en total). Con Promise.all, ambas arrancan al mismo tiempo
  // y esperamos a que las dos terminen (500ms en total).
  console.log("\n--- 3. Promise.all(): llamadas en paralelo ---");
  const inicio = Date.now();
  const [usuario, pedidos] = await Promise.all([obtenerUsuario(3), obtenerPedidos(3)]);
  const duracion = Date.now() - inicio;
  console.log("Resultado usuario (Promise.all):", usuario);
  console.log("Resultado pedidos (Promise.all):", pedidos);
  console.log("Tiempo total aproximado (ms):", duracion, "-> ambas llamadas corrieron en paralelo");
}

main();
