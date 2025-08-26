import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Lock, User, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";
import { toast } from "../components/ui/use-toast";

const AdminLoginPage = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAdmin();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const result = login(credentials.username, credentials.password);
    
    if (result.success) {
      toast({
        title: "Login Successful",
        description: "Welcome to ShuttleBites Admin Panel",
      });
      navigate("/admin");
    } else {
      toast({
        title: "Login Failed", 
        description: result.error,
        variant: "destructive"
      });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-accent-coconut flex items-center justify-center">
      <div className="max-w-md w-full px-4">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-base mb-2">
              Admin Login
            </h1>
            <p className="text-text-subtle-light">
              Access ShuttleBites Admin Panel
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="username" className="flex items-center space-x-2">
                <User size={16} />
                <span>Username</span>
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                required
                value={credentials.username}
                onChange={handleChange}
                placeholder="Enter admin username"
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="password" className="flex items-center space-x-2">
                <Lock size={16} />
                <span>Password</span>
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter admin password"
                className="mt-1"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="flex items-center justify-center space-x-2 text-sm text-text-subtle-light hover:text-accent-ui-accent transition-colors duration-200"
            >
              <ArrowLeft size={16} />
              <span>Back to Website</span>
            </Link>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-sm text-blue-900 mb-2">Demo Credentials:</h3>
            <p className="text-xs text-blue-700">Username: admin</p>
            <p className="text-xs text-blue-700">Password: admin123</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminLoginPage;