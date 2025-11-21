import React from 'react';
import { Target, Compass, Heart, Globe, Users, Star } from 'lucide-react';

const MissionStatement = () => {
  const [activeGoal, setActiveGoal] = React.useState(0);

  const visionPoints = [
    {
      icon: Globe,
      title: 'Global Connection',
      description: 'To be the leading platform connecting international travelers with Uzbekistan\'s finest accommodations, fostering cultural exchange and understanding.',
      color: 'text-teal-600'
    },
    {
      icon: Heart,
      title: 'Cultural Preservation',
      description: 'To preserve and promote Uzbek hospitality traditions while supporting local communities and sustainable tourism development.',
      color: 'text-blue-600'
    },
    {
      icon: Star,
      title: 'Excellence Standard',
      description: 'To set the gold standard for hospitality services in Central Asia, ensuring every traveler experiences the best of Uzbekistan.',
      color: 'text-purple-600'
    }
  ];

  const goals = [
    {
      title: 'Expand Hotel Network',
      description: 'Partner with 300+ verified hotels across all regions of Uzbekistan by 2025',
      progress: 65,
      icon: '🏨',
      target: '300 Hotels'
    },
    {
      title: 'Enhance Digital Experience',
      description: 'Launch mobile app and advanced booking features for seamless user experience',
      progress: 80,
      icon: '📱',
      target: 'Q2 2024'
    },
    {
      title: 'Cultural Integration',
      description: 'Develop cultural experience packages with local guides and artisans',
      progress: 45,
      icon: '🎭',
      target: '50 Experiences'
    },
    {
      title: 'Sustainability Initiative',
      description: 'Implement eco-friendly practices across all partner accommodations',
      progress: 55,
      icon: '🌱',
      target: '100% Green'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Purpose-Driven',
      description: 'Every decision we make is guided by our commitment to showcasing Uzbekistan\'s beauty and supporting local communities.',
      stats: '150+ Local Partners'
    },
    {
      icon: Users,
      title: 'Guest-Centric',
      description: 'We prioritize our guests\' needs and experiences, ensuring personalized service and memorable stays.',
      stats: '4.8/5 Guest Rating'
    },
    {
      icon: Compass,
      title: 'Innovation-Led',
      description: 'We continuously innovate our platform and services to provide the most seamless booking experience.',
      stats: '99.9% Uptime'
    }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveGoal((prev) => (prev + 1) % goals.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-16">
      {/* Mission Statement Header */}
      <section className="text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-1 bg-gradient-to-r from-teal-600 to-blue-600 rounded"></div>
            <Target className="h-8 w-8 text-teal-600 mx-4" />
            <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Mission & Vision
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Empowering travelers to discover the authentic spirit of Uzbekistan through exceptional 
            hospitality experiences while supporting local communities and preserving cultural heritage.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50 rounded-3xl p-8 md:p-12">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Our Mission
          </h3>
          <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic mb-8">
            "To create meaningful connections between global travelers and the rich cultural tapestry 
            of Uzbekistan, providing authentic accommodation experiences that celebrate local traditions, 
            support community development, and inspire cultural understanding across borders."
          </blockquote>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
              <Heart className="h-4 w-4 text-white" />
            </div>
            <span className="text-gray-600 font-medium">With love from Uzbekistan</span>
          </div>
        </div>
      </section>

      {/* Vision Points */}
      <section>
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Our Vision for the Future
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We envision a world where Uzbekistan is recognized as a premier travel destination, 
            celebrated for its hospitality and cultural richness.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {visionPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gray-100 transition-colors">
                    <Icon className={`h-8 w-8 ${point.color}`} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{point.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{point.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Strategic Goals */}
      <section className="bg-gray-50 rounded-3xl p-8 md:p-12">
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Strategic Goals 2024-2025
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our roadmap for growth and impact in the Uzbekistan hospitality sector
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {goals.map((goal, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl p-6 border-2 transition-all duration-300 cursor-pointer ${
                activeGoal === index 
                  ? 'border-teal-500 shadow-lg transform scale-105' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setActiveGoal(index)}
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{goal.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-bold text-gray-900">{goal.title}</h4>
                    <span className="text-sm font-medium text-teal-600">{goal.target}</span>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">{goal.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-900">{goal.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-teal-600 to-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section>
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            What Drives Us Forward
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our core values shape our culture, guide our decisions, and define our relationships 
            with partners and guests.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-teal-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto group-hover:from-teal-200 group-hover:to-blue-200 transition-colors">
                    <Icon className="h-10 w-10 text-teal-600" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white border-2 border-teal-500 rounded-full px-3 py-1">
                    <span className="text-xs font-bold text-teal-600">{value.stats}</span>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Impact Statement */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <Globe className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Our Commitment to Uzbekistan
          </h3>
          <p className="text-lg md:text-xl leading-relaxed mb-8 opacity-90">
            Every booking made through our platform directly contributes to local economic development, 
            cultural preservation, and community empowerment. Together, we're not just promoting tourism – 
            we're building bridges between cultures and creating lasting positive impact.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">$2.5M+</div>
              <div className="opacity-90">Economic Impact</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="opacity-90">Local Jobs Supported</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">25+</div>
              <div className="opacity-90">Communities Served</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MissionStatement;