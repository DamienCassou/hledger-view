import StandardChart from "./reactCharts/StandardChart";

export default function MainMonthlyTotal({ balances, account }) {
  return (
    <div>
      {balances.length > 0 && (
        <StandardChart
          name="monthlyTotal"
          data={balances}
          showLabel={true}
          accountName={account}
        />
      )}
    </div>
  );
}
