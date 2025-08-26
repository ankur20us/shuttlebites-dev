import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, Home, Menu, Settings, BarChart3 } from "lucide-react";
import { Button } from "./ui/button";
import { useAdmin } from "../context/AdminContext";

const AdminLayout = ({ children }) => {
  const { adminUser, logout } = useAdmin();
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: BarChart3 },
    { name: "Menu Management", href: "/admin/menu", icon: Menu },
    { name: "Cafe Settings", href: "/admin/settings", icon: Settings },
  ];

  const isActivePage = (href) => location.pathname === href;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <Home size={20} className="text-accent-ui-accent" />
                <span className="text-sm text-text-subtle-light">Back to Website</span>
              </Link>
              <div className="h-4 w-px bg-gray-300" />
              <h1 className="text-xl font-bold text-text-base">
                ShuttleBites Admin
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-text-subtle-light">
                Welcome, {adminUser?.name}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="flex items-center space-x-2"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Admin Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="mt-8 px-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        isActivePage(item.href)
                          ? "bg-accent-ui-accent text-white"
                          : "text-text-base hover:bg-gray-100"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;