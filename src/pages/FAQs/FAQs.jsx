import React, { useState } from 'react';
import {
  CaretDownOutlined,
  CaretUpOutlined,
  QuestionCircleOutlined,
  MessageOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
import { Button, Input } from 'antd';

// FAQ categories
const faqCategories = [
  { id: 'all', name: 'All Categories' },
  { id: 'buying', name: 'Buying Property' },
  { id: 'selling', name: 'Selling Property' },
  { id: 'renting', name: 'Renting' },
  { id: 'services', name: 'Our Services' },
];

// FAQ content
const faqs = [
  {
    id: 1,
    question: 'How do I start the process of buying a property?',
    answer:
      'The process begins with getting pre-approved for a mortgage, then working with one of our agents to find properties that match your criteria.',
    category: 'buying',
  },
  {
    id: 2,
    question: 'What documents do I need to sell my property?',
    answer:
      'You\'ll need the original sale deed, property tax receipts, encumbrance certificate, identity proof, address proof, and NOC from the housing society.',
    category: 'selling',
  },
  {
    id: 3,
    question: 'How much commission do you charge for your services?',
    answer:
      'Our commission typically ranges from 1% to 2% for residential properties. We offer transparent pricing with no hidden fees.',
    category: 'services',
  },
  {
    id: 4,
    question: 'Can you help me find rental properties in Hyderabad?',
    answer:
      'Absolutely! We have an extensive database of rental properties across all major areas in Hyderabad.',
    category: 'renting',
  },
  {
    id: 5,
    question: 'How long does it typically take to sell a property?',
    answer:
      'On average, it takes 2-4 months. Well-priced properties in good locations can sell faster.',
    category: 'selling',
  },
  {
    id: 6,
    question: 'Do you provide property valuation services?',
    answer:
      'Yes, we offer complimentary property valuation services based on market trends, comparables, and more.',
    category: 'services',
  },
  {
    id: 7,
    question: 'What should I look for when buying a property?',
    answer:
      'Key factors include location, condition, legal clearances, future developments, and amenities.',
    category: 'buying',
  },
  {
    id: 8,
    question: 'Can you assist with home loans?',
    answer:
      'We partner with leading banks and financial institutions to help you secure competitive home loan rates.',
    category: 'services',
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Toggle FAQ expand/collapse
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Filter FAQs by search and category
  const filteredFaqs = faqs.filter((faq) => {
    const query = searchQuery.toLowerCase();
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      {/* Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 relative z-10 inline-block mb-4">
            Frequently Asked Questions
          </h2>
          <div className="h-3 bg-blue-100 w-40 mx-auto rounded-full mb-4" />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about buying, selling, and renting properties in Hyderabad.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-2xl mx-auto mb-12">
          <Input
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 rounded-full text-lg"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4 mb-16">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div key={faq.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all">
                <button
                  className="w-full flex justify-between items-center p-6 text-left"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  {activeIndex === index ? (
                    <CaretUpOutlined className="text-blue-500 text-xl" />
                  ) : (
                    <CaretDownOutlined className="text-gray-400 text-xl" />
                  )}
                </button>
                <div
                  className={`transition-all overflow-hidden px-6 text-gray-600 ${
                    activeIndex === index ? 'max-h-96 pb-6 pt-0 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <QuestionCircleOutlined className="text-5xl text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No FAQs Found</h3>
              <p className="text-gray-500">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-1 shadow-xl mb-8">
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our team is ready to help you with any questions you may have.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Live Chat */}
              <ContactCard
                icon={<MessageOutlined className="text-blue-500 text-2xl" />}
                title="Live Chat"
                description="Chat with our support team instantly"
                buttonText="Start Chat"
              />

              {/* Call Us */}
              <ContactCard
                icon={<PhoneOutlined className="text-green-500 text-2xl" />}
                title="Call Us"
                description="Speak directly with our experts"
                buttonText="Call Now"
                buttonClass="bg-green-500 border-green-500 hover:bg-green-600"
              />

              {/* Email Us */}
              <ContactCard
                icon={
                  <svg
                    className="w-8 h-8 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                }
                title="Email Us"
                description="Get detailed responses via email"
                buttonText="Send Email"
                buttonClass="bg-purple-500 border-purple-500 hover:bg-purple-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

// Contact Card Component
const ContactCard = ({ icon, title, description, buttonText, buttonClass = '' }) => (
  <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow duration-300">
    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
      {icon}
    </div>
    <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
    <p className="text-gray-600 text-sm mb-4">{description}</p>
    <Button type="primary" className={`rounded-full ${buttonClass}`}>
      {buttonText}
    </Button>
  </div>
);

export default FAQs;
