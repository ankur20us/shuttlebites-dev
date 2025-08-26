import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, Settings } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAdmin } from "../context/AdminContext";
import CartSidebar from "./CartSidebar";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getCartItemsCount, toggleCart } = useCart();
  const { isAuthenticated: isAdminAuthenticated } = useAdmin();
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const isActivePage = (href) => location.pathname === href;

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary">
                ShuttleBites
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-accent-ui-accent ${
                    isActivePage(item.href)
                      ? "text-accent-ui-accent border-b-2 border-accent-ui-accent"
                      : "text-text-base"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Cart, Admin, and Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Admin Link (only show if authenticated as admin) */}
              {isAdminAuthenticated && (
                <Link
                  to="/admin"
                  className="hidden md:flex items-center space-x-1 px-3 py-1 bg-accent-ui-accent text-white rounded-md text-sm hover:bg-opacity-90 transition-colors duration-200"
                >
                  <Settings size={16} />
                  <span>Admin</span>
                </Link>
              )}
              
              {/* Cart Button */}
              <button
                onClick={toggleCart}
                className="relative p-2 text-text-base hover:text-accent-ui-accent transition-colors duration-200"
              >
                <ShoppingCart size={24} />
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent-line-solid text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-text-base hover:text-accent-ui-accent transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-sm font-medium transition-colors duration-200 hover:text-accent-ui-accent ${
                      isActivePage(item.href)
                        ? "text-accent-ui-accent"
                        : "text-text-base"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                {/* Admin link in mobile menu */}
                {isAdminAuthenticated && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-1 text-sm font-medium text-accent-ui-accent"
                  >
                    <Settings size={16} />
                    <span>Admin Panel</span>
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>
      
      <CartSidebar />
    </>
  );
};

export default Header;