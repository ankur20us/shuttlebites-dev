import React from "react";
import { Clock, MapPin, Award, Heart } from "lucide-react";
import { Card } from "../components/ui/card";
import { mockCafeInfo } from "../mock";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-coconut to-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-text-base mb-6">
            About <span className="text-accent-ui-accent">ShuttleBites</span>
          </h1>
          <p className="text-xl text-text-subtle-light leading-relaxed">
            {mockCafeInfo.description}
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text-base mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-text-subtle-light">
                <p>
                  ShuttleBites was born from a simple idea: bringing restaurant-quality food 
                  directly to your doorstep with the efficiency of modern technology. As a 
                  cloud-based cafe, we've reimagined the traditional dining experience.
                </p>
                <p>
                  Our journey started with a passion for exceptional food and coffee. We believe 
                  that great meals shouldn't require leaving your home or office. By focusing 
                  on delivery-first operations, we can ensure freshness while maintaining 
                  competitive prices.
                </p>
                <p>
                  Every item on our menu is carefully crafted using premium ingredients sourced 
                  from local suppliers. Our chefs work tirelessly to perfect each recipe, 
                  ensuring that every bite delivers the quality you expect from a premium 
                  dining experience.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600"
                alt="Modern kitchen setup"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-accent-coconut">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-text-base mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: "Quality First",
                description: "We never compromise on the quality of our ingredients or preparation methods."
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Speed & Efficiency",
                description: "Quick delivery without sacrificing the freshness and taste of your food."
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Customer Care",
                description: "Your satisfaction is our priority. We're here to serve you better every day."
              },
              {
                icon: <MapPin className="w-8 h-8" />,
                title: "Local Community",
                description: "Supporting local suppliers and contributing to our community's growth."
              }
            ].map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-accent-ui-accent mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-base mb-3">
                  {value.title}
                </h3>
                <p className="text-text-subtle-light">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-text-base mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Chef Arjun Patel",
                role: "Head Chef",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
                description: "15+ years of culinary experience in premium restaurants"
              },
              {
                name: "Priya Sharma",
                role: "Operations Manager",
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b950?w=300",
                description: "Expert in logistics and customer experience optimization"
              },
              {
                name: "Raj Kumar",
                role: "Coffee Specialist",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
                description: "Certified barista with expertise in artisan coffee preparation"
              }
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-text-base mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent-ui-accent font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-text-subtle-light">
                    {member.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-surface-background-dark text-text-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-xl text-text-subtle-dark leading-relaxed">
            "To revolutionize food delivery by combining culinary excellence with cutting-edge 
            technology, making premium dining experiences accessible to everyone, everywhere, 
            at any time."
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;