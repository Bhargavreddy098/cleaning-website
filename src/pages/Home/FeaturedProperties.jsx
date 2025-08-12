import React, { useState, useMemo } from 'react';
import {
  HeartOutlined,
  HeartFilled,
  EnvironmentOutlined,
  UserOutlined
} from '@ant-design/icons';
import { Card, Button, Tag, Avatar, Row, Col } from 'antd';
import {
  Bed,
  Bath,
  Square,
  Star,
  MapPin,
  Building,
  Home,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};
const containerStagger = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};
const scaleOnHover = {
  whileHover: { scale: 1.02, y: -5 },
  transition: { duration: 0.3 },
};
const imageHover = {
  whileHover: { scale: 1.05 },
  transition: { duration: 0.4 },
};

// SafeImage Component to handle image loading errors
const SafeImage = ({ src, alt, className, ...props }) => {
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

// SafeAvatar Component for agent avatars
const SafeAvatar = ({ src, name, size = "small" }) => {
  const [imgError, setImgError] = useState(false);
  
  if (imgError) {
    return <Avatar size={size} icon={<UserOutlined />} />;
  }
  
  return (
    <Avatar 
      src={src} 
      size={size}
      onError={() => setImgError(true)}
    />
  );
};

const FeaturedProperties = () => {
  const [favorites, setFavorites] = useState({});
  const [activeFilter, setActiveFilter] = useState('all');
  
  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  
  const properties = useMemo(
    () => [
      {
        id: 1,
        title: 'Modern Villa',
        location: 'KPHB, Hyderabad',
        price: 7250,
        type: 'sale',
        image:
          'https://media.istockphoto.com/id/1223072133/photo/cityscape-of-a-residential-area-with-modern-apartment-buildings-new-green-urban-landscape-in.jpg?b=1&s=612x612&w=0&k=20&c=v8LyseTAeNpLCHo-UDOQjvs3YKRjYe_azZPjrCH3svs=',
        bedrooms: 3,
        bathrooms: 2,
        area: 1150,
        agent: { name: 'Ashish', avatar: '/assets/Ashish1.jpeg' },
        featured: true,
        rating: 4.8,
        category: 'villa',
        description: 'Contemporary villa with smart home features and eco-friendly design.',
      },
      {
        id: 2,
        title: 'Luxury Apartment',
        location: 'Ameerpet, Hyderabad',
        price: 7250,
        type: 'sale',
        image: 'https://images.pexels.com/photos/1099065/pexels-photo-1099065.jpeg',
        bedrooms: 3,
        bathrooms: 2,
        area: 1150,
        agent: { name: 'Sai Kotesh', avatar: '/assets/saikotesh.webp' },
        featured: true,
        rating: 4.7,
        category: 'apartment',
        description: 'High-end apartment with panoramic city views and premium amenities.',
      },
      {
        id: 3,
        title: 'Family House',
        location: 'Panjagutta, Hyderabad',
        price: 7250,
        type: 'sale',
        image:
          'https://media.istockphoto.com/id/1187338609/photo/asian-village-in-the-jungle.jpg?s=612x612&w=0&k=20&c=b00gf0v4UNtOin7ao1LFE2M8jGQfDguftOV4E2qmwiY=',
        bedrooms: 3,
        bathrooms: 2,
        area: 1150,
        agent: { name: 'Sai Kiran', avatar: '/assets/saikiran.jpeg' },
        featured: true,
        rating: 4.9,
        category: 'house',
        description: 'Spacious family home with garden and modern interiors.',
      },
      {
        id: 4,
        title: 'Luxury Bungalow',
        location: 'Banjara Hills, Hyderabad',
        price: 12500,
        type: 'sale',
        image:
          'https://media.istockphoto.com/id/493959575/photo/island-home.jpg?s=612x612&w=0&k=20&c=XFx1HfiTQbA16M0_G1qhGLoHIBz-oISScm1ewAbpFzk=',
        bedrooms: 4,
        bathrooms: 3,
        area: 2000,
        agent: { name: 'Ravi Teja', avatar: '/assets/raviteja.jpg' },
        featured: true,
        rating: 4.9,
        category: 'bungalow',
        description: 'Exclusive bungalow with private pool and landscaped gardens.',
      },
      {
        id: 5,
        title: 'Studio Apartment',
        location: 'Madhapur, Hyderabad',
        price: 5600,
        type: 'sale',
        image:
          'https://media.istockphoto.com/id/1464598410/photo/a-study-room-with-a-desk-and-a-chair.jpg?s=612x612&w=0&k=20&c=G-CLP5hctf9luroQiCmQ5uHs-Vcmm4_ie3um7v_raUA=',
        bedrooms: 1,
        bathrooms: 1,
        area: 600,
        agent: { name: 'Pooja Sharma', avatar: '/assets/pooja.jpg' },
        featured: true,
        rating: 4.6,
        category: 'studio',
        description: 'Modern studio perfect for professionals in tech hub.',
      },
      {
        id: 6,
        title: 'Penthouse',
        location: 'Gachibowli, Hyderabad',
        price: 18500,
        type: 'sale',
        image: 'https://images.pexels.com/photos/33275795/pexels-photo-33275795.jpeg',
        bedrooms: 5,
        bathrooms: 4,
        area: 2500,
        agent: { name: 'Rahul Verma', avatar: '/assets/rahul.jpg' },
        featured: true,
        rating: 5.0,
        category: 'penthouse',
        description: 'Ultimate luxury penthouse with 360° city views.',
      },
    ],
    []
  );
  
  const categories = [
    { id: 'all', label: 'All Properties', icon: <Building size={16} /> },
    { id: 'villa', label: 'Villas', icon: <Home size={16} /> },
    { id: 'apartment', label: 'Apartments', icon: <Building size={16} /> },
    { id: 'house', label: 'Houses', icon: <Home size={16} /> },
    { id: 'bungalow', label: 'Bungalows', icon: <Home size={16} /> },
    { id: 'studio', label: 'Studios', icon: <Building size={16} /> },
    { id: 'penthouse', label: 'Penthouses', icon: <Building size={16} /> },
  ];
  
  const filteredProperties = useMemo(() => {
    return activeFilter === 'all'
      ? properties
      : properties.filter((p) => p.category === activeFilter);
  }, [activeFilter, properties]);
  
  const featuredProperty = filteredProperties[0] || null;
  const restProperties = filteredProperties.slice(1);
  
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerStagger}
      className="px-5 py-20 max-w-7xl mx-auto"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900">Premium Properties in Hyderabad</h2>
        <p className="text-gray-600 mt-2">Discover exclusive homes curated just for you.</p>
      </motion.div>
      
      {/* Filter Buttons */}
      <motion.div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all ${
              activeFilter === cat.id
                ? 'bg-blue-600 text-white shadow'
                : 'bg-white text-gray-700 border hover:bg-gray-100'
            }`}
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cat.icon}
            {cat.label}
          </motion.button>
        ))}
      </motion.div>
      
      {/* Featured Property */}
      {featuredProperty && (
        <motion.div variants={fadeUp} className="mb-16" {...scaleOnHover}>
          <Card className="rounded-xl overflow-hidden shadow-lg border-0">
            <Row gutter={0}>
              <Col xs={24} md={12}>
                <motion.div className="relative h-64" {...imageHover}>
                  <SafeImage
                    src={featuredProperty.image}
                    alt={featuredProperty.title}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Tag color="purple">Featured</Tag>
                    <Tag color="blue">For Sale</Tag>
                  </div>
                  <button
                    onClick={() => toggleFavorite(featuredProperty.id)}
                    className="absolute top-4 right-4 bg-white rounded-full p-2 shadow"
                  >
                    {favorites[featuredProperty.id] ? (
                      <HeartFilled className="text-red-500" />
                    ) : (
                      <HeartOutlined className="text-black" />
                    )}
                  </button>
                </motion.div>
              </Col>
              <Col xs={24} md={12} className="p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{featuredProperty.title}</h3>
                  <div className="flex items-center text-gray-500 my-2">
                    <MapPin size={16} className="mr-1" />
                    {featuredProperty.location}
                  </div>
                  <div className="flex items-center text-sm mb-4">
                    <Star className="text-yellow-400 mr-1" />
                    {featuredProperty.rating} (Excellent)
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{featuredProperty.description}</p>
                  <div className="grid grid-cols-3 gap-4 text-center text-sm text-gray-700">
                    <div><div>Bedrooms</div><div className="font-bold">{featuredProperty.bedrooms}</div></div>
                    <div><div>Bathrooms</div><div className="font-bold">{featuredProperty.bathrooms}</div></div>
                    <div><div>Area</div><div className="font-bold">{featuredProperty.area} sqft</div></div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <SafeAvatar 
                      src={featuredProperty.agent.avatar} 
                      name={featuredProperty.agent.name} 
                      size="small" 
                    />
                    <span>{featuredProperty.agent.name}</span>
                  </div>
                  <div className="text-lg font-bold text-blue-600">
                    ₹ {featuredProperty.price.toLocaleString()},00
                  </div>
                </div>
              </Col>
            </Row>
          </Card>
        </motion.div>
      )}
      
      {/* Grid of Remaining Properties */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerStagger}
      >
        {restProperties.map((p, i) => (
          <motion.div key={p.id} variants={fadeUp} custom={i} {...scaleOnHover}>
            <Card className="rounded-xl overflow-hidden shadow border-0">
              <motion.div className="relative h-80 overflow-hidden" {...imageHover}>
                <SafeImage
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Tag color="purple">Featured</Tag>
                  <Tag color="blue">For Sale</Tag>
                </div>
                <button
                  onClick={() => toggleFavorite(p.id)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow"
                >
                  {favorites[p.id] ? (
                    <HeartFilled className="text-red-500" />
                  ) : (
                    <HeartOutlined className="text-black" />
                  )}
                </button>
              </motion.div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{p.title}</h3>
                <div className="text-gray-500 text-sm mb-2">{p.location}</div>
                <p className="text-sm text-gray-600 mb-3">{p.description}</p>
                <div className="flex justify-between text-gray-600 text-sm mb-3">
                  <div className="flex items-center gap-1"><Bed size={14} /> {p.bedrooms}</div>
                  <div className="flex items-center gap-1"><Bath size={14} /> {p.bathrooms}</div>
                  <div className="flex items-center gap-1"><Square size={14} /> {p.area} sqft</div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <SafeAvatar 
                      src={p.agent.avatar} 
                      name={p.agent.name} 
                      size="small" 
                    />
                    <span className="text-sm">{p.agent.name}</span>
                  </div>
                  <div className="text-blue-600 font-bold text-sm">
                    ₹ {p.price.toLocaleString()},00
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
      
      {/* CTA Button */}
      <motion.div className="text-center mt-16" variants={fadeUp}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            type="primary"
            size="large"
            className="bg-gradient-to-r from-purple-600 to-blue-600 border-0 rounded-full shadow px-8"
          >
            View All Properties
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default FeaturedProperties