import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Navbar from "@/components/layout/Navbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Download, Calendar as CalendarIcon, Package, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatIndianCurrency } from "@/utils/currency";

const salesData = [
  { name: 'Jan', sales: 12, revenue: 19200, month: 1 },
  { name: 'Feb', sales: 19, revenue: 30400, month: 2 },
  { name: 'Mar', sales: 3, revenue: 6400, month: 3 },
  { name: 'Apr', sales: 5, revenue: 12000, month: 4 },
  { name: 'May', sales: 2, revenue: 3200, month: 5 },
  { name: 'Jun', sales: 3, revenue: 4800, month: 6 },
];

const recentOrders = [
  { id: '#2812', artwork: 'Jaipur Blues', customer: "Rohan Sharma", date: '2023-11-01', amount: 360, status: 'Completed' },
  { id: '#2813', artwork: 'Ganges Serenity', customer: "Priya Patel", date: '2023-10-28', amount: 224, status: 'Completed' },
  { id: '#2814', artwork: 'Mumbai Pulse', customer: "Arjun Mehta", date: '2023-10-25', amount: 256, status: 'Completed' },
  { id: '#2815', artwork: 'Desert Mirage', customer: "Sneha Reddy", date: '2023-11-02', amount: 440, status: 'Processing' },
  { id: '#2816', artwork: 'Kathakali Dreams', customer: "Vijay Kumar", date: '2023-11-03', amount: 328, status: 'Shipped' },
];

const Sales = () => {
  const [startDate, setStartDate] = useState(new Date("2023-01-01"));
  const [endDate, setEndDate] = useState(new Date("2023-06-30"));
  const [filteredSalesData, setFilteredSalesData] = useState(salesData);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [artworksSold, setArtworksSold] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const startMonth = startDate.getMonth() + 1;
    const endMonth = endDate.getMonth() + 1;
    
    const filteredData = salesData.filter(item => item.month >= startMonth && item.month <= endMonth);
    setFilteredSalesData(filteredData);

    const newTotalRevenue = filteredData.reduce((acc, item) => acc + item.revenue, 0);
    setTotalRevenue(newTotalRevenue);

    const newArtworksSold = filteredData.reduce((acc, item) => acc + item.sales, 0);
    setArtworksSold(newArtworksSold);

  }, [startDate, endDate]);

  const handleExport = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Add Sales Data
    csvContent += "Sales Performance\n";
    csvContent += "Month,Artworks Sold,Revenue (INR)\n";
    filteredSalesData.forEach(item => {
      csvContent += `${item.name},${item.sales},${item.revenue}\n`;
    });
    
    csvContent += "\nRecent Orders\n";
    csvContent += "Order ID,Artwork,Customer,Date,Amount (INR),Status\n";
    recentOrders.forEach(order => {
      csvContent += `${order.id},${order.artwork},${order.customer},${order.date},${order.amount},${order.status}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sales_report.csv");
    document.body.appendChild(link); // Required for FF

    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="artist" />

      <main className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Your Sales Analytics
              </span>
            </h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <DatePicker
                  selected={startDate}
                  onChange={(date:Date) => setStartDate(date)}
                  selectsStart
                  startDate={startDate}
                  endDate={endDate}
                  className="bg-card text-foreground rounded-md p-2 w-28"
                  dateFormat="MMM yyyy"
                  showMonthYearPicker
                />
                <DatePicker
                  selected={endDate}
                  onChange={(date:Date) => setEndDate(date)}
                  selectsEnd
                  startDate={startDate}
                  endDate={endDate}
                  minDate={startDate}
                  className="bg-card text-foreground rounded-md p-2 w-28"
                  dateFormat="MMM yyyy"
                  showMonthYearPicker
                />
              </div>
              <Button variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <IndianRupee className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatIndianCurrency(totalRevenue)}</div>
                <p className="text-xs text-muted-foreground">Selected period</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Artworks Sold</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+{artworksSold}</div>
                <p className="text-xs text-muted-foreground">Selected period</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+8</div>
                <p className="text-xs text-muted-foreground">+12.1% from last month</p>
              </CardContent>
            </Card>
          </div>
          
          {/* Sales Chart */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Sales Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={filteredSalesData}>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `₹${(Number(value) / 1000)}k`} 
                    />
                    <Tooltip 
                      wrapperClassName="bg-card! text-foreground! border-border! rounded-md!" 
                      formatter={(value, name) => [name === 'Revenue (INR)' ? formatIndianCurrency(Number(value)) : value, name]}
                    />
                    <Legend />
                    <Bar dataKey="sales" fill="#8884d8" name="Artworks Sold" />
                    <Bar dataKey="revenue" fill="#82ca9d" name="Revenue (INR)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                    <tr>
                      <th scope="col" className="px-6 py-3">Order ID</th>
                      <th scope="col" className="px-6 py-3">Artwork</th>
                      <th scope="col" className="px-6 py-3">Customer</th>
                      <th scope="col" className="px-6 py-3">Date</th>
                      <th scope="col" className="px-6 py-3">Amount</th>
                      <th scope="col" className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border">
                        <td className="px-6 py-4 font-medium whitespace-nowrap">{order.id}</td>
                        <td className="px-6 py-4">{order.artwork}</td>
                        <td className="px-6 py-4">{order.customer}</td>
                        <td className="px-6 py-4">{order.date}</td>
                        <td className="px-6 py-4">{formatIndianCurrency(order.amount)}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${{
                              Completed: "bg-green-500/20 text-green-700",
                              Processing: "bg-yellow-500/20 text-yellow-700",
                              Shipped: "bg-blue-500/20 text-blue-700",
                              Cancelled: "bg-red-500/20 text-red-700",
                            }[order.status] || "bg-gray-500/20 text-gray-700"}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Sales;
