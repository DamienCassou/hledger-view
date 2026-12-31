import { getAccounts } from "../lib/hledger";
import AccountList from "./AccountList";

export default async function MainPage() {
  const accounts = await getAccounts();
  return <AccountList accounts={accounts} />;
}
