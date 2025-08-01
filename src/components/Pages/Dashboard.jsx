import React, { useEffect, useState } from "react";
import SemiCircleProgress from "../reusableComponents/SemiCircularProgressBar";
import { useAuthData } from "../../hooks/useAuthData";
import { getTransactionsRatePerMinute } from "../../api/dashboardApi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import moment from "moment";
import DashboardCard from "../reusableComponents/cards/DashboardCard";

const Dashboard = () => {
  const { data, id, token } = useAuthData();
  const [dashboardData, setDashboardData] = useState([]);
  const [err, setErr] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cardData, setCardData] = useState(null);

  useEffect(() => {
    if (!token && !id) return;
    const getDashboardData = async () => {
      try {
        setIsLoading(true);
        const response = await getTransactionsRatePerMinute(id, token);
        if (response.success) {
          const formattedResponse = response.data.map((item) => ({
            ...item,
            time: moment(item.time).format("HH:mm"),
          }));
          setDashboardData(formattedResponse);
          setCardData(response.meta);
          setErr("");
        }
      } catch (error) {
        console.error(
          "Error getting data:",
          error.response?.data || error.message
        );
        setErr("Failed to get dashboard data. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    getDashboardData();
  }, []);

  // useEffect(()=>{
  //   setCardData()
  // },[cardData])

  console.log("THIS IS META", cardData);

  return (
    <div className="outer flex flex-col gap-4">
      <div className="w-full h-[30vh] dark:bg-gray-900 mt-2 border rounded px-2 py-4">
        <h3>Transactions per Minute by Status (Latest 50-or-Last Hour)</h3>
        <ResponsiveContainer>
          <LineChart width={600} height={400} data={dashboardData}>
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
            <XAxis dataKey="time" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="success"
              stroke="#4caf50"
              strokeWidth={2}
            />
            {/* <Line
              type="monotone"
              dataKey="failed"
              stroke="#f44336"
              strokeWidth={1}
            />
            <Line
              type="monotone"
              dataKey="init_pending"
              stroke="#ff9800"
              strokeWidth={1}
            /> */}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-4">
        <DashboardCard
          heading={"Successful"}
          count={cardData?.successCount}
          rate={cardData?.successRate}
          amount={cardData?.successAmount}
        />
        <DashboardCard heading={"Total Txn"} amount={cardData?.totalAmount} />
        <DashboardCard heading={"Failed"} amount={cardData?.failedAmount} />
        <DashboardCard heading={"Pending"} amount={cardData?.pendingAmount} />
      </div>
    </div>
  );
};

export default Dashboard;
