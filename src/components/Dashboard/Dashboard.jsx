import Sidebar from "../SideBar/SideBar";
import DashboardCharts from "./components/DashboardCharts";
import StatCard from "./components/StatCard";
import StatsGrid from "./components/StatsGrid";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, Typography, Box } from "@mui/material";
import CompanyTable from "../ManageCompany/CompanyTable";
import EntityPerformance from "./components/EntityPerformance";


const Dashboard = () => {
    return (
        <div className="p-0 p-6" style={{margin:'0rem 3rem 0rem 5rem'}}>
            {/* <h1>Dashboard</h1> */}
           {/* <Sidebar/> */}
           <div>

           </div>
          <StatsGrid/>
          <DashboardCharts/>

           <EntityPerformance/>
        </div>
    );
};

export default Dashboard;
