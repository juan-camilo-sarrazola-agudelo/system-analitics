export function runRegistro() {
  console.time('Tiempo de proceso');

  const accesos = [
    { usuario: 'camilo', rol: 'admin', exito: true },
    { usuario: 'vanesa', rol: 'user', exito: false },
    { usuario: 'estiven', rol: 'user', exito: true },
  ];

  console.table(accesos);

  accesos.forEach(a => {
    console.count('Validaciones');
    if (a.exito) console.log(`Acceso OK: ${a.usuario}`);
    else console.warn(`Fallo acceso: ${a.usuario}`);
  });

  console.timeEnd('Tiempo de proceso');
}

// 👉 IMPORTANTE: llamar la función para que sí se ejecute
runRegistro();
