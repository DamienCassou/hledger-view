import { EOL } from "node:os";
import { promisify } from "node:util";
import { execFile } from "node:child_process";
const execFileAsync = promisify(execFile);

export async function getAccounts() {
  const { stdout } = await executeHledgerCommand(["accounts"]);

  return stdout.split(EOL).filter((line) => line.trim() !== "");
}

export async function getBalances(account, periodicity) {
  // hledger queries are regexes: escape special characters in `account`
  const escapedAccount = account.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const query = `acct:^${escapedAccount}(:|$)`;

  const { stdout } = await executeHledgerCommand([
    "balance",
    query,
    `--${periodicity}`,
    "--output-format=json",
  ]);

  const { prDates, prTotals } = JSON.parse(stdout);

  // A period without any amount is an empty array.
  // shortcut: only reads the first commodity, extend if accounts mix several.
  const result = prTotals.prrAmounts.map((amounts, index) => ({
    periodStart: prDates[index][0].contents,
    amount: amounts[0]?.aquantity.floatingPoint ?? 0,
  }));

  return result;
}

function executeHledgerCommand(args) {
  // noinspection JSCheckFunctionSignatures
  return execFileAsync(
    process.env.HLEDGER_BINARY || "hledger",
    ["-f", process.env.LEDGER_FILE, ...args],
    {
      encoding: "utf-8",
    },
  );
}
