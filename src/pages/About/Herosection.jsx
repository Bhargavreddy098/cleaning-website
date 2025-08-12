import React from "react";
import { TrophyOutlined, TeamOutlined, HomeOutlined, CheckCircleOutlined } from "@ant-design/icons";

const Herosection = () => {
  // Team members data
  const teamMembers = [
    {
      id: 1,
      name: "Ashish",
      position: "Founder & CEO",
      bio: "With over 20 years in real estate, Rajesh drives our mission to revolutionize property buying in Hyderabad.",
      image: "/Ashish.jpeg",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 2,
      name: "Sai Kotesh",
      position: "Head of Sales",
      bio: "Sai Kotesh's negotiation skills and market expertise have guided thousands to their dream homes since 2015.",
      image: "/saikotesh.webp",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 3,
      name: "Sai ",
      position: "Operations Director",
      bio: "Sai  oversees seamless operations, ensuring top-tier service across all Hyderabad branches.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 4,
      name: "Neha Singh",
      position: "Marketing Head",
      bio: "Neha's creative campaigns have elevated our brand as Hyderabad's leading real estate agency.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
  ];

  // Company values
  const values = [
    {
      id: 1,
      title: "Integrity",
      description: "We uphold transparency and honesty in every transaction as of August 05, 2025.",
      icon: <CheckCircleOutlined className="text-3xl" />,
    },
    {
      id: 2,
      title: "Excellence",
      description: "We deliver exceptional service to every client and property listing.",
      icon: <TrophyOutlined className="text-3xl" />,
    },
    {
      id: 3,
      title: "Innovation",
      description: "We leverage technology to enhance your real estate journey.",
      icon: <HomeOutlined className="text-3xl" />,
    },
    {
      id: 4,
      title: "Teamwork",
      description: "Our collaborative approach ensures the best outcomes for you.",
      icon: <TeamOutlined className="text-3xl" />,
    },
  ];

  // Company stats
  const stats = [
    { value: "17", label: "Years Experience" },
    { value: "12K+", label: "Properties Sold" },
    { value: "9K+", label: "Happy Clients" },
    { value: "60+", label: "Expert Agents" },
  ];

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden" aria-label="About Us Section">
      {/* Background Decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-16 left-8 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute bottom-16 right-8 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 relative inline-block">
            <span className="relative z-10">About Us</span>
            <span className="absolute bottom-2 left-0 right-0 h-3 bg-blue-200 rounded-full -z-1"></span>
          </h2>
          <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto">
            Hyderabad Homes is your trusted real estate partner, offering personalized service and expertise to find your perfect home as of August 05, 2025, 03:19 PM IST.
          </p>
        </div>

        {/* Company Story */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 mb-16 relative overflow-hidden transform transition-all duration-500 hover:shadow-2xl">
          <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full transform translate-x-1/2 -translate-y-1/2 z-0 opacity-50" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
              <p className="text-gray-600 mb-4">
                Founded in 2008, Hyderabad Homes started with a vision to simplify real estate. Today, we're a leading agency in Hyderabad, blending technology with trust.
              </p>
              <p className="text-gray-600 mb-6">
                Our expert team knows Hyderabad's markets inside out, ensuring you find a home that fits your lifestyle. Join us on this journey!
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#team"
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                  aria-label="Meet Our Team"
                >
                  Meet Our Team
                </a>
                <a
                  href="#mission"
                  className="border-2 border-blue-500 text-blue-500 hover:bg-blue-50 font-bold py-3 px-6 rounded-full transition-all duration-300"
                  aria-label="Learn Our Mission"
                >
                  Our Mission
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-lg transform transition-transform duration-500 hover:scale-105">
                <img
                  src="https://media.istockphoto.com/id/1363104989/photo/diverse-team-of-professional-businesspeople-meeting-in-the-office-conference-room-creative.jpg?s=612x612&w=0&k=20&c=TGdAKum3fkCmS0R57vk7tbZaGkQ_Lc9EC2uvOhTowIE="
                  alt="Real Estate Office"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-yellow-400 rounded-lg transform rotate-12 shadow-lg opacity-50" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-green-400 rounded-full shadow-lg opacity-50" />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 transform hover:scale-105"
              aria-label={`${stat.value} ${stat.label}`}
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.id}
                className="bg-white rounded-2xl shadow-md p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100 transform hover:scale-105"
                aria-label={`${value.title} Value`}
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white mb-4 shadow-md transform transition-transform duration-300 hover:scale-110">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm md:text-base">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div id="team" className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Leadership Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-100 transform hover:-translate-y-2"
                aria-label={`${member.name} Profile`}
              >
                <div className="relative h-60">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h4 className="text-xl font-bold">{member.name}</h4>
                    <p className="text-blue-200">{member.position}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm md:text-base">{member.bio}</p>
                  <div className="flex space-x-3 justify-center">
                    <a
                      href={member.social.linkedin}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-500 hover:text-white transition-colors duration-300 transform hover:scale-110"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
                      aria-label="Twitter"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    </a>
                    <a
                      href={member.social.instagram}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-500 hover:text-white transition-colors duration-300 transform hover:scale-110"
                      aria-label="Instagram"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-block rounded-xl p-1 bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse">
            <div className="bg-white rounded-xl p-6 md:p-10 transform transition-all duration-300 hover:scale-105">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Ready to Experience the Difference?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-sm md:text-base">
                Join over 9,000 satisfied clients who trusted us to find their ideal homes.
              </p>
              <a
                href="#contact"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                aria-label="Get In Touch"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -20px) scale(1.1); }
          100% { transform: translate(0, 0) scale(1); }
        }
        .animate-blob { animation: blob 8s infinite ease-in-out; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
};

export default Herosection;