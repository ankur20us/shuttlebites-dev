import React from "react";
import { Link } from "react-router-dom";
import { Clock, Truck, Award, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { mockMenuItems, mockReviews, mockEvents } from "../mock";

const HomePage = () => {
  const featuredItems = mockMenuItems.slice(0, 3);
  const latestReviews = mockReviews.slice(0, 2);
  const upcomingEvents = mockEvents.filter(event => event.isActive);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-coconut to-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-text-base mb-6 leading-tight">
            Welcome to{" "}
            <span className="text-accent-ui-accent">ShuttleBites</span>
          </h1>
          <p className="text-xl text-text-subtle-light mb-8 max-w-3xl mx-auto">
            Experience gourmet food and artisan coffee delivered fresh to your doorstep. 
            Our cloud-based cafe brings restaurant-quality meals with modern convenience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/menu">Order Now</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-text-base mb-12">
            Why Choose ShuttleBites?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Quick Delivery",
                description: "Fresh meals delivered in 30 minutes or less"
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Premium Quality",
                description: "Restaurant-grade ingredients and preparation"
              },
              {
                icon: <Truck className="w-8 h-8" />,
                title: "Cloud Kitchen",
                description: "Efficient delivery-focused kitchen operations"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Customer First",
                description: "Dedicated support and satisfaction guarantee"
              }
            ].map((feature, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-accent-ui-accent mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-base mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-subtle-light">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Items */}
      <section className="py-16 px-4 bg-accent-coconut">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-text-base mb-12">
            Featured Items
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-text-base">
                      {item.name}
                    </h3>
                    <span className="text-lg font-bold text-accent-ui-accent">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="text-text-subtle-light mb-4">
                    {item.description}
                  </p>
                  <Button className="w-full">Add to Cart</Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link to="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-text-base mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestReviews.map((review) => (
              <Card key={review.id} className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={review.profileImage}
                    alt={review.customerName}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-text-base">
                      {review.customerName}
                    </h4>
                    <div className="flex text-yellow-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <span key={i}>⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-text-subtle-light italic">
                  "{review.comment}"
                </p>
                <p className="text-sm text-text-subtle-light mt-2">
                  {new Date(review.date).toLocaleDateString()}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Events */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 px-4 bg-surface-background-dark">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-text-dark mb-12">
              Special Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-text-base mb-2">
                      {event.title}
                    </h3>
                    <p className="text-text-subtle-light mb-4">
                      {event.description}
                    </p>
                    <div className="flex justify-between items-center text-sm text-text-subtle-light">
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                      <span>{event.time}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 px-4 bg-accent-ui-accent text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience ShuttleBites?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who trust us for their daily food needs
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-accent-ui-accent hover:bg-gray-100"
            asChild
          >
            <Link to="/menu">Start Ordering</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;