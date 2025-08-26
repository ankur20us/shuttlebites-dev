import React from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp,
  Menu,
  Settings,
  Plus,
  BarChart3
} from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { mockMenuItems, mockReviews, mockEvents } from "../mock";

const AdminDashboard = () => {
  // Mock dashboard statistics
  const stats = [
    {
      title: "Total Orders Today",
      value: "42",
      change: "+12%",
      icon: ShoppingBag,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Revenue Today",
      value: "₹8,540",
      change: "+8%",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Menu Items",
      value: mockMenuItems.length.toString(),
      change: "Active",
      icon: Menu,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Customer Reviews",
      value: mockReviews.length.toString(),
      change: "4.8★ avg",
      icon: Users,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const recentOrders = [
    { id: "ORD001", customer: "Priya Sharma", items: "2 items", total: "₹400", status: "Preparing" },
    { id: "ORD002", customer: "Rahul Verma", items: "1 item", total: "₹280", status: "Delivered" },
    { id: "ORD003", customer: "Ananya Singh", items: "3 items", total: "₹650", status: "Out for Delivery" },
    { id: "ORD004", customer: "Arjun Patel", items: "1 item", total: "₹180", status: "Preparing" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-text-base">Dashboard</h1>
            <p className="text-text-subtle-light">
              Welcome to ShuttleBites Admin Panel
            </p>
          </div>
          <div className="flex space-x-3">
            <Button asChild>
              <Link to="/admin/menu" className="flex items-center space-x-2">
                <Plus size={16} />
                <span>Add Menu Item</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-text-subtle-light">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-text-base mt-2">
                      {stat.value}
                    </p>
                    <p className={`text-sm mt-1 ${
                      stat.change.includes('+') ? 'text-green-600' : 'text-text-subtle-light'
                    }`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text-base mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button asChild variant="outline" className="h-20">
              <Link to="/admin/menu" className="flex flex-col items-center space-y-2">
                <Menu size={24} />
                <span>Manage Menu</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20">
              <Link to="/admin/settings" className="flex flex-col items-center space-y-2">
                <Settings size={24} />
                <span>Cafe Settings</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20">
              <div className="flex flex-col items-center space-y-2">
                <BarChart3 size={24} />
                <span>View Reports</span>
              </div>
            </Button>
          </div>
        </Card>

        {/* Recent Orders */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text-base mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-text-subtle-light">Order ID</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle-light">Customer</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle-light">Items</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle-light">Total</th>
                  <th className="text-left py-3 px-4 font-medium text-text-subtle-light">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-text-base">{order.id}</td>
                    <td className="py-3 px-4 text-text-base">{order.customer}</td>
                    <td className="py-3 px-4 text-text-subtle-light">{order.items}</td>
                    <td className="py-3 px-4 font-medium text-text-base">{order.total}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.status === 'Delivered' 
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'Preparing'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;