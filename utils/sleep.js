// sleep trasforma setTimeout in una Promise, così possiamo usarlo con await.
function sleep(ms) {
  // new Promise è un costrutto classico JS per modellare lavoro asincrono.
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = sleep;
