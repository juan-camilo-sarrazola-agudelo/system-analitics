import os from 'os';

export function runMonitor({ intervalMs = 2000, durationMs = 10000 } = {}) {
  function mostrar() {
    const info = {
      plataforma: os.platform(),
      cpus: os.cpus().length,
      libreMB: (os.freemem() / 1024 / 1024).toFixed(0),
      uptimeMin: (os.uptime() / 60).toFixed(1),
    };
    console.clear();
    console.log('System Monitor');
    console.table(info);
  }

  const id = setInterval(mostrar, intervalMs);

  setTimeout(() => {
    clearInterval(id);
    console.log('Monitor finalizado');
  }, durationMs);
}

// 👉 **IMPORTANTE: llamar la función**
runMonitor({
  intervalMs: 1000,   // actualiza cada 1 segundo
  durationMs: 8000    // dura 8 segundos
});
