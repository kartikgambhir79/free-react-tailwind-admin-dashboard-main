import {
  BoltIcon,
  BoxIconLine,
  ListIcon,
  PieChartIcon,
} from "../../icons";
import Badge from "../ui/badge/Badge";


interface Metric {
  availableItems: number;
  monthSales: number;
  rentedItems: number;
  todaySales: number;
  totalItems: number
}

export default function EcommerceMetrics({ availableItems, monthSales, rentedItems, todaySales, totalItems }: Metric) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoxIconLine className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Total Inventory
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {totalItems}
            </h4>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <ListIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500  dark:text-gray-400">
              Available Inventory
            </span>
            <h4 className="mt-2 font-bold text-blue-700 text-title-sm dark:text-white/90">
              {availableItems}
            </h4>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoltIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Rental Items
            </span>
            <h4 className="mt-2 font-bold text-green-600 text-title-sm dark:text-white/90">
              {rentedItems}
            </h4>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <PieChartIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Monthly sales
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              &#8377;{monthSales}
            </h4>
          </div>
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Toady
            </span>
            <p>
              <Badge color="success">
                &#8377;{todaySales}
              </Badge>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
