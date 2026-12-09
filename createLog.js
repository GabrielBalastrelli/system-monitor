import path from "node:path";
import fs from "node:fs";

function storeLog(fullPath, log) {
  fs.appendFile(fullPath, log, "utf-8", function (err) {
    if (err) {
      console.log("Erro ao gravar o arquvio" + err.code);
      return;
    }

    console.log("Log gravado com sucesso.");
  });
}

export default function createLog(log) {
  const directoryName = "logs";
  const arquiveName = "log.txt";
  const dirname = import.meta.dirname;

  const fullPath = path.join(dirname, directoryName, arquiveName);

  const fullDirectory = path.join(dirname, directoryName);

  fs.stat(fullDirectory, function (err, stats) {
    if (err?.code === "ENOENT") {
      fs.mkdir(fullDirectory, { recursive: true }, function (err) {
        if (err) {
          console.log("Erro ao criar diretório." + err.message);
          return;
        }
        console.log("Diretório criado com sucesso!");

        storeLog(fullPath, log);
      });
    } else if (err) {
      console.log(`Ocorreu um erro ${err.message}`);
    } else if (stats.isDirectory()) {
      storeLog(fullPath, log);
    } else {
      console.log("logs existe, mas não é uma pasta");
    }
  });
}
