"use client";

import { startTransition, useOptimistic } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function AccountList({ accounts, selectedAccount }) {
  const router = useRouter();
  const activeSection = useSelector((state) => state.myAccounts.activeSection);
  console.log(activeSection);

  // Shows the new choice immediately, while the server computes the balances.
  const [value, setValue] = useOptimistic(selectedAccount ?? "");

  function handleChange(event) {
    const account = event.target.value;
    startTransition(() => {
      setValue(account);
      router.push(`/?${new URLSearchParams({ account })}`);
    });
  }

  return (
    <select aria-label="Account" value={value} onChange={handleChange}>
      <option value="" disabled>
        Select an account
      </option>
      {accounts.map((account) => (
        <option key={account} value={account}>
          {account}
        </option>
      ))}
    </select>
  );
}
