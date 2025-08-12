// Price.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckOutlined,
  HeartOutlined,
  CreditCardOutlined,
  BankOutlined,
  WalletOutlined,
  MobileOutlined,
} from '@ant-design/icons';
import { Button, Card, message } from 'antd';

// Mock user preferences and properties (replace with real API as needed)
const mockUserPreferences = {
  budget: 2000000,
  preferredLocations: ['Gachibowli', 'Madhapur', 'Kondapur'],
  propertyType: 'Apartment',
  bedrooms: 2,
  amenities: ['Parking', 'Gym', 'Swimming Pool'],
  moveInDate: 'Within 3 months',
};

const mockProperties = [
  {
    id: 1,
    title: 'Luxury Apartment in Gachibowli',
    price: 1800000,
    location: 'Gachibowli',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security'],
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Modern Flat in Madhapur',
    price: 2200000,
    location: 'Madhapur',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    amenities: ['Parking', 'Gym', 'Power Backup'],
    image: 'https://media.istockphoto.com/id/1464598410/photo/a-study-room-with-a-desk-and-a-chair.jpg?s=612x612&w=0&k=20&c=G-CLP5hctf9luroQiCmQ5uHs-Vcmm4_ie3um7v_raUA=',
  },
  {
    id: 3,
    title: 'Spacious Apartment in Kondapur',
    price: 1900000,
    location: 'Kondapur',
    type: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1300,
    amenities: ['Parking', 'Swimming Pool', "Children's Play Area"],
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
  },
];


// Match scoring utility
const calculateMatchScore = (property, preferences) => {
  let score = 0;
  if (property.price <= preferences.budget * 1.1 && property.price >= preferences.budget * 0.8) score += 30;
  if (preferences.preferredLocations.includes(property.location)) score += 25;
  if (property.type === preferences.propertyType) score += 15;
  if (property.bedrooms === preferences.bedrooms) score += 15;
  const matchingAmenities = property.amenities.filter((a) => preferences.amenities.includes(a));
  score += (matchingAmenities.length / preferences.amenities.length) * 15;
  return Math.round(score);
};

// Main Price component
const Price = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [userPreferences, setUserPreferences] = useState(null);
  const [recommendedProperties, setRecommendedProperties] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(false);
  const navigate = useNavigate();

  const getRecommendations = () => {
    setLoadingRecs(true);
    setTimeout(() => {
      const scored = mockProperties.map((prop) => ({
        ...prop,
        matchScore: calculateMatchScore(prop, mockUserPreferences),
      }));
      const top3 = scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
      setRecommendedProperties(top3);
      setLoadingRecs(false);
      localStorage.setItem('userPreferences', JSON.stringify(mockUserPreferences));
    }, 800);
  };

  useEffect(() => {
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
      setUserPreferences(JSON.parse(saved));
      getRecommendations();
    }
  }, []);

  const handlePlanSelection = (plan) => {
    localStorage.setItem('selectedPlan', JSON.stringify({ ...plan, billingCycle }));
    message.success(`You've selected the ${plan.name} plan.`);
    setTimeout(() => navigate('/banking'), 1200);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('userPreferences', JSON.stringify(mockUserPreferences));
    message.success('Preferences saved! Getting recommendations...');
    getRecommendations();
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden relative">
      <RecommendationPanel
        userPreferences={userPreferences}
        recommendedProperties={recommendedProperties}
        loading={loadingRecs}
        onSave={handleSavePreferences}
      />
      <BillingToggle billingCycle={billingCycle} onChange={setBillingCycle} />
      <PricingPlansSection billingCycle={billingCycle} onPlanSelect={handlePlanSelection} />
      <AdditionalServicesSection />
      <PaymentMethodsSection />
      <FAQCallToAction />
      <BlobBackgrounds />
    </section>
  );
};

export default Price;

/*================ Subcomponents =================*/

// Background blobs
const BlobBackgrounds = () => (
  <div className="absolute inset-0 z-0">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
    <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
    <style jsx>{`
      @keyframes blob {
        0%,
        100% {
          transform: translate(0, 0) scale(1);
        }
        33% {
          transform: translate(30px, -50px) scale(1.1);
        }
        66% {
          transform: translate(-20px, 20px) scale(0.9);
        }
      }
      .animate-blob {
        animation: blob 7s infinite;
      }
      .animation-delay-2000 {
        animation-delay: 2s;
      }
    `}</style>
  </div>
);

