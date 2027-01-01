import { getAccounts, getBalances } from "../../lib/hledger";
import AccountBalance from "../../components/AccountBalance";
import AccountList from "../../components/AccountList";

export default async function MainPage({ searchParams }) {
  const { account } = await searchParams;
  const accounts = await getAccounts();
  const selectedAccount = accounts.includes(account) ? account : undefined;

  return (
    <div>
      <AccountList accounts={accounts} selectedAccount={selectedAccount} />
      {selectedAccount && (
        <AccountBalance
          balances={await getBalances(selectedAccount, "monthly")}
        />
      )}
    </div>
  );
}
