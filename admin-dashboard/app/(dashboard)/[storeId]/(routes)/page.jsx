import { getGraphRevenue } from "@/actions/get-graph-revenue";
import { getSalesCount } from "@/actions/getSalesCount";
import { getStockCount } from "@/actions/getStockCount";
import { getTotalRevenue } from "@/actions/getTotalRevenue";
import OverView from "@/components/overview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";

import { formatter } from "@/lib/utils";

import { CreditCard, DollarSign, Package2 } from "lucide-react";


const DashboardPage = async ({params}) => {


  const totalRevenue = () => getTotalRevenue(params.storeId);
  const totalSales = await getSalesCount(params.storeId);
  const stockCount = await getStockCount(params.storeId);
  const graphRevenue = await getGraphRevenue(params.storeId)
  return (


    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6 sm:p-6 lg:p-10">
        <Heading title={"Dashboard" } description={"Overview of your store"}/>
        <Separator/>
        <div className="grid gap-4 grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium ">
              Total Revenue
              </CardTitle>
            <DollarSign size={15} className="text-muted-foreground"/>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatter.format(totalRevenue)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium ">
              Total Sales
              </CardTitle>
            <CreditCard size={15} className="text-muted-foreground"/>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totalSales}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium ">
              Products in Stock
              </CardTitle>
            <Package2 size={15} className="text-muted-foreground"/>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stockCount}
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>
              Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverView data={graphRevenue}/>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage