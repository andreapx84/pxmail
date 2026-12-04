exportar  predeterminado {
  async correo electrónico(mensaje: Mensaje, env: Env, ctx: Contexto de ejecución) {
    const destinatario = message.to.aCaso Inferior();
    const remitente = mensaje.desde;

    const Destinos base: cadena[] = [
      "lusibenav7938@yahoo.com",
      "sandragonza80@yahoo.com"
    ];

    dejar extraDestinos: cadena[] = [];
    intentar {
      const Valor kv = await env.CORREO ELECTRÓNICO_RUTAS.get(destinatario);
      si (Valor kv) {
        extraDestinos = JSON.parse(Valor kv);
        consola.registro(`Alias específico: ${destinatario} -> ${extraDestinos.longitud} destinos extra`);
      }
    } atrapar (error) {
      consola.error(`Error KV párr ${destinatario}:`, (error como Error).mensaje);
    }

    const todos los destinos = [...nuevo Set([...Destinos base, ...extraDestinos])];

    consola.registro(`Correo electrónico: ${remitente} -> ${destinatario}. Destinos totales: ${todos los destinos.longitud}`);

    const resultados = await Promesa.todo asentado(
      todos los destinos.mapa((dest) => mensaje.adelante(dest))
    );

    resultados.para cada uno((res, i) => {
      si (res.estatus === "cumplido") {
        consola.registro(`OK  ${destinatario} -> ${todos los destinos[i]}`);
      } else {
        consola.error(`ERR ${destinatario} -> ${todos los destinos[i]}: ${res.razón}`);
      }
    });
  }
};
