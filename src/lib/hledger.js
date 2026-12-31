import { promisify } from "node:util";
import { execFile } from "node:child_process";
const execFileAsync = promisify(execFile);

export async function getAccounts() {
  const { stdout } = await execFileAsync("hledger", ["accounts"], {
    encoding: "utf-8",
  });

  return stdout.split("\n").filter((line) => line.trim() !== "");
}

export async function getBalances(account, periodicity) {
  const { stdout } = await execFileAsync(
    "hledger",
    ["balance", account, `--${periodicity}`, "--output-format=json"],
    { encoding: "utf-8" },
  );

  const { prRows } = JSON.parse(stdout);
  const prrAmounts = prRows[0].prrAmounts;

  const result = prrAmounts.map((prrAmount) => ({
    amount: prrAmount[0].aquantity.floatingPoint,
  }));

  return result;
}
