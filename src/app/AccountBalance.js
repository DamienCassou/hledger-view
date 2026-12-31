export default function AccountBalances({ balances }) {
  return (
    <ul>
      {balances.map((balance, index) => (
        <li key={index}>{balance.amount}</li>
      ))}
    </ul>
  );
}
