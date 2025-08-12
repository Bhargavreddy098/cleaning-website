import React, { useMemo, useState } from "react";
import { Card, Tag, Row, Col, Statistic } from "antd";
import {
  EnvironmentOutlined,
  HomeOutlined,
  UserOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import { MapPin, TrendingUp, Building } from "lucide-react";

// SafeImage Component to handle image loading errors
const SafeImage = ({ src, alt, className, fallbackSize = "600x400", ...props }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className={`bg-gray-200 flex items-center justify-center ${className}`}>
        <span className="text-gray-500">Image not available</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setImgError(true)}
      {...props}
    />
  );
};

const LocationSection = () => {
  // Memoized locations data to prevent unnecessary re-renders
  const locations = useMemo(
    () => [
      {
        id: 1,
        name: "Hyderabad",
        state: "Telangana",
        image: "/src/assets/beautiful-view-city-twilight.jpg",
        properties: 1340,
        avgPrice: 8500000,
        trendPercent: 10.2,
        popular: true,
        description:
          "A fast-growing IT hub blending historic charm with modern infrastructure.",
        highlights: ["IT Hub", "Heritage", "Affordable"],
      },
      {
        id: 2,
        name: "Mumbai",
        state: "Maharashtra",
        image: "https://images.pexels.com/photos/18680881/pexels-photo-18680881.jpeg",
        properties: 2120,
        avgPrice: 16500000,
        trendPercent: 9.4,
        popular: true,
        description:
          "India's financial capital with luxury high-rises and sea-facing homes.",
        highlights: ["Financial Hub", "Luxury", "Coastal"],
      },
      {
        id: 3,
        name: "Bangalore",
        state: "Karnataka",
        image:
          "https://media.istockphoto.com/id/1192229302/photo/bangalore-skyline-city.jpg?s=2048x2048&w=is&k=20&c=P6pDmxpn8rx6flkFjZalyqi4yyGZ58FJT03EbxjbMsE=",
        properties: 1800,
        avgPrice: 9800000,
        trendPercent: 11.8,
        popular: true,
        description:
          "The Silicon Valley of India offering great lifestyle and job opportunities.",
        highlights: ["Tech Hub", "Gardens", "Startups"],
      },
      {
        id: 4,
        name: "Chennai",
        state: "Tamil Nadu",
        image:
          "https://media.istockphoto.com/id/1226340114/photo/puratchi-thalaivar-dr-mgr-central-railway-station-chennai-central-railway-station-india.jpg?b=1&s=612x612&w=0&k=20&c=SleGn0a_MrEIzFsRWqkSlNU5kX5pmaxj9vAolte9GeU=",
        properties: 1050,
        avgPrice: 7500000,
        trendPercent: 7.2,
        popular: false,
        description:
          "A coastal city known for tradition, IT corridors, and residential hubs.",
        highlights: ["Coastal", "Cultural", "IT Corridor"],
      },
      {
        id: 5,
        name: "Pune",
        state: "Maharashtra",
        image: "https://images.pexels.com/photos/32534888/pexels-photo-32534888.jpeg",
        properties: 940,
        avgPrice: 6800000,
        trendPercent: 6.5,
        popular: false,
        description:
          "Youth-centric city with tech parks, great weather, and modern townships.",
        highlights: ["Education", "Weather", "Townships"],
      },
      {
        id: 6,
        name: "Delhi",
        state: "Delhi NCR",
        image:
          "https://media.istockphoto.com/id/1382799615/photo/krs-dam-front-gate.jpg?b=1&s=612x612&w=0&k=20&c=VHu7LhDktTOPT9tvstlcAZAHEieLbOG7dIE9bK4VWNE=",
        properties: 1980,
        avgPrice: 12000000,
        trendPercent: 8.6,
        popular: true,
        description:
          "The capital of India with diverse housing from bungalows to apartments.",
        highlights: ["Heritage", "Diverse", "Connectivity"],
      },
    ],
    []
  );

  // Memoized stats data
  const stats = useMemo(
    () => [
      { title: "Cities Covered", value: "35+", icon: <EnvironmentOutlined />, color: "#1890ff" },
      { title: "Properties Listed", value: "25K+", icon: <HomeOutlined />, color: "#52c41a" },
      { title: "Happy Clients", value: "18K+", icon: <UserOutlined />, color: "#722ed1" },
      { title: "Years Experience", value: "10+", icon: <TrophyOutlined />, color: "#fa8c16" },
    ],
    []
  );

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const statsVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // Memoized LocationCard component
  const LocationCard = React.memo(({ location }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -10 }}
      className="group relative h-full"
    >
      <Card
        className="overflow-hidden rounded-2xl shadow-lg h-full border-0"
        hoverable={false}
        cover={
          <div className="relative h-64 overflow-hidden">
            <SafeImage
              src={location.image}
              alt={`${location.name}, ${location.state}`}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.7 }}
            />
            {/* Image Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            {/* Tags */}
            <div className="absolute top-4 left-4 z-10">
              {location.popular && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Tag color="gold" className="font-semibold text-xs">
                    Popular
                  </Tag>
                </motion.div>
              )}
            </div>
            {/* Location Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{location.state}</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{location.name}</h3>
              <div className="flex flex-wrap gap-2">
                {location.highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Tag className="text-xs bg-white/20 backdrop-blur-sm border-0 text-white rounded-full px-3 py-1">
                      {highlight}
                    </Tag>
                  </motion.div>
                ))}
              </div>
            </div>
            {/* Hover Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-blue-600/90 to-blue-400/50 opacity-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-white text-center p-6">
                <motion.h3
                  className="text-xl font-bold mb-2"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                >
                  Explore {location.name}
                </motion.h3>
                <motion.p
                  className="text-sm mb-4 opacity-90"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  Discover premium properties in {location.name}
                </motion.p>
                <motion.button
                  className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Properties
                </motion.button>
              </div>
            </motion.div>
          </div>
        }
      >
        <div className="p-5">
          <motion.p
            className="text-gray-600 text-sm mb-4 line-clamp-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {location.description}
          </motion.p>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: "Properties", value: location.properties, color: "blue" },
              {
                label: "Avg. Price",
                value: `₹${(location.avgPrice / 100000).toFixed(1)}L`,
                color: "green",
              },
              {
                label: "Price Trend",
                value: `+${location.trendPercent}%`,
                color: "purple",
                icon: <TrendingUp className="w-3 h-3" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`text-center p-3 bg-${item.color}-50 rounded-xl`}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index }}
              >
                <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                <div
                  className={`font-bold text-${item.color}-600 flex items-center justify-center ${item.icon ? "gap-1" : ""}`}
                >
                  {item.icon}
                  {item.value}
                </div>
              </motion.div>
            ))}
          </div>
          <motion.button
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Building className="w-4 h-4" />
            View Properties
          </motion.button>
        </div>
      </Card>
    </motion.div>
  ));

  return (
    <motion.section
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-48 h-48 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 3, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 2,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-block relative mb-5">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 relative z-10">
              Prime Locations Across India
            </h2>
            <div className="absolute bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full z-0"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover thriving real estate markets with detailed insights, trends,
            and premium property listings
          </p>
        </motion.div>

        {/* Featured Location (Large Card) */}
        <motion.div
          className="mb-12"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-96">
            <SafeImage
              src={locations[0].image}
              alt={locations[0].name}
              className="w-full h-full object-cover"
              fallbackSize="1200x800"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-blue-300" />
                <span className="text-blue-300">{locations[0].state}</span>
                <Tag color="gold" className="ml-2">
                  Most Popular
                </Tag>
              </div>
              <h3 className="text-4xl font-bold mb-3">{locations[0].name}</h3>
              <p className="text-lg mb-6 opacity-90">{locations[0].description}</p>
              <div className="flex gap-6">
                {[
                  { label: "Properties", value: locations[0].properties },
                  {
                    label: "Avg. Price",
                    value: `₹${(locations[0].avgPrice / 100000).toFixed(1)}L`,
                  },
                  {
                    label: "Growth",
                    value: `+${locations[0].trendPercent}%`,
                    color: "text-green-400",
                  },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="text-sm text-blue-300">{item.label}</div>
                    <div className={`text-xl font-bold ${item.color || ""}`}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Location Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {locations.slice(1).map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="bg-white rounded-3xl shadow-xl p-8 mb-16"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              Our Impact at a Glance
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A decade of excellence in real estate services across the country
            </p>
          </div>
          <Row gutter={[32, 32]} justify="center">
            {stats.map((stat, index) => (
              <Col xs={12} sm={6} key={index}>
                <motion.div
                  variants={statsVariants}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 h-full transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-${stat.color === "#1890ff"
                        ? "blue"
                        : stat.color === "#52c41a"
                          ? "green"
                          : stat.color === "#722ed1"
                            ? "purple"
                            : "orange"
                      }-100`}
                  >
                    <div
                      className={`text-${stat.color === "#1890ff"
                          ? "blue"
                          : stat.color === "#52c41a"
                            ? "green"
                            : stat.color === "#722ed1"
                              ? "purple"
                              : "orange"
                        }-600 text-2xl`}
                    >
                      {stat.icon}
                    </div>
                  </div>
                  <Statistic
                    title={stat.title}
                    value={stat.value}
                    valueStyle={{
                      color: stat.color,
                      fontSize: "32px",
                      fontWeight: "bold",
                      fontFamily: "Inter, sans-serif",
                    }}
                  />
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Find Your Dream Home?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our expert agents are here to help you navigate the real estate market
            with confidence
          </p>
          <motion.button
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <HomeOutlined />
            Get Started Today
          </motion.button>
        </motion.div>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </motion.section>
  );
};

export default LocationSection;