// Recommendation panel
const RecommendationPanel = ({ userPreferences, recommendedProperties, loading, onSave }) => (
  <div className="bg-white rounded-3xl shadow-xl p-8 mb-16 relative z-10">
    <div className="flex flex-col md:flex-row justify-between items-start mb-8">
      <div className="mb-6 md:mb-0 md:mr-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Personalized Property Recommendations</h3>
        <p className="text-gray-600 mb-6">
          Based on your preferences, here are properties we think you'll love:
        </p>
        {userPreferences && (
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Your Preferences:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <div><span className="text-gray-500">Budget:</span> ₹{(userPreferences.budget / 100000).toFixed(1)}L</div>
              <div><span className="text-gray-500">Locations:</span> {userPreferences.preferredLocations.join(', ')}</div>
              <div><span className="text-gray-500">Type:</span> {userPreferences.propertyType}</div>
              <div><span className="text-gray-500">Bedrooms:</span> {userPreferences.bedrooms}</div>
            </div>
          </div>
        )}
        <Button type="primary" icon={<HeartOutlined />} className="mt-4" onClick={onSave}>
          Update Preferences
        </Button>
      </div>
      <div className="flex-1">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto" />
            <p className="mt-4 text-gray-600">Finding your perfect properties...</p>
          </div>
        ) : recommendedProperties.length ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedProperties.map((property) => (
              <Card
                key={property.id}
                hoverable
                cover={<img alt={property.title} src={property.image} className="h-40 object-cover" />}
                className="h-full"
              >
                <Card.Meta
                  title={property.title}
                  description={
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-bold text-blue-600">₹{(property.price / 100000).toFixed(1)}L</span>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {property.matchScore}% Match
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {property.location} • {property.bedrooms} BHK • {property.area} sqft
                      </div>
                    </div>
                  }
                />
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">Save your preferences to see recommendations.</p>
          </div>
        )}
      </div>
    </div>
  </div>
);

