import React from 'react';
import { Linkedin, Twitter, Mail, MapPin, Award, Users, Globe, Heart, Star, Calendar } from 'lucide-react';

const TeamProfiles = () => {
  const [activeTeamMember, setActiveTeamMember] = React.useState(null);
  const [showAllTeam, setShowAllTeam] = React.useState(false);

  const leadership = [
    {
      id: 1,
      name: 'Aziza Karimova',
      title: 'Founder & CEO',
      location: 'Tashkent, Uzbekistan',
      image: '/api/placeholder/300/300',
      bio: 'A passionate advocate for Uzbek tourism with over 15 years in hospitality management. Aziza founded UzHotels with a vision to showcase Uzbekistan\'s rich cultural heritage to the world.',
      expertise: ['Tourism Strategy', 'Cultural Heritage', 'Business Development'],
      achievements: ['Tourism Innovation Award 2023', 'Women in Business Leader 2022'],
      languages: ['Uzbek', 'English', 'Russian', 'Turkish'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'aziza@uzhotels.com'
      },
      joinedDate: '2019',
      quote: 'Every traveler who discovers Uzbekistan through our platform becomes an ambassador for our beautiful country.'
    },
    {
      id: 2,
      name: 'James Morrison',
      title: 'Chief Technology Officer',
      location: 'London, UK',
      image: '/api/placeholder/300/300',
      bio: 'Technology enthusiast with 12+ years building scalable platforms for the travel industry. James ensures our platform delivers seamless experiences for travelers worldwide.',
      expertise: ['Platform Architecture', 'Data Analytics', 'User Experience'],
      achievements: ['Tech Innovation Award 2022', 'Best Travel Platform 2023'],
      languages: ['English', 'Spanish', 'German'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'james@uzhotels.com'
      },
      joinedDate: '2020',
      quote: 'Technology should bridge cultures, not create barriers. We build platforms that connect hearts and minds.'
    },
    {
      id: 3,
      name: 'Bobur Rashidov',
      title: 'Head of Operations',
      location: 'Samarkand, Uzbekistan',
      image: '/api/placeholder/300/300',
      bio: 'Local hospitality expert with deep knowledge of Uzbek traditions and modern hotel management. Bobur ensures our partner hotels maintain the highest standards.',
      expertise: ['Hotel Operations', 'Quality Assurance', 'Partner Relations'],
      achievements: ['Excellence in Hospitality 2023', 'Partner Network Growth Award'],
      languages: ['Uzbek', 'Russian', 'English'],
      social: {
        linkedin: '#',
        email: 'bobur@uzhotels.com'
      },
      joinedDate: '2019',
      quote: 'Hospitality is in our DNA. We don\'t just provide rooms; we create memories that last a lifetime.'
    }
  ];

  const teamMembers = [
    {
      id: 4,
      name: 'Sarah Chen',
      title: 'Head of Marketing',
      location: 'Singapore',
      image: '/api/placeholder/300/300',
      department: 'Marketing',
      expertise: ['Digital Marketing', 'Brand Strategy', 'Content Creation'],
      joinedDate: '2021'
    },
    {
      id: 5,
      name: 'Dilshod Tursunov',
      title: 'Customer Success Manager',
      location: 'Bukhara, Uzbekistan',
      image: '/api/placeholder/300/300',
      department: 'Customer Success',
      expertise: ['Customer Support', 'Relationship Management', 'Local Insights'],
      joinedDate: '2020'
    },
    {
      id: 6,
      name: 'Elena Petrov',
      title: 'UX/UI Designer',
      location: 'Moscow, Russia',
      image: '/api/placeholder/300/300',
      department: 'Design',
      expertise: ['User Experience', 'Interface Design', 'User Research'],
      joinedDate: '2022'
    },
    {
      id: 7,
      name: 'Ahmad Hassan',
      title: 'Business Development',
      location: 'Dubai, UAE',
      image: '/api/placeholder/300/300',
      department: 'Business',
      expertise: ['Partnership Development', 'Market Expansion', 'Strategic Planning'],
      joinedDate: '2021'
    },
    {
      id: 8,
      name: 'Nigora Abdullayeva',
      title: 'Cultural Experience Curator',
      location: 'Khiva, Uzbekistan',
      image: '/api/placeholder/300/300',
      department: 'Culture',
      expertise: ['Cultural Programs', 'Local Partnerships', 'Experience Design'],
      joinedDate: '2022'
    },
    {
      id: 9,
      name: 'Michael Schmidt',
      title: 'Data Analyst',
      location: 'Berlin, Germany',
      image: '/api/placeholder/300/300',
      department: 'Technology',
      expertise: ['Data Analytics', 'Business Intelligence', 'Performance Optimization'],
      joinedDate: '2023'
    }
  ];

  const departments = [
    { name: 'Technology', count: 8, icon: '💻', color: 'bg-blue-100 text-blue-800' },
    { name: 'Operations', count: 6, icon: '⚙️', color: 'bg-green-100 text-green-800' },
    { name: 'Marketing', count: 4, icon: '📈', color: 'bg-purple-100 text-purple-800' },
    { name: 'Customer Success', count: 5, icon: '🎯', color: 'bg-teal-100 text-teal-800' },
    { name: 'Culture & Experience', count: 3, icon: '🎭', color: 'bg-orange-100 text-orange-800' }
  ];

  const companyStats = [
    { label: 'Team Members', value: '26', icon: Users },
    { label: 'Countries', value: '8', icon: Globe },
    { label: 'Years Experience', value: '15+', icon: Award },
    { label: 'Languages', value: '12', icon: Heart }
  ];

  const handleMemberClick = (member) => {
    setActiveTeamMember(activeTeamMember?.id === member.id ? null : member);
  };

  return (
    <div className="space-y-16">
      {/* Header */}
      <section className="text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-1 bg-gradient-to-r from-teal-600 to-blue-600 rounded"></div>
            <Users className="h-8 w-8 text-teal-600 mx-4" />
            <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            A diverse group of passionate individuals united by our love for Uzbekistan and 
            commitment to exceptional hospitality experiences.
          </p>
        </div>
      </section>

      {/* Team Stats */}
      <section className="bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50 rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {companyStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <Icon className="h-8 w-8 text-teal-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leadership Team */}
      <section>
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Leadership Team
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Visionary leaders driving our mission to showcase Uzbekistan's hospitality to the world
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {leadership.map((leader) => (
            <div key={leader.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Profile Image */}
              <div className="relative h-64">
                <div className="w-full h-full bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Users className="h-16 w-16 mx-auto mb-2" />
                    <p className="font-semibold">{leader.name}</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 rounded-lg px-3 py-1">
                  <div className="flex items-center space-x-1 text-sm">
                    <MapPin className="h-3 w-3 text-gray-600" />
                    <span className="text-gray-700 font-medium">{leader.location}</span>
                  </div>
                </div>
              </div>
              
              {/* Profile Info */}
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-1">{leader.name}</h4>
                <p className="text-teal-600 font-semibold mb-3">{leader.title}</p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{leader.bio}</p>
                
                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {leader.expertise.slice(0, 2).map((skill, index) => (
                    <span key={index} className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-sm text-gray-600 italic border-l-4 border-teal-200 pl-4 mb-4">
                  "{leader.quote}"
                </blockquote>
                
                {/* Social Links */}
                <div className="flex items-center space-x-3">
                  {leader.social.linkedin && (
                    <a href={leader.social.linkedin} className="text-gray-400 hover:text-blue-600 transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}
                  {leader.social.twitter && (
                    <a href={leader.social.twitter} className="text-gray-400 hover:text-blue-400 transition-colors">
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  <a href={`mailto:${leader.social.email}`} className="text-gray-400 hover:text-teal-600 transition-colors">
                    <Mail className="h-5 w-5" />
                  </a>
                  <div className="flex-1"></div>
                  <div className="flex items-center text-xs text-gray-500">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>Since {leader.joinedDate}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departments Overview */}
      <section className="bg-gray-50 rounded-3xl p-8 md:p-12">
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Our Departments
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Specialized teams working together to deliver exceptional experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-5 gap-6">
          {departments.map((dept, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{dept.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{dept.name}</h4>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${dept.color}`}>
                {dept.count} members
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Members */}
      <section>
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Our Amazing Team
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet the talented individuals who make UzHotels possible
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(showAllTeam ? teamMembers : teamMembers.slice(0, 6)).map((member) => (
            <div 
              key={member.id} 
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => handleMemberClick(member)}
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{member.name}</h4>
                  <p className="text-teal-600 text-sm font-medium">{member.title}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    <span>{member.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="flex flex-wrap gap-1">
                  {member.expertise.slice(0, 2).map((skill, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Joined {member.joinedDate}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {teamMembers.length > 6 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAllTeam(!showAllTeam)}
              className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold"
            >
              {showAllTeam ? 'Show Less' : `View All ${teamMembers.length} Team Members`}
            </button>
          </div>
        )}
      </section>

      {/* Join Our Team CTA */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white text-center">
        <Star className="h-16 w-16 mx-auto mb-6 opacity-90" />
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Want to Join Our Team?
        </h3>
        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          We're always looking for passionate individuals who share our vision of showcasing 
          Uzbekistan's beauty to the world. Join us in making a difference!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            View Open Positions
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-colors">
            Send Your Resume
          </button>
        </div>
      </section>

      {/* Culture & Values */}
      <section>
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Our Culture & Values
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            What makes our team special and how we work together
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '🤝', title: 'Collaboration', desc: 'We believe in the power of working together' },
            { icon: '🌟', title: 'Excellence', desc: 'We strive for excellence in everything we do' },
            { icon: '🌍', title: 'Diversity', desc: 'Our strength comes from our diverse backgrounds' },
            { icon: '💡', title: 'Innovation', desc: 'We continuously seek better ways to serve our guests' }
          ].map((value, index) => (
            <div key={index} className="text-center p-6">
              <div className="text-4xl mb-4">{value.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
              <p className="text-gray-600 text-sm">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeamProfiles;