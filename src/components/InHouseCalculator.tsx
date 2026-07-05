"use client";

import { useMemo, useState } from "react";
import { formatAud } from "@/lib/pricing";

const IT_SALARY_BASE = 95000;
const ON_COSTS = 0.28;
const TOOLING_PER_USER_MONTHLY = 45;
const MANAGED_COMPLETE_PUPM = 149;

export function InHouseCalculator() {
  const [users, setUsers] = useState(20);

  const result = useMemo(() => {
    const inHouseSalary = IT_SALARY_BASE * (1 + ON_COSTS);
    const inHouseTooling = users * TOOLING_PER_USER_MONTHLY * 12;
    const inHouseAnnual = inHouseSalary + inHouseTooling;
    const managedAnnual = users * MANAGED_COMPLETE_PUPM * 12;
    return {
      inHouseMonthly: inHouseAnnual / 12,
      managedMonthly: managedAnnual / 12,
      savingMonthly: (inHouseAnnual - managedAnnual) / 12,
    };
  }, [users]);

  return (
    <div className="rounded-2xl border border-ink-100 bg-ink-50 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-ink-950">Run your own numbers</h3>
      <label className="mt-4 block text-sm font-semibold text-ink-900" htmlFor="ih-users">
        Team size: <span className="text-horizon-700">{users} users</span>
      </label>
      <input
        id="ih-users"
        type="range"
        min={5}
        max={60}
        value={users}
        onChange={(e) => setUsers(Number(e.target.value))}
        className="mt-2 w-full accent-horizon-600"
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-ink-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
            In-house IT person
          </p>
          <p className="mt-1 text-2xl font-bold text-ink-950">
            {formatAud(Math.round(result.inHouseMonthly))}
          </p>
          <p className="text-xs text-ink-500">
            per month: ~{formatAud(IT_SALARY_BASE)} salary + {Math.round(ON_COSTS * 100)}% on-costs + tooling
          </p>
        </div>
        <div className="rounded-xl border border-horizon-300 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-horizon-700">
            Managed Complete
          </p>
          <p className="mt-1 text-2xl font-bold text-ink-950">
            {formatAud(Math.round(result.managedMonthly))}
          </p>
          <p className="text-xs text-ink-500">
            per month ex GST at {formatAud(MANAGED_COMPLETE_PUPM)}/user, tooling included
          </p>
        </div>
        <div className="rounded-xl border border-green-300 bg-green-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
            Difference
          </p>
          <p className="mt-1 text-2xl font-bold text-green-800">
            {result.savingMonthly >= 0
              ? `${formatAud(Math.round(result.savingMonthly))} saved`
              : `${formatAud(Math.round(-result.savingMonthly))} extra`}
          </p>
          <p className="text-xs text-green-700">
            per month, before counting leave cover, turnover, and 24/7 monitoring
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs text-ink-500">
        Assumptions shown transparently: one IT generalist at {formatAud(IT_SALARY_BASE)} base
        (Melbourne market mid-range), 28% superannuation and on-costs, and{" "}
        {formatAud(TOOLING_PER_USER_MONTHLY)} per user per month for the security and
        management tooling they would still need to buy. Adjust for your reality.
      </p>
    </div>
  );
}
