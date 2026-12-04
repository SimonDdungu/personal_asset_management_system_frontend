"use client"
import { useGetAssetsAverage, useGetTotalAssetCount } from '@/src/hooks/assets/useAssets'
import { useGetTotalAssetWorth, useGetTotalFinancialAssetValue, useGetTotalPhysicalAssetValue } from '@/src/hooks/dashboard/useDashboard'
import { useGetTotalLiabilities } from '@/src/hooks/liabilities/useLiabilities'
import { LiabilitySummaryResponse } from '@/src/interfaces/liability/liabilityTypes'
import { Total_Average_Type } from '@/src/shared/types/total-average-type'
import { Total_Networth_Type } from '@/src/shared/types/total-networth-type'
import { useBaseCurrencyStore } from '@/src/zustand/store/base-currency-store'
import CategoriesCount from './components/CategoriesCount'
import KPICards from './components/KPICards'
import LargestAssets from './components/LargestAssets '
import NetworthBreakdownChart from './components/NetworthBreakDownChart'
import TopAssetCategories from './components/TopAssetCategories'
import WelcomeUser from './components/WelcomeUser'
import DummyTrendChart from './data/DummyTrendChart'
import { useGetNetworth, useGetNetworthMonthlyTrend } from '@/src/hooks/networth/useNetworth'
import { NetworthResponse } from '@/src/interfaces/networth/networthTypes'
import MonthlyTrendChart from './data/DummyTrendChart'
import { PortfolioMonthlyTrends } from '@/src/interfaces/metrics/metricsTypes'

const Dashboard = () => {
      const seletedBaseCurrency = useBaseCurrencyStore((state) => state.baseCurrency)
  
      const { data: totalNetworthData, isLoading: totalNetworthLoading, isError: isTotalNetworthError} = useGetNetworth();
      const { data: totalNetworthTrend, isLoading: totalNetworthTrendLoading, isError: isTotalNetworthTrendError} = useGetNetworthMonthlyTrend({currency: seletedBaseCurrency, year: new Date().getFullYear()});
      const { data: totalPhysicalValue, isLoading: totalPhysicalLoading, isError: isTotalPhysicalError} = useGetTotalPhysicalAssetValue();
      const { data: totalFinancialValue, isLoading: totalFinancialLoading, isError: isTotalFinancialError} = useGetTotalFinancialAssetValue();
      const { data: totalAssetCount, isLoading: totalAsssetCountLoading, isError: isTotalAssetCountError} = useGetTotalAssetCount();
      const { data: totalAssetAverage, isLoading: totalAssetAverageLoading, isError: isTotalAssetAverageError} = useGetAssetsAverage();
      const { data: totalLiabilities, isLoading: totalLiabilitiesLoading, isError: isTotalLiabilitiesError} = useGetTotalLiabilities();

      console.log("totalNetworthData", totalNetworthData)

  
      const selectedNetworth: NetworthResponse | undefined = totalNetworthData?.find((item: NetworthResponse) => item.currency === seletedBaseCurrency)
      const selectedPhysicalValue: Total_Networth_Type = totalPhysicalValue?.find((item: Total_Networth_Type) => item.currency === seletedBaseCurrency)
      const selectedFinancialValue: Total_Networth_Type = totalFinancialValue?.find((item: Total_Networth_Type) => item.currency === seletedBaseCurrency)
      const selectedAverageValue: Total_Average_Type = totalAssetAverage?.find((item: Total_Average_Type) => item.currency === seletedBaseCurrency)
      const selectedTotalLiabilities: LiabilitySummaryResponse | undefined = totalLiabilities?.find((item: LiabilitySummaryResponse) => item.currency === seletedBaseCurrency)
      const selectedNetworthTrend: PortfolioMonthlyTrends | undefined = totalNetworthTrend?.find((item: PortfolioMonthlyTrends) => item.currency === seletedBaseCurrency)
  
      const networth = selectedNetworth?.netWorth ?? 0
      const physicalValue = selectedPhysicalValue?.total ?? 0
      const financialValue = selectedFinancialValue?.total ?? 0
      const averageValue = selectedAverageValue?.average ?? 0
      const liabilitiesValue = selectedTotalLiabilities?.total ?? 0
      const monthlyTrendData = selectedNetworthTrend?.monthlyValues ?? []

      console.log("monthlyTrendData", totalNetworthTrend)

  const networthBreakdownData =[
    {type: "Physical Assets", value: physicalValue},
    {type: "Financial Assets", value: financialValue}
  ]



  return (
    <div className='px-20 pt-10 pb-20 bg-gray-100'>
        <div className='flex flex-col gap-y-5'>
            <WelcomeUser />
            <KPICards networth={networth} physicalValue={physicalValue} financialValue={financialValue} averageValue={averageValue} totalLiabilities={liabilitiesValue} isTotalLiabilitiesLoading={totalLiabilitiesLoading}  isAverageLoading={ totalAssetAverageLoading} isNetworthLoading={totalNetworthLoading} isFinancialLoading={totalFinancialLoading} isPhysicalLoading={totalPhysicalLoading}/>

            <div className='flex flex-row gap-x-3 min-h-100 text-sm'>
              <div className='w-100 flex-1 bg-white rounded-lg shadow items-center justify-center p-5'>
                <h1 className='font-medium text-xl mb-2'>Networth Trend Performance</h1>
                <p className='text-gray-700 text-xs mb-5'>Value growth over time</p>
                <MonthlyTrendChart data={monthlyTrendData} currency={seletedBaseCurrency} />
                {/* Yearly line chart of total networth */}
                </div>
              <NetworthBreakdownChart data={networthBreakdownData} isLoading={totalPhysicalLoading || totalFinancialLoading} assetCount={totalAssetCount ?? 0}/>
            </div>
            <div className='grid grid-cols-3 gap-x-5'>
              <TopAssetCategories />
              <LargestAssets />
              <CategoriesCount />
            </div>
        </div>
    </div>
  )
}

export default Dashboard