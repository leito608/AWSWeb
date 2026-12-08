import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseLotteryCsv } from "../lib/lottery.mjs";
import Dashboard from "./dashboard";

export default async function Home() {
  const csv = await readFile(path.join(process.cwd(), "lotto_history.csv"), "utf8");
  const draws = parseLotteryCsv(csv);
  return <Dashboard draws={draws} />;
}
