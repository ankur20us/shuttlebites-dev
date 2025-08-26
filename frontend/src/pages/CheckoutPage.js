import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { QrCode, CreditCard, Truck, Clock } from "lucide-react";
import { mockUpiDetails } from "../mock";
import { toast } from "../components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    instructions: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  const deliveryFee = 40;
  const tax = Math.round(getCartTotal() * 0.05); // 5% tax
  const total = getCartTotal() + deliveryFee + tax;

  const handleInputChange = (e) => {
    setOrderDetails({
      ...orderDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before placing an order.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    // Mock order processing
    setTimeout(() => {
      toast({
        title: "Order Placed Successfully!",
        description: "Your order has been received and will be delivered within 30-45 minutes.",
        duration: 5000,
      });
      
      clearCart();
      setIsProcessing(false);
      navigate("/");
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-accent-coconut flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-text-base mb-4">Your cart is empty</h2>
          <p className="text-text-subtle-light mb-6">
            Add some delicious items from our menu to get started!
          </p>
          <Button onClick={() => navigate("/menu")}>
            Browse Menu
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-accent-coconut py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-text-base mb-8 text-center">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-text-base mb-4 flex items-center">
                <Truck className="mr-2" size={20} />
                Delivery Information
              </h2>
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      value={orderDetails.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={orderDetails.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={orderDetails.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">Delivery Address *</Label>
                  <Textarea
                    id="address"
                    name="address"
                    required
                    rows={3}
                    value={orderDetails.address}
                    onChange={handleInputChange}
                    placeholder="Enter your complete address"
                  />
                </div>
                
                <div>
                  <Label htmlFor="landmark">Landmark</Label>
                  <Input
                    id="landmark"
                    name="landmark"
                    value={orderDetails.landmark}
                    onChange={handleInputChange}
                    placeholder="Nearby landmark (optional)"
                  />
                </div>
                
                <div>
                  <Label htmlFor="instructions">Special Instructions</Label>
                  <Textarea
                    id="instructions"
                    name="instructions"
                    rows={2}
                    value={orderDetails.instructions}
                    onChange={handleInputChange}
                    placeholder="Any special instructions for delivery or preparation"
                  />
                </div>
              </form>
            </Card>

            {/* Payment Method */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-text-base mb-4 flex items-center">
                <CreditCard className="mr-2" size={20} />
                Payment Method
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id="upi"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-accent-ui-accent"
                  />
                  <Label htmlFor="upi" className="flex items-center cursor-pointer">
                    <QrCode className="mr-2" size={16} />
                    UPI Payment (Recommended)
                  </Label>
                </div>
                
                {paymentMethod === "upi" && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-center">
                      <img
                        src={mockUpiDetails.qrCodeUrl}
                        alt="UPI QR Code"
                        className="mx-auto mb-4 border rounded-lg"
                      />
                      <p className="text-sm text-text-subtle-light mb-2">
                        Scan QR code to pay ₹{total}
                      </p>
                      <p className="text-xs text-text-subtle-light">
                        UPI ID: {mockUpiDetails.upiId}
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    id="cod"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-accent-ui-accent"
                  />
                  <Label htmlFor="cod" className="cursor-pointer">
                    Cash on Delivery
                  </Label>
                </div>
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-text-base mb-4">
                Order Summary
              </h2>
              
              {/* Cart Items */}
              <div className="space-y-3 mb-4">
                {cartItems.map((item) => (
                  <div key={item.cartId} className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="font-medium text-text-base text-sm">
                        {item.name} x {item.quantity}
                      </h3>
                      {item.notes && (
                        <p className="text-xs text-text-subtle-light">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>
                    <span className="font-medium text-text-base">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Order Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-text-subtle-light">
                  <span>Subtotal</span>
                  <span>₹{getCartTotal()}</span>
                </div>
                <div className="flex justify-between text-text-subtle-light">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-text-subtle-light">
                  <span>Tax (5%)</span>
                  <span>₹{tax}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between text-lg font-bold text-text-base">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center text-green-700 mb-2">
                  <Clock className="mr-2" size={16} />
                  <span className="font-medium">Estimated Delivery</span>
                </div>
                <p className="text-sm text-green-600">
                  30-45 minutes from order confirmation
                </p>
              </div>

              {/* Place Order Button */}
              <Button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full mt-6"
                size="lg"
              >
                {isProcessing ? "Processing..." : `Place Order - ₹${total}`}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;