import React, { useState, useEffect, useRef } from 'react';
import { PlayCircleOutlined, PauseCircleOutlined, FullscreenOutlined, SoundOutlined, MutedOutlined, LeftOutlined, RightOutlined, CloseOutlined } from '@ant-design/icons';
import { Button, Slider, Modal, message, Tag } from 'antd';

const VirtualTours = () => {
  const [tours, setTours] = useState([]);
  const [selectedTour, setSelectedTour] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [selectedFloorPlan, setSelectedFloorPlan] = useState(0);
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const [showVirtualStaging, setShowVirtualStaging] = useState(false);
  const [selectedStagingTheme, setSelectedStagingTheme] = useState('Modern');
  
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Mock data for virtual tours
  const mockTours = [
    {
      id: 1,
      title: "Luxury Villa in Banjara Hills",
      propertyType: "Villa",
      price: "₹3.8 Crore",
      location: "Banjara Hills, Hyderabad",
      description: "A stunning 4BHK villa with private pool and garden",
      videoUrl: "https://sample-videos.com/video123/mp4",
      scenes: [
        {
          id: 1,
          title: "Living Room",
          description: "Spacious living area with panoramic city views",
          duration: 15,
          hotspots: [
            { id: 1, x: 30, y: 40, title: "Smart TV", description: "65-inch 4K Smart TV with surround sound" },
            { id: 2, x: 70, y: 30, title: "Balcony Access", description: "Floor-to-ceiling doors to the balcony" }
          ]
        },
        {
          id: 2,
          title: "Master Bedroom",
          description: "Luxurious bedroom with en-suite bathroom",
          duration: 12,
          hotspots: [
            { id: 3, x: 25, y: 50, title: "Walk-in Wardrobe", description: "Spacious walk-in wardrobe with custom organizers" },
            { id: 4, x: 75, y: 60, title: "Smart Bathroom", description: "Smart mirror with weather updates and news" }
          ]
        },
        {
          id: 3,
          title: "Kitchen",
          description: "Modern kitchen with premium appliances",
          duration: 10,
          hotspots: [
            { id: 5, x: 40, y: 45, title: "Smart Refrigerator", description: "Smart fridge with touchscreen interface" },
            { id: 6, x: 60, y: 35, title: "Island Counter", description: "Spacious island with breakfast bar" }
          ]
        },
        {
          id: 4,
          title: "Swimming Pool",
          description: "Private pool with deck and seating area",
          duration: 8,
          hotspots: [
            { id: 7, x: 50, y: 30, title: "Pool Heating", description: "Temperature-controlled pool for year-round use" },
            { id: 8, x: 30, y: 70, title: "Outdoor Shower", description: "Convenient outdoor shower near the pool" }
          ]
        }
      ],
      amenities: ["Swimming Pool", "Garden", "Smart Home", "Parking", "Gym", "Security"],
      floorPlans: [
        {
          id: 1,
          name: "Ground Floor",
          image: "https://example.com/floor-plan-ground.jpg",
          area: "2500 sqft"
        },
        {
          id: 2,
          name: "First Floor",
          image: "https://example.com/floor-plan-first.jpg",
          area: "2000 sqft"
        }
      ],
      virtualStagingThemes: [
        { id: 'modern', name: 'Modern', image: 'https://example.com/modern-living.jpg' },
        { id: 'traditional', name: 'Traditional', image: 'https://example.com/traditional-living.jpg' },
        { id: 'minimalist', name: 'Minimalist', image: 'https://example.com/minimalist-living.jpg' },
        { id: 'luxury', name: 'Luxury', image: 'https://example.com/luxury-living.jpg' }
      ]
    },
    {
      id: 2,
      title: "Modern Apartment in Gachibowli",
      propertyType: "Apartment",
      price: "₹1.2 Crore",
      location: "Gachibowli, Hyderabad",
      description: "3BHK apartment with city views and modern amenities",
      videoUrl: "https://sample-videos.com/video456/mp4",
      scenes: [
        {
          id: 1,
          title: "Living Room",
          description: "Bright and airy living space with large windows",
          duration: 12,
          hotspots: [
            { id: 1, x: 40, y: 50, title: "Floor-to-ceiling Windows", description: "Energy-efficient windows with UV protection" },
            { id: 2, x: 70, y: 40, title: "Smart Lighting", description: "Adjustable lighting with mood settings" }
          ]
        },
        {
          id: 2,
          title: "Master Bedroom",
          description: "Comfortable bedroom with built-in wardrobes",
          duration: 10,
          hotspots: [
            { id: 3, x: 30, y: 60, title: "En-suite Bathroom", description: "Modern bathroom with rain shower" },
            { id: 4, x: 80, y: 50, title: "Balcony Access", description: "Private balcony with city views" }
          ]
        },
        {
          id: 3,
          title: "Kitchen",
          description: "Fully equipped kitchen with premium appliances",
          duration: 8,
          hotspots: [
            { id: 5, x: 45, y: 35, title: "Modular Kitchen", description: "Customizable storage solutions" },
            { id: 6, x: 65, y: 55, title: "Breakfast Counter", description: "Casual dining area with seating" }
          ]
        }
      ],
      amenities: ["Gym", "Swimming Pool", "Children's Play Area", "Security", "Power Backup", "Clubhouse"],
      floorPlans: [
        {
          id: 1,
          name: "Apartment Layout",
          image: "https://example.com/apartment-layout.jpg",
          area: "1800 sqft"
        }
      ],
      virtualStagingThemes: [
        { id: 'modern', name: 'Modern', image: 'https://example.com/modern-apartment.jpg' },
        { id: 'scandinavian', name: 'Scandinavian', image: 'https://example.com/scandinavian-living.jpg' },
        { id: 'industrial', name: 'Industrial', image: 'https://example.com/industrial-living.jpg' }
      ]
    },
    {
      id: 3,
      title: "Penthouse in Jubilee Hills",
      propertyType: "Penthouse",
      price: "₹5.5 Crore",
      location: "Jubilee Hills, Hyderabad",
      description: "Luxurious penthouse with panoramic city views and private terrace",
      videoUrl: "https://sample-videos.com/video789/mp4",
      scenes: [
        {
          id: 1,
          title: "Living Area",
          description: "Expansive living area with floor-to-ceiling windows",
          duration: 15,
          hotspots: [
            { id: 1, x: 35, y: 45, title: "Panoramic Views", description: "360-degree views of Hyderabad skyline" },
            { id: 2, x: 75, y: 35, title: "Smart Home System", description: "Control lights, climate, and security with voice commands" }
          ]
        },
        {
          id: 2,
          title: "Terrace",
          description: "Private terrace with outdoor seating and dining area",
          duration: 12,
          hotspots: [
            { id: 3, x: 50, y: 30, title: "Outdoor Kitchen", description: "Fully equipped outdoor kitchen for entertaining" },
            { id: 4, x: 30, y: 70, title: "Jacuzzi", description: "Relaxing jacuzzi with city views" }
          ]
        },
        {
          id: 3,
          title: "Master Suite",
          description: "Luxurious bedroom with spa-like bathroom",
          duration: 10,
          hotspots: [
            { id: 5, x: 40, y: 60, title: "Walk-in Closet", description: "Custom-designed walk-in closet with lighting" },
            { id: 6, x: 70, y: 50, title: "Smart Bathroom", description: "Smart mirror with health monitoring features" }
          ]
        }
      ],
      amenities: ["Swimming Pool", "Gym", "Concierge Service", "Security", "Private Terrace", "Smart Home"],
      floorPlans: [
        {
          id: 1,
          name: "Penthouse Layout",
          image: "https://example.com/penthouse-layout.jpg",
          area: "3500 sqft"
        }
      ],
      virtualStagingThemes: [
        { id: 'luxury', name: 'Luxury', image: 'https://example.com/luxury-penthouse.jpg' },
        { id: 'contemporary', name: 'Contemporary', image: 'https://example.com/contemporary-living.jpg' },
        { id: 'minimalist', name: 'Minimalist', image: 'https://example.com/minimalist-living.jpg' }
      ]
    }
  ];

  // Initialize tours on component mount
  useEffect(() => {
    setTours(mockTours);
    if (mockTours.length > 0 && !selectedTour) {
      setSelectedTour(mockTours[0]);
    }
  }, []);

  // Handle video playback
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
      videoRef.current.volume = volume / 100;
      videoRef.current.muted = isMuted;
    }
  }, [isPlaying, volume, isMuted]);

  // Handle scene change
  const handleSceneChange = (sceneIndex) => {
    setCurrentScene(sceneIndex);
    // In a real implementation, you would seek to the specific timestamp of the scene
  };

  // Handle hotspot click
  const handleHotspotClick = (hotspot) => {
    setSelectedHotspot(hotspot);
    setShowInfoModal(true);
  };

  // Toggle virtual staging
  const toggleVirtualStaging = () => {
    setShowVirtualStaging(!showVirtualStaging);
    setShowFloorPlan(false);
  };

  // Toggle floor plan view
  const toggleFloorPlan = () => {
    setShowFloorPlan(!showFloorPlan);
    setShowVirtualStaging(false);
  };

  // Handle staging theme change
  const handleStagingThemeChange = (theme) => {
    setSelectedStagingTheme(theme);
  };

  // Handle fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        message.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Format time (seconds to MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Virtual Property Tours</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore properties in immersive 360° tours from the comfort of your home
          </p>
        </div>

        {/* Property Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Select a Property</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <div 
                key={tour.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  selectedTour?.id === tour.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedTour(tour)}
              >
                <div className="relative">
                  <img 
                    src={tour.videoUrl} 
                    alt={tour.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-bold">{tour.title}</h3>
                    <p className="text-sm opacity-90">{tour.location}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Tag color="blue">{tour.propertyType}</Tag>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xl font-bold text-gray-900">{tour.price}</span>
                    <span className="text-sm text-gray-500">{tour.description}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tour.amenities.slice(0, 3).map((amenity, index) => (
                      <Tag key={index} color="green">{amenity}</Tag>
                    ))}
                    {tour.amenities.length > 3 && (
                      <Tag>+{tour.amenities.length - 3} more</Tag>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tour Viewer */}
        {selectedTour && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              {/* Main Video Area */}
              <div className="md:w-2/3 relative" ref={containerRef}>
                <div className="relative pt-[56.25%] bg-black">
                  {/* Video Player */}
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    src={selectedTour.videoUrl}
                    poster="https://example.com/poster.jpg"
                    onClick={() => setIsPlaying(!isPlaying)}
                  />
                  
                  {/* Virtual Staging Overlay */}
                  {showVirtualStaging && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-10">
                      <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-xl font-bold">Virtual Staging</h3>
                          <Button 
                            type="text" 
                            icon={<CloseOutlined />} 
                            onClick={toggleVirtualStaging}
                          />
                        </div>
                        <p className="text-gray-600 mb-4">Choose a staging theme to visualize the space</p>
                        <div className="grid grid-cols-2 gap-4">
                          {selectedTour.virtualStagingThemes.map((theme) => (
                            <div 
                              key={theme.id}
                              className={`border rounded-lg overflow-hidden cursor-pointer transition-all ${
                                selectedStagingTheme === theme.name ? 'ring-2 ring-blue-500' : ''
                              }`}
                              onClick={() => handleStagingThemeChange(theme.name)}
                            >
                              <img 
                                src={theme.image} 
                                alt={theme.name}
                                className="w-full h-24 object-cover"
                              />
                              <div className="p-2 text-center">
                                <span className="text-sm font-medium">{theme.name}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 flex justify-end">
                          <Button type="primary" onClick={toggleVirtualStaging}>
                            Apply Theme
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Floor Plan Overlay */}
                  {showFloorPlan && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-10">
                      <div className="bg-white rounded-lg p-6 max-w-2xl w-full">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-xl font-bold">Floor Plans</h3>
                          <Button 
                            type="text" 
                            icon={<CloseOutlined />} 
                            onClick={toggleFloorPlan}
                          />
                        </div>
                        <div className="flex mb-4 space-x-2">
                          {selectedTour.floorPlans.map((plan, index) => (
                            <Button
                              key={plan.id}
                              type={selectedFloorPlan === index ? 'primary' : 'default'}
                              onClick={() => setSelectedFloorPlan(index)}
                            >
                              {plan.name}
                            </Button>
                          ))}
                        </div>
                        <div className="bg-gray-100 rounded-lg p-4 mb-4">
                          <img 
                            src={selectedTour.floorPlans[selectedFloorPlan].image} 
                            alt={selectedTour.floorPlans[selectedFloorPlan].name}
                            className="w-full h-64 object-contain"
                          />
                        </div>
                        <div className="text-center text-gray-600">
                          Area: {selectedTour.floorPlans[selectedFloorPlan].area}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Hotspots */}
                  {selectedTour.scenes[currentScene]?.hotspots.map((hotspot) => (
                    <div
                      key={hotspot.id}
                      className="absolute w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:bg-blue-600 transition-colors"
                      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleHotspotClick(hotspot);
                      }}
                    >
                      <span className="text-white text-xs font-bold">i</span>
                    </div>
                  ))}
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center space-x-4 mb-2">
                      <Button
                        type="text"
                        icon={isPlaying ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlaying(!isPlaying);
                        }}
                        className="text-white"
                      />
                      <div className="flex-1">
                        <Slider
                          min={0}
                          max={100}
                          value={50} // In a real app, this would be the actual progress
                          tooltipVisible={false}
                          trackStyle={{ backgroundColor: '#1890ff' }}
                          handleStyle={{ borderColor: '#1890ff' }}
                        />
                      </div>
                      <div className="text-white text-sm">
                        {formatTime(120)} / {formatTime(240)} {/* Mock time values */}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Button
                          type="text"
                          icon={isMuted ? <MutedOutlined /> : <SoundOutlined />}
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted(!isMuted);
                          }}
                          className="text-white"
                        />
                        <div className="w-20">
                          <Slider
                            min={0}
                            max={100}
                            value={volume}
                            onChange={setVolume}
                            tooltipVisible={false}
                            trackStyle={{ backgroundColor: '#1890ff' }}
                            handleStyle={{ borderColor: '#1890ff' }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          type="text"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleVirtualStaging();
                          }}
                          className="text-white"
                        >
                          Virtual Staging
                        </Button>
                        <Button
                          type="text"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFloorPlan();
                          }}
                          className="text-white"
                        >
                          Floor Plan
                        </Button>
                        <Button
                          type="text"
                          icon={<FullscreenOutlined />}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFullscreen();
                          }}
                          className="text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Scene Navigation */}
              <div className="md:w-1/3 p-6 bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Tour Scenes</h2>
                <div className="space-y-4">
                  {selectedTour.scenes.map((scene, index) => (
                    <div
                      key={scene.id}
                      className={`bg-white rounded-lg shadow p-4 cursor-pointer transition-all ${
                        currentScene === index ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => handleSceneChange(index)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{scene.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{scene.description}</p>
                        </div>
                        <span className="text-sm text-gray-500">{scene.duration}s</span>
                      </div>
                      <div className="mt-2 flex justify-between items-center">
                        <div className="flex space-x-1">
                          {scene.hotspots.map(hotspot => (
                            <span key={hotspot.id} className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          ))}
                        </div>
                        <Button
                          type="text"
                          size="small"
                          icon={currentScene === index ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSceneChange(index);
                            setIsPlaying(true);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Property Info */}
                <div className="mt-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Property Information</h2>
                  <div className="bg-white rounded-lg shadow p-4">
                    <h3 className="font-bold text-lg text-gray-900">{selectedTour.title}</h3>
                    <p className="text-gray-600 mt-1">{selectedTour.location}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-900">{selectedTour.price}</span>
                      <Tag color="blue">{selectedTour.propertyType}</Tag>
                    </div>
                    <p className="text-gray-600 mt-3">{selectedTour.description}</p>
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-900 mb-2">Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTour.amenities.map((amenity, index) => (
                          <Tag key={index} color="green">{amenity}</Tag>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button type="primary" block>
                        Schedule a Visit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Hotspot Info Modal */}
        <Modal
          title={selectedHotspot?.title}
          visible={showInfoModal}
          onCancel={() => setShowInfoModal(false)}
          footer={[
            <Button key="close" onClick={() => setShowInfoModal(false)}>
              Close
            </Button>
          ]}
        >
          <p>{selectedHotspot?.description}</p>
        </Modal>
      </div>
    </div>
  );
};

export default VirtualTours;