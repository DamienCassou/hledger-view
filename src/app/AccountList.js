export default function AccountList({ accounts }) {
  return (
    <ul>
      {accounts.map((account) => (
        <li key={account}>{account}</li>
      ))}
    </ul>
  );
}
