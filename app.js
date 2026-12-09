import {
  getPlatform,
  getArch,
  getCpu,
  getSystemOperationTime,
  getFreeMemory,
} from "./osFunctions.js";

import createLog from "./createLog.js";

function assembleSystemInformartion() {
  try {
    const platform = getPlatform();
    const arch = getArch();
    const timeOperation = getSystemOperationTime().toLocaleString("pt-");
    const freeMemory = getFreeMemory();
    const cpu = getCpu();
    return {
      platform,
      arch,
      cpu,
      timeOperation,
      freeMemory,
    };
  } catch (err) {
    console.log(`ERROR => ${err.message}`);
  }
}
function formatData(data) {
  return `|---| Informações do Sistema Operacional |---|
      Sistema Operacional: ${data?.platform}
      Arquitetura: ${data?.arch}
      Tempo em Operação: ${data?.timeOperation}
      Memória Livre: ${data?.freeMemory.toFixed(2)} %
      Processador: ${data?.cpu}
      \n`;
}

setInterval(function () {
  const data = assembleSystemInformartion();
  const dataText = formatData(data);
  console.log(dataText);
  createLog(dataText);
}, 1000 * 2);
