"use client";

import DonutChart from "@/src/components/ui/charts/DonutChart";
import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import { useGetTotalLiabilities, useGetTopLiabilities } from "@/src/hooks/liabilities/useLiabilities";
import { useGetNetworth } from "@/src/hooks/networth/useNetworth";
import { LiabilityLargestResponse } from "@/src/interfaces/liability/liabilityTypes";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import { useBaseCurrencyStore } from "@/src/zustand/store/base-currency-store";
import { HandCoins, ListChecks, Percent, Wallet, type LucideIcon } from "lucide-react";

const LiabilitiesAnalyticsView = () => {
  const currency = useBaseCurrencyStore((state) => state.baseCurrency);
  const { data: totals, isLoading: totalsLoading, isError: totalsError } = useGetTotalLiabilities();
  const { data: top, isLoading: topLoading, isError: topError } = useGetTopLiabilities();
  const { data: networthData, isLoading: networthLoading, isError: networthError } = useGetNetworth();

  const topLiabilities = Array.isArray(top) ? top : [];
  const hasTopError = topError || (!topLoading && top !== undefined && !Array.isArray(top));
  const selectedTotals = totals?.find((item) => item.currency === currency);
  const selectedNetworth = networthData?.find((item) => item.currency === currency);
  const totalOutstanding = selectedTotals?.total ?? 0;
  const totalAssets = selectedNetworth?.totalAssets ?? 0;
  const networth = selectedNetworth?.netWorth ?? 0;
  const debtToAssetRatio = totalAssets > 0 ? (totalOutstanding / totalAssets) * 100 : 0;
  const compositionData = topLiabilities.map((item) => ({ name: item.name, total: item.total }));
  const topLiabilitiesTotal = compositionData.reduce((sum, item) => sum + item.total, 0);

  if (totalOutstanding > topLiabilitiesTotal) {
    compositionData.push({ name: "Other liabilities", total: totalOutstanding - topLiabilitiesTotal });
  }

  const kpis: {
    label: string;
    value: string;
    icon: LucideIcon;
    iconColor: string;
    iconBackground: string;
    isLoading: boolean;
    isError: boolean;
  }[] = [
    {
      label: "Total outstanding",
      value: `${currency} ${formatFinancialNumber(totalOutstanding)}`,
      icon: HandCoins,
      iconColor: "text-red-500",
      iconBackground: "bg-red-100",
      isLoading: totalsLoading,
      isError: totalsError,
    },
    {
      label: "Net worth",
      value: `${currency} ${formatFinancialNumber(networth)}`,
      icon: Wallet,
      iconColor: "text-purple-500",
      iconBackground: "bg-purple-100",
      isLoading: networthLoading,
      isError: networthError,
    },
    {
      label: "Total liabilities",
      value: (selectedTotals?.count ?? 0).toLocaleString("en-US"),
      icon: ListChecks,
      iconColor: "text-blue-500",
      iconBackground: "bg-blue-100",
      isLoading: totalsLoading,
      isError: totalsError,
    },
    {
      label: "Debt-to-asset ratio",
      value: `${formatFinancialNumber(debtToAssetRatio)}%`,
      icon: Percent,
      iconColor: "text-orange-500",
      iconBackground: "bg-orange-100",
      isLoading: totalsLoading || networthLoading,
      isError: totalsError || networthError,
    },
  ];

  return (
    <section className="min-h-screen bg-gray-100 px-4 py-10 sm:px-8 lg:px-20">
      <div className="flex flex-col gap-y-5">
        <header>
          <h1 className="text-xl font-medium">Liability Analytics</h1>
          <p className="mt-2 text-sm text-gray-600">An overview of your outstanding liabilities and net position.</p>
        </header>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map(({ label, value, icon: Icon, iconColor, iconBackground, isLoading, isError }) => (
            <article key={label} className="w-full cursor-default rounded-lg bg-white px-5 py-4 shadow transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between gap-x-3">
                <span className="text-xs text-gray-700">{label}</span>
                <div className={`${iconBackground} ${iconColor} rounded-lg p-2`}>
                  <Icon size={15} />
                </div>
              </div>
              <div className="my-3 text-base font-medium">
                {isLoading ? (
                  <div className="h-7 w-40 animate-pulse rounded-lg bg-gray-200" />
                ) : isError ? (
                  <span className="text-sm text-red-600">Unavailable</span>
                ) : (
                  value
                )}
              </div>
            </article>
          ))}
        </section>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <section className="min-w-0 cursor-default rounded-lg bg-white p-4 shadow">
            <div className="mb-3 border-b pb-2">
              <h2 className="text-sm font-medium">Liability composition</h2>
              <span className="text-xs text-gray-700">Share of total outstanding balance</span>
            </div>
            <div className="relative flex min-h-69 flex-col gap-y-2 divide-y text-sm">
              {hasTopError || totalsError ? (
                <p role="alert" className="flex h-full items-center justify-center text-sm text-red-600">
                  Could not load liability composition.
                </p>
              ) : topLoading || totalsLoading ? (
                <FullScreenLoadingSpinner />
              ) : compositionData.length > 0 ? (
                <DonutChart
                  data={compositionData}
                  labelKey="name"
                  valueKey="total"
                  centerLabel={`Total (${currency})`}
                  centerValue={totalOutstanding}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p>Nothing to show yet.</p>
                </div>
              )}
            </div>
          </section>

          <section className="min-w-0 cursor-default rounded-lg bg-white p-4 shadow">
            <div className="mb-3 border-b pb-2">
              <h2 className="text-sm font-medium">Top liabilities</h2>
              <span className="text-xs text-gray-700">Liabilities with the highest outstanding balance</span>
            </div>
            <div className="relative flex min-h-69 flex-col gap-y-2 divide-y text-sm">
              {hasTopError ? (
                <p role="alert" className="flex h-full items-center justify-center text-sm text-red-600">
                  Could not load top liabilities.
                </p>
              ) : topLoading ? (
                <FullScreenLoadingSpinner />
              ) : topLiabilities.length > 0 ? (
                topLiabilities.map((item: LiabilityLargestResponse, index) => (
                  <div key={`${item.name}-${index}`} className="pb-2">
                    <div className="flex items-center justify-between gap-x-3">
                      <p className="capitalize">{item.name}</p>
                      <p className="whitespace-nowrap">{currency} {formatFinancialNumber(item.total)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p>Nothing to show yet.</p>
                </div>
              )}
            </div>
          </section>

          <section className="min-w-0 cursor-default rounded-lg bg-white p-4 shadow">
            <div className="mb-3 border-b pb-2">
              <h2 className="text-sm font-medium">Net position</h2>
              <span className="text-xs text-gray-700">Assets less outstanding liabilities</span>
            </div>
            <div className="relative flex min-h-69 flex-col gap-y-2 divide-y text-sm">
              {networthError || totalsError ? (
                <p role="alert" className="flex h-full items-center justify-center text-sm text-red-600">
                  Could not load your net position.
                </p>
              ) : networthLoading || totalsLoading ? (
                <FullScreenLoadingSpinner />
              ) : (
                <>
                  <div className="flex items-center justify-between gap-x-3 pb-2">
                    <p>Total assets</p>
                    <p className="whitespace-nowrap">{currency} {formatFinancialNumber(totalAssets)}</p>
                  </div>
                  <div className="flex items-center justify-between gap-x-3 pb-2">
                    <p>Total liabilities</p>
                    <p className="whitespace-nowrap">{currency} {formatFinancialNumber(totalOutstanding)}</p>
                  </div>
                  <div className="flex items-center justify-between gap-x-3 pb-2">
                    <p>Total net worth</p>
                    <p className="whitespace-nowrap font-medium">{currency} {formatFinancialNumber(networth)}</p>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};

export default LiabilitiesAnalyticsView;
