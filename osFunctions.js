import os from "node:os";
import formatSecondsInDate from "./formatSecondsInDate.js";

function getPlatform() {
  return os.platform();
}

function getArch() {
  return os.arch();
}

function getCpu() {
  const cpu = os.cpus();
  return cpu[0].model;
}

function getSystemOperationTime() {
  return formatSecondsInDate(os.uptime());
}

function getMemoryInUse() {
  return os.freemem();
}

function getTotalMemory() {
  return os.totalmem();
}

function getFreeMemory() {
  const memInUse = getMemoryInUse();
  const totMemInSys = getTotalMemory();

  return (memInUse / totMemInSys) * 100;
}

export { getPlatform, getArch, getCpu, getSystemOperationTime, getFreeMemory };
