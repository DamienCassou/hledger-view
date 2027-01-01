export default function AccountBalance({ balances }) {
  console.log(balances);

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Period</th>
          <th scope="col">Amount</th>
        </tr>
      </thead>
      <tbody>
        {balances.map(({ periodStart, amount }) => (
          <tr key={periodStart}>
            {/* shortcut: YYYY-MM only suits monthly balances, revisit when adding other periodicities */}
            <td>{periodStart.slice(0, 7)}</td>
            <td>{amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
