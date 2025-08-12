import React, { useState } from "react";
import {
  StarOutlined,
  LeftOutlined,
  RightOutlined,
  MessageOutlined,
  UserOutlined
} from "@ant-design/icons";
import { Button, Avatar } from "antd";
import { motion, AnimatePresence } from "framer-motion";

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      position: "Home Buyer",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      content:
        "Working with Hyderabad Homes was an absolute pleasure! They helped me find my dream home in just two weeks. The team was professional, knowledgeable, and patient throughout the entire process.",
      property: "3BHK Villa in Kondapur",
      date: "March 15, 2024",
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      position: "Property Investor",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      content:
        "Hyderabad Homes stands out for their market knowledge and transparency. They helped me secure two excellent investment properties with great ROI.",
      property: "2 Apartments in Gachibowli",
      date: "February 28, 2024",
    },
    {
      id: 3,
      name: "Anita Reddy",
      position: "First-time Home Buyer",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 4,
      content:
        "As a first-time buyer, I was nervous. Hyderabad Homes guided me through every step and helped me find a beautiful home within my budget.",
      property: "2BHK Flat in Madhapur",
      date: "January 10, 2024",
    },
  ];
  
  const stats = [
    { value: "2000+", label: "Happy Clients" },
    { value: "1500+", label: "Properties Sold" },
    { value: "15+", label: "Years Experience" },
    { value: "98%", label: "Client Satisfaction" },
  ];
  
  const next = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    
  const prev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    
  const handleImageError = (id) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };
  
  const renderStars = (count) =>
    [...Array(5)].map((_, i) => (
      <StarOutlined
        key={i}
        className={`text-lg ${i < count ? "text-yellow-400" : "text-gray-300"}`}
      />
    ));
    
  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hear directly from our clients who trusted us with their real estate dreams.
          </motion.p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        
        {/* Carousel */}
        <div className="max-w-4xl mx-auto mb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <MessageOutlined className="text-blue-100 text-6xl absolute top-6 left-6" />
              
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Avatar with fallback */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {imageErrors[testimonials[activeIndex].id] ? (
                    <Avatar 
                      size={96} 
                      icon={<UserOutlined />} 
                      className="bg-blue-100 text-blue-600"
                    />
                  ) : (
                    <img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                      onError={() => handleImageError(testimonials[activeIndex].id)}
                    />
                  )}
                </motion.div>
                
                {/* Text */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-3">
                    {renderStars(testimonials[activeIndex].rating)}
                  </div>
                  <p className="text-gray-700 text-lg mb-6 italic">
                    "{testimonials[activeIndex].content}"
                  </p>
                  <h4 className="text-xl font-bold text-gray-900">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-gray-600">
                    {testimonials[activeIndex].position}
                  </p>
                  <p className="text-blue-600 text-sm font-medium mt-1">
                    {testimonials[activeIndex].property}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {testimonials[activeIndex].date}
                  </p>
                </div>
              </div>
              
              {/* Navigation */}
              <div className="flex justify-center mt-8 space-x-4">
                <Button
                  onClick={prev}
                  shape="circle"
                  icon={<LeftOutlined />}
                  aria-label="Previous testimonial"
                />
                <Button
                  onClick={next}
                  shape="circle"
                  icon={<RightOutlined />}
                  aria-label="Next testimonial"
                />
              </div>
              
              {/* Dots */}
              <div className="flex justify-center mt-4 space-x-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i === activeIndex ? "bg-blue-600" : "bg-gray-300"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block p-[2px] rounded-3xl">
            <div className="bg-white rounded-3xl px-8 py-10 md:px-14 md:py-16 text-center max-w-2xl">
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-snug">
                Share Your Experience
              </h3>
              <p className="text-gray-600 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Help others make confident decisions by sharing your home buying journey.
              </p>
              <Button
                size="large"
                type="primary"
                className="bg-gradient-to-r from-blue-500 to-blue-600 border-0 rounded-full font-semibold h-12 px-8 shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
              >
                Leave a Review
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Blob Animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -40px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.95);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 8s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;