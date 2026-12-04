exportar predeterminado {
  async correo electrónico(mensaje: Mensaje, env: Env, ctx: Contexto de ejecución) {
    const destino = mensaje.to.aCaso Inferior();
    const remitente = mensaje.desde;

    // Base de destinos: siempre se reenvía aquí (catch-all)
    const Destinos base: cadena[] = [
      "lusibenav7938@yahoo.com",
      "sandragonza80@yahoo.com"
    ];

    // Leer destinos adicionales desde KV
    dejar extraDestinos: cadena[] = [];
    intentar {
      const Valor kv = await env.CORREO ELECTRÓNICO_RUTAS.get(destino);
      si (Valor kv) {
        extraDestinos = JSON.parse(Valor kv);
        consola.registro(`Alias específico: ${destino} -> ${extraDestinos.longitud} destinos extra`);
      }
    } atrapar (error) {
      consola.error(`Error KV párr ${destino}:`, (error como Error).mensaje);
    }

    // Combinar base + extra (sin duplicados)
    const todos los destinos = [...nuevo Set([...Destinos base, ...extraDestinos])];

    consola.registro(`Correo electrónico: ${remitente} -> ${destino}. Destinos totales: ${todos los destinos.longitud}`);

    const resultantes = await Promesa.todo asentado(
      todos los destinos.mapa((dest) => mensaje.adelante(dest))
    );

    resultantes.para cada uno((res, i) => {
      si (res.estatus === "cumplido") {
        consola.registro(`OK  ${destino} -> ${todos los destinos[i]}`);
      } else {
        consola.error(`ERR ${destino} -> ${todos los destinos[i]}: ${res.razón}`);
      }
    });
  }
};