// Billing cycle toggle
const BillingToggle = ({ billingCycle, onChange }) => (
  <div className="flex justify-center mb-12 relative z-10">
    <div className="inline-flex bg-white rounded-full p-1 shadow-md">
      {['monthly', 'yearly'].map((cycle) => (
        <button
          key={cycle}
          onClick={() => onChange(cycle)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${billingCycle === cycle
            ? 'bg-blue-500 text-white shadow-md'
            : 'text-gray-600 hover:text-gray-900'
            }`}
        >
          {cycle === 'monthly' ? 'Monthly Billing' : 'Yearly Billing'}
          {cycle === 'yearly' && (
            <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">Save 17%</span>
          )}
        </button>
      ))}
    </div>
  </div>
);

// Pricing plans
const PricingPlansSection = ({ billingCycle, onPlanSelect }) => {
  const plans = [
    {
      id: 1,
      name: 'Starter',
      monthlyPrice: 99,
      yearlyPrice: 990,
      description: 'Perfect for individual property owners',
      features: ['List 1 Property', 'Basic Analytics', 'Email Support', '5 Property Photos', 'Standard Listing Duration'],
      popular: false,
    },
    {
      id: 2,
      name: 'Professional',
      monthlyPrice: 199,
      yearlyPrice: 1990,
      description: 'Ideal for real estate agents',
      features: [
        'List 5 Properties',
        'Advanced Analytics',
        'Priority Support',
        '15 Property Photos',
        'Featured Listings',
        'Virtual Tour Support',
      ],
      popular: true,
    },
    {
      id: 3,
      name: 'Enterprise',
      monthlyPrice: 399,
      yearlyPrice: 3990,
      description: 'For agencies and large portfolios',
      features: [
        'Unlimited Properties',
        'Custom Analytics Dashboard',
        '24/7 Phone Support',
        'Unlimited Photos',
        'Premium Placement',
        'Dedicated Account Manager',
        'API Access',
        'Custom Branding',
      ],
      popular: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 relative z-10">
      {plans.map((plan) => {
        const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
        const period = billingCycle === 'monthly' ? 'month' : 'year';
        return (
          <div
            key={plan.id}
            className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl ${plan.popular ? 'ring-2 ring-blue-500 transform md:-translate-y-4' : ''
              }`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-2 text-sm font-bold">
                MOST POPULAR
              </div>
            )}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
              <p className="text-gray-600 mt-1">{plan.description}</p>
              <div className="flex items-baseline mb-6 mt-4">
                <span className="text-4xl font-bold text-gray-900">₹{price}</span>
                <span className="text-gray-600 ml-2">/{period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckOutlined className="text-green-500 mt-1 mr-3" />
                    <span className="text-gray-600">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button
                type={plan.popular ? 'primary' : 'default'}
                size="large"
                className={`w-full h-12 rounded-lg font-semibold ${plan.popular
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 border-0 hover:from-blue-600 hover:to-blue-700'
                  : 'border-gray-300 text-gray-900 hover:bg-gray-50'
                  }`}
                onClick={() => onPlanSelect({ name: plan.name, price, period })}
              >
                {plan.popular ? 'Get Started' : 'Choose Plan'}
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Additional services
const AdditionalServicesSection = () => {
  const services = [
    { title: 'Professional Photography', price: 150, description: 'High-quality photos to showcase your property' },
    { title: 'Virtual Tour', price: 250, description: '360° virtual tour for immersive viewing' },
    { title: 'Floor Plan Design', price: 100, description: 'Detailed floor plans for better visualization' },
    { title: 'Premium Listing', price: 50, description: 'Highlight your property on top search results' },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16 relative z-10">
      <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Additional Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((svc, idx) => (
          <div key={idx} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-gray-900">{svc.title}</h4>
              <div className="text-lg font-bold text-blue-600">₹{svc.price}</div>
            </div>
            <p className="text-gray-600 text-sm mb-4">{svc.description}</p>
            <Button type="link" className="text-blue-500 p-0 h-auto font-medium hover:text-blue-700">
              Learn More →
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Payment methods
const PaymentMethodsSection = () => {
  const methods = [
    {
      id: 1,
      name: 'Credit/Debit Cards',
      icon: <CreditCardOutlined className="text-2xl" />,
      description: 'Visa, Mastercard, American Express',
      popular: true,
    },
    { id: 2, name: 'Bank Transfer', icon: <BankOutlined className="text-2xl" />, description: 'Direct bank transfers for enterprise plans', popular: true },
    { id: 3, name: 'Digital Wallets', icon: <WalletOutlined className="text-2xl" />, description: 'PayPal, Google Pay, Apple Pay', popular: false },
    { id: 4, name: 'UPI', icon: <MobileOutlined className="text-2xl" />, description: 'UPI for instant transfers', popular: true },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16 relative z-10">
      <h3 className="text-3xl font-bold text-center text-gray-900 mb-4">Flexible Payment Options</h3>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        We accept multiple payment methods to make your transaction as smooth as possible.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {methods.map((m) => (
          <div key={m.id} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow duration-300 text-center">
            <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white mb-4">
              {m.icon}
            </div>
            <h4 className="font-bold text-gray-900 mb-2">{m.name}</h4>
            <p className="text-gray-600 text-sm mb-4">{m.description}</p>
            {m.popular && (
              <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                Popular
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-10 p-6 bg-blue-50 rounded-2xl">
        <h4 className="font-bold text-gray-900 mb-2">Secure Transactions</h4>
        <p className="text-gray-600 text-sm">
          Payments are encrypted via 256‑bit SSL. We do not store payment info on our servers.
        </p>
      </div>
    </div>
  );
};

// Final call-to-action
const FAQCallToAction = () => (
  <div className="mt-16 text-center relative z-10">
    <div className="inline-block rounded-2xl p-1">
      <div className="bg-white rounded-2xl p-8 md:p-12">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Our support team is here to help you choose the perfect plan.
        </p>
        <Button type="primary" size="large" className="bg-gradient-to-r from-blue-500 to-blue-600 border-0 rounded-full font-semibold h-12 px-8">
          Contact Sales
        </Button>
      </div>
    </div>
  </div>
);
