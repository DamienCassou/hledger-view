import { getAccounts, getBalances } from "../../lib/hledger";
import AccountList from "../../components/AccountList";
import StandardChart from "../../components/reactCharts/StandardChart";

export default async function MainPage({ searchParams }) {
  const { account } = await searchParams;
  const accounts = await getAccounts();
  const selectedAccount = accounts.includes(account) ? account : undefined;

  return (
    <div>
      <AccountList accounts={accounts} selectedAccount={selectedAccount} />
      {selectedAccount && (
        <StandardChart
          name="monthlyTotal"
          data={await getBalances(selectedAccount, "monthly")}
          showLabel={true}
          accountName={selectedAccount}
        />
      )}
    </div>
  );
}
