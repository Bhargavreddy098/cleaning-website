import React from "react";
import {
  HomeOutlined,
  SearchOutlined,
  DollarOutlined,
  KeyOutlined,
} from "@ant-design/icons";

const WhatWeDo = () => {
  const services = [
    {
      id: 1,
      icon: <SearchOutlined className="text-3xl md:text-4xl" />,
      title: "Discover Your Dream Home",
      description:
        "Explore a curated selection of properties tailored to your preferences across Hyderabad.",
      color: "from-sky-400 to-sky-600",
    },
    {
      id: 2,
      icon: <HomeOutlined className="text-3xl md:text-4xl" />,
      title: "Accurate Property Valuation",
      description:
        "Get precise valuations using cutting-edge market analytics and expert insights.",
      color: "from-indigo-400 to-indigo-600",
    },
    {
      id: 3,
      icon: <DollarOutlined className="text-3xl md:text-4xl" />,
      title: "Tailored Financing Solutions",
      description:
        "Connect with leading lenders for competitive mortgage rates and flexible options.",
      color: "from-green-400 to-green-600",
    },
    {
      id: 4,
      icon: <KeyOutlined className="text-3xl md:text-4xl" />,
      title: "Effortless Closing Process",
      description:
        "Enjoy a seamless closing with expert legal support and streamlined paperwork.",
      color: "from-amber-400 to-amber-600",
    },
  ];

  const processSteps = [
    { step: "Discover", desc: "Browse our diverse property listings" },
    { step: "Select", desc: "Pick your ideal home with expert advice" },
    { step: "Finance", desc: "Secure the best loan rates available" },
    { step: "Own", desc: "Move in with ease after a smooth closing" },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 to-gray-200 overflow-hidden">
      {/* Glowing Blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute -top-20 right-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 relative inline-block">
            What We Do
            <span className="absolute left-0 bottom-0 w-full h-2 bg-blue-200 rounded-full -z-10" />
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We streamline your real estate journey with expert services at every
            stage.
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative group bg-white bg-opacity-70 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-gradient-to-r ${service.color} text-white shadow-lg`}
              >
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {service.description}
              </p>
              <a
                href="#"
                className="text-blue-500 hover:text-blue-700 text-sm font-medium flex items-center"
              >
                Learn More
                <svg
                  className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-28 bg-white shadow-xl rounded-2xl p-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-grid-pattern" />
          <h3 className="text-3xl font-bold text-center mb-12 relative z-10">
            Our Simple Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 text-white flex items-center justify-center text-xl font-bold animate-pulse-slow">
                  {i + 1}
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">
                  {step.step}
                </h4>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <div className="bg-white shadow-lg rounded-2xl inline-block px-10 py-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Find Your Dream Home?
            </h3>
            <p className="text-gray-600 max-w-xl mx-auto mb-6">
              Let our dedicated team guide you through every step of your real
              estate journey with confidence.
            </p>
            <a
              href="#"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-8 rounded-full font-semibold text-base hover:scale-105 hover:shadow-xl transition-all duration-300 inline-block"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(20px, -20px) scale(1.1);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }
        .animate-blob {
          animation: blob 8s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes pulse-slow {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s infinite;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(
              rgba(0, 0, 0, 0.05) 1px,
              transparent 1px
            ),
            linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </section>
  );
};

export default WhatWeDo;