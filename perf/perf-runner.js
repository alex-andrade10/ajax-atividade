(async function perfRunner() {
  async function testFetch(url) {
    const inicio = performance.now();
    await fetch(url);
    const fim = performance.now();
    return fim - inicio;
  }

  async function testXHR(url) {
    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      const inicio = performance.now();
      xhr.open("GET", url);
      xhr.onload = () => {
        const fim = performance.now();
        resolve(fim - inicio);
      };
      xhr.send();
    });
  }

  async function runTests(label, fn, n = 10) {
    const tempos = [];
    for (let i = 0; i < n; i++) tempos.push(await fn("data/data.json"));
    const media = tempos.reduce((a, b) => a + b, 0) / tempos.length;
    const desvio = Math.sqrt(
      tempos.map(t => Math.pow(t - media, 2)).reduce((a, b) => a + b, 0) / tempos.length
    );
    console.table({ método: label, média_ms: media.toFixed(2), desvio_ms: desvio.toFixed(2) });
  }

  await runTests("fetch", testFetch);
  await runTests("XHR", testXHR);
})();
