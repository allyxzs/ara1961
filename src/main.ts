import { readFileSync, writeFileSync } from "node:fs";
import { plan, demoInput } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

const VERSION = "1.0.0";

function main(argv: string[]): void {
  const args: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--lang") {
      if (!["en", "pt", "es"].includes(argv[i + 1])) throw new Error("--lang must be en, pt or es");
      i++;
    } else args.push(argv[i]);
  }
  const [command, arg] = args;
  if (command === "--version" || command === "version") {
    console.log(`ara1961 ${VERSION}`);
  } else if (command === "demo") {
    console.log(JSON.stringify(plan(demoInput()), null, 2));
  } else if (command === "bento") {
    if (!arg) throw new Error("usage: ara1961 bento <file.json>");
    console.log(JSON.stringify(plan(JSON.parse(readFileSync(arg, "utf-8"))), null, 2));
  } else if (command === "grafico") {
    writeFileSync(arg || "assets/grafico.svg", graficoSVG());
  } else if (command === "serve") {
    serve();
  } else {
    throw new Error("usage: ara1961 demo|bento <file.json>|grafico [path]|serve|--version");
  }
}

try {
  main(process.argv.slice(2));
} catch (err: any) {
  console.error("error:", String(err.message || err));
  process.exit(1);
}
