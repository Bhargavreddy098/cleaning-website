import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Settings, ChevronDown, Star, Home, Building, Users } from "lucide-react";
import logo from "../../assets/herosection.jpg";

// Animation Variants
const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" }
};

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7 }
};

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState("rent");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [price, setPrice] = useState([100, 650000]);
  const [size, setSize] = useState([500, 1500]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  
  const amenities = [
    "Air Condition", "Disabled Access", "Floor", "Heating", "Renovation",
    "Cable TV", "Elevator", "Furnishing", "Intercom", "Window Type",
    "Ceiling Height", "Fence", "Garage", "Security", "Search property",
    "Fireplace", "Garden", "Pet Friendly", "Swimming Pool", "Construction Year",
    "Parking", "WiFi"
  ];
  
  const locations = [
    "Hyderabad", "Bangalore", "Chennai", "Mumbai", "Delhi", "Kolkata",
    "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Nagpur", "Indore"
  ];
  
  const propertyTypes = ["All", "Villa", "Studio", "Office", "Apartment", "Condo", "Townhouse"];
  
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center min-h-screen text-white flex flex-col justify-center items-center"
      style={{ backgroundImage: `url(${logo})` }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-0" />
      
      {/* Animated Background Elements */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        initial="initial"
        animate="animate"
      >
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
        />
      </motion.div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 w-full max-w-7xl">
        {/* Header Section */}
        <motion.div className="mb-8" {...fadeUp}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            Your Journey to a New Home Starts Here
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Explore a curated selection of homes and apartments built for comfort and connection.
            Let's turn your vision into reality.
          </p>
        </motion.div>
        
        {/* Tab Navigation */}
        <motion.div
          className="flex justify-center mt-6 sm:mt-8 space-x-2 sm:space-x-3 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {["rent", "sale"].map((type) => (
            <button
              key={type}
              onClick={() => setActiveTab(type)}
              className={`px-4 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                activeTab === type
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                  : "border border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm"
              }`}
            >
              For {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </motion.div>
        
        {/* Search Form */}
        <motion.div
          className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl mt-6 sm:mt-8 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-black max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          {/* Property Type */}
          <div className="flex flex-col w-full sm:w-1/4 min-w-0">
            <label className="text-xs sm:text-sm text-gray-500 font-medium mb-1">Property Type</label>
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="text-sm focus:outline-none w-full pl-4 pr-10 py-3 rounded-full border border-gray-300 appearance-none bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          
          {/* Location */}
          <div className="flex flex-col w-full sm:w-1/4 min-w-0">
            <label className="text-xs sm:text-sm text-gray-500 font-medium mb-1">Location</label>
            <div className="relative">
              <input
                type="text"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                placeholder="Search Location"
                className="text-sm focus:outline-none w-full pl-4 pr-10 py-3 rounded-full border border-gray-300 shadow-sm hover:shadow-md transition-shadow"
              />
              <MapPin className="absolute right-3 bottom-3 h-4 w-4 text-gray-400" />
              
              {/* Location Suggestions */}
              {selectedLocation && (
                <motion.div
                  className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {locations
                    .filter(location =>
                      location.toLowerCase().includes(selectedLocation.toLowerCase())
                    )
                    .map((location, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          setSelectedLocation(location);
                        }}
                        className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                      >
                        {location}
                      </div>
                    ))}
                </motion.div>
              )}
            </div>
          </div>
          
          {/* Keyword */}
          <div className="flex flex-col w-full sm:w-1/4 min-w-0">
            <label className="text-xs sm:text-sm text-gray-500 font-medium mb-1">Keyword</label>
            <input
              type="text"
              placeholder="Search Keyword"
              className="text-sm focus:outline-none w-full pl-4 pr-4 py-3 rounded-full border border-gray-300 shadow-sm hover:shadow-md transition-shadow"
            />
          </div>
          
          {/* Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 w-full sm:w-auto">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="px-4 py-3 rounded-full border border-blue-600 text-blue-600 text-xs sm:text-sm hover:bg-blue-50 flex items-center justify-center gap-2 mt-2 sm:mt-5 transition-all duration-300 transform hover:scale-105"
            >
              <span>Advanced</span>
              <Settings className="w-4 h-4" />
            </button>
            <button
              className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs sm:text-sm hover:from-blue-700 hover:to-blue-800 flex items-center justify-center gap-2 mt-2 sm:mt-5 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>Search</span>
              <Search className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
        
        {/* Advanced Search Panel */}
        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              className="bg-white/95 backdrop-blur-sm mt-6 sm:mt-8 rounded-2xl p-4 sm:p-6 shadow-xl w-full max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <label className="block font-medium mb-3 text-sm text-gray-700">
                    Price Range: ${price[0].toLocaleString()} - ${price[1].toLocaleString()}
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="100"
                      max="650000"
                      value={price[0]}
                      onChange={(e) => setPrice([+e.target.value, price[1]])}
                      className="w-full accent-blue-600 h-2 rounded-lg"
                    />
                    <span className="text-xs font-medium text-blue-600 min-w-[80px]">${price[0].toLocaleString()}</span>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <label className="block font-medium mb-3 text-sm text-gray-700">
                    Size: {size[0]} SqFt - {size[1]} SqFt
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      min="500"
                      max="3000"
                      value={size[0]}
                      onChange={(e) => setSize([+e.target.value, size[1]])}
                      className="w-full accent-blue-600 h-2 rounded-lg"
                    />
                    <span className="text-xs font-medium text-blue-600 min-w-[80px]">{size[0]} SqFt</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
                {["Rooms", "Bathrooms", "Bedrooms", "Type"].map((label) => (
                  <div key={label} className="bg-gray-100 p-3 rounded-xl text-gray-800">
                    <label className="block text-xs sm:text-sm text-gray-700 mb-1 font-medium">
                      {label}
                    </label>
                    <select className="w-full border border-gray-300 rounded-full px-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white">
                      <option>Any</option>
                      <option>1</option>
                      <option>2</option>
                      <option>3+</option>
                    </select>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">Amenities:</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {amenities.slice(0, 12).map((amenity, index) => (
                    <label key={index} className="flex items-center space-x-2 text-xs sm:text-sm p-2 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors">
                      <input type="checkbox" className="accent-blue-600 rounded" />
                      <span className="text-gray-700">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Stats Section */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="flex justify-center mb-2">
              <Home className="h-6 w-6 text-blue-300" />
            </div>
            <div className="text-2xl font-bold text-white">12K+</div>
            <div className="text-xs text-white/80">Properties Sold</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="flex justify-center mb-2">
              <Users className="h-6 w-6 text-blue-300" />
            </div>
            <div className="text-2xl font-bold text-white">9K+</div>
            <div className="text-xs text-white/80">Happy Clients</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="flex justify-center mb-2">
              <Building className="h-6 w-6 text-blue-300" />
            </div>
            <div className="text-2xl font-bold text-white">60+</div>
            <div className="text-xs text-white/80">Expert Agents</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="flex justify-center mb-2">
              <Star className="h-6 w-6 text-blue-300" />
            </div>
            <div className="text-2xl font-bold text-white">4.9</div>
            <div className="text-xs text-white/80">Customer Rating</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection; 