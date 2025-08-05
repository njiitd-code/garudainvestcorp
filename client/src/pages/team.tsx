import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "A. Kumar",
      title: "Managing Partner",
      experience: "15+ years in Defence & Aerospace investments",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "A. Kumar brings over 15 years of experience in defence and aerospace investments. Previously served as Investment Director at leading PE firms, with expertise in strategic acquisitions and portfolio management."
    },
    {
      name: "P. Sharma", 
      title: "Investment Director",
      experience: "12+ years in EMS & Electronics sector",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "P. Sharma specializes in electronics manufacturing and technology investments. Former consultant at leading consulting firms with deep expertise in operational excellence and supply chain optimization."
    },
    {
      name: "R. Patel",
      title: "Portfolio Manager", 
      experience: "10+ years in Strategic Investments",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "R. Patel manages our portfolio companies and drives value creation initiatives. Previously worked at top-tier investment banks and has extensive experience in cross-border transactions and strategic partnerships."
    },
    {
      name: "S. Singh",
      title: "Operations Head",
      experience: "8+ years in Fund Operations", 
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c5c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "S. Singh oversees fund operations, compliance, and investor relations. Former VP at leading financial institutions with expertise in regulatory compliance and institutional investor management."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-navy to-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold mb-6">Our Leadership Team</h1>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Experienced professionals with deep sector expertise and proven track record 
              in strategic investments
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <img 
                    src={member.image}
                    alt={`${member.name} - ${member.title}`}
                    className="w-32 h-32 rounded-full object-cover shadow-lg" 
                  />
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-navy mb-2">{member.name}</h3>
                    <p className="text-gold font-medium text-lg mb-2">{member.title}</p>
                    <p className="text-gray-600 text-sm mb-4">{member.experience}</p>
                    <p className="text-gray-700 leading-relaxed mb-6">{member.bio}</p>
                    <div className="flex justify-center md:justify-start space-x-4">
                      <a 
                        href="#" 
                        className="text-gray-400 hover:text-navy transition-colors duration-200"
                        aria-label={`${member.name} LinkedIn profile`}
                      >
                        <Linkedin size={24} />
                      </a>
                      <a 
                        href="#" 
                        className="text-gray-400 hover:text-navy transition-colors duration-200"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail size={24} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Expertise Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-navy mb-4">Collective Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team combines decades of experience across investment banking, 
              private equity, and sector-specific operational expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Investment Experience",
                description: "Combined 45+ years of experience in private equity, venture capital, and strategic investments across target sectors",
                stat: "45+ Years"
              },
              {
                title: "Deal Flow",
                description: "Extensive network across EMS, Aerospace, and Defence sectors with access to high-quality deal flow and co-investment opportunities",
                stat: "500+ Deals"
              },
              {
                title: "Value Creation",
                description: "Proven track record of working with portfolio companies to achieve operational excellence and sustainable growth",
                stat: "25x Average"
              }
            ].map((expertise, index) => (
              <motion.div
                key={expertise.title}
                className="bg-white rounded-2xl p-8 shadow-lg text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl font-bold text-gold mb-4">{expertise.stat}</div>
                <h3 className="text-xl font-bold text-navy mb-4">{expertise.title}</h3>
                <p className="text-gray-600">{expertise.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Board Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-navy mb-4">Advisory Board</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic advisors with deep industry knowledge and government relations
            </p>
          </motion.div>

          <div className="bg-gradient-to-r from-navy to-navy-light rounded-2xl p-12 text-white text-center">
            <h3 className="text-2xl font-bold mb-6">Distinguished Industry Leaders</h3>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Our advisory board includes former defence secretaries, aerospace industry veterans, 
              electronics manufacturing experts, and senior government officials who provide strategic 
              guidance and help navigate regulatory landscapes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-gold mb-2">5+</div>
                <div className="text-gray-200">Former Government Officials</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold mb-2">10+</div>
                <div className="text-gray-200">Industry Veterans</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold mb-2">25+</div>
                <div className="text-gray-200">Subject Matter Experts</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
