import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, MessageCircle, ExternalLink, Share2, Users, Heart } from 'lucide-react';

const SocialMediaLinks = () => {
  const [followCounts, setFollowCounts] = React.useState({
    facebook: 0,
    twitter: 0,
    instagram: 0,
    linkedin: 0,
    youtube: 0,
    telegram: 0
  });
  
  const [isSharing, setIsSharing] = React.useState(false);
  const [hoveredPlatform, setHoveredPlatform] = React.useState(null);

  const targetCounts = {
    facebook: 25400,
    twitter: 18200,
    instagram: 32100,
    linkedin: 8600,
    youtube: 12300,
    telegram: 15800
  };

  React.useEffect(() => {
    // Animate follower counts
    const animateCount = (platform, target) => {
      const duration = 2000;
      const increment = target / (duration / 50);
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        setFollowCounts(prev => ({
          ...prev,
          [platform]: Math.floor(current)
        }));
      }, 50);
    };

    // Start animations with delays
    Object.entries(targetCounts).forEach(([platform, target], index) => {
      setTimeout(() => {
        animateCount(platform, target);
      }, index * 200);
    });
  }, []);

  const socialPlatforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/uzhotels',
      color: 'bg-blue-600 hover:bg-blue-700',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      description: 'Latest updates, travel tips, and hotel features',
      followers: followCounts.facebook,
      engagement: '4.8%',
      posts: 342
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/uzhotels',
      color: 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700',
      textColor: 'text-pink-600',
      bgColor: 'bg-pink-50 hover:bg-pink-100',
      description: 'Beautiful photos of Uzbekistan hotels and destinations',
      followers: followCounts.instagram,
      engagement: '6.2%',
      posts: 587
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/uzhotels',
      color: 'bg-sky-500 hover:bg-sky-600',
      textColor: 'text-sky-600',
      bgColor: 'bg-sky-50 hover:bg-sky-100',
      description: 'Real-time updates, customer service, and travel news',
      followers: followCounts.twitter,
      engagement: '3.4%',
      posts: 891
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/company/uzhotels',
      color: 'bg-blue-700 hover:bg-blue-800',
      textColor: 'text-blue-700',
      bgColor: 'bg-blue-50 hover:bg-blue-100',
      description: 'Business updates, career opportunities, and industry insights',
      followers: followCounts.linkedin,
      engagement: '5.1%',
      posts: 156
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/uzhotels',
      color: 'bg-red-600 hover:bg-red-700',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100',
      description: 'Virtual hotel tours, travel guides, and destination videos',
      followers: followCounts.youtube,
      engagement: '7.8%',
      posts: 89
    },
    {
      id: 'telegram',
      name: 'Telegram',
      icon: MessageCircle,
      url: 'https://t.me/uzhotels',
      color: 'bg-teal-600 hover:bg-teal-700',
      textColor: 'text-teal-600',
      bgColor: 'bg-teal-50 hover:bg-teal-100',
      description: 'Instant updates, exclusive offers, and customer support',
      followers: followCounts.telegram,
      engagement: '8.5%',
      posts: 234
    }
  ];

  const communityStats = [
    {
      icon: Users,
      label: 'Total Community',
      value: Object.values(followCounts).reduce((sum, count) => sum + count, 0).toLocaleString(),
      color: 'text-teal-600'
    },
    {
      icon: Heart,
      label: 'Avg. Engagement',
      value: '5.8%',
      color: 'text-pink-600'
    },
    {
      icon: Share2,
      label: 'Monthly Reach',
      value: '2.1M',
      color: 'text-blue-600'
    }
  ];

  const recentPosts = [
    {
      platform: 'instagram',
      content: 'Stunning sunrise view from Registan Square in Samarkand 🌅',
      time: '2 hours ago',
      likes: 1247,
      comments: 89
    },
    {
      platform: 'facebook',
      content: 'New luxury hotel opens in historic Bukhara with traditional architecture',
      time: '5 hours ago',
      likes: 892,
      comments: 134
    },
    {
      platform: 'twitter',
      content: 'Travel tip: Best time to visit Uzbekistan is spring and autumn for perfect weather! #TravelTips',
      time: '8 hours ago',
      likes: 456,
      comments: 67
    }
  ];

  const handleSocialClick = (platform) => {
    window.open(platform.url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    setIsSharing(true);
    
    const shareData = {
      title: 'UzHotels - Discover Amazing Hotels in Uzbekistan',
      text: 'Find the perfect hotel for your journey through the Silk Road\'s most enchanting destinations.',
      url: window.location.origin
    };

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(window.location.origin);
        alert('Link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(window.location.origin);
        alert('Link copied to clipboard!');
      } catch (clipError) {
        console.error('Clipboard error:', clipError);
      }
    }
    
    setTimeout(() => setIsSharing(false), 1000);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Share2 className="h-8 w-8 text-teal-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Connect With Us
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Stay updated with the latest news, travel tips, and exclusive offers. 
          Join our growing community of travel enthusiasts!
        </p>
      </div>

      {/* Community Stats */}
      <div className="bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50 rounded-2xl p-6">
        <div className="grid grid-cols-3 gap-6 text-center">
          {communityStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="">
                <Icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Social Media Platforms */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {socialPlatforms.map((platform) => {
          const Icon = platform.icon;
          return (
            <div
              key={platform.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onMouseEnter={() => setHoveredPlatform(platform.id)}
              onMouseLeave={() => setHoveredPlatform(null)}
              onClick={() => handleSocialClick(platform)}
            >
              {/* Platform Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${platform.bgColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-6 w-6 ${platform.textColor}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{platform.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{formatNumber(platform.followers)} followers</span>
                      <span>•</span>
                      <span>{platform.engagement} engagement</span>
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
              </div>

              {/* Platform Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {platform.description}
              </p>

              {/* Platform Stats */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{platform.posts} posts</span>
                <button
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${platform.color} text-white`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSocialClick(platform);
                  }}
                >
                  Follow
                </button>
              </div>

              {/* Hover Animation */}
              {hoveredPlatform === platform.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 -translate-x-full animate-pulse"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent Social Posts */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Recent Updates</h3>
          <button className="text-teal-600 hover:text-teal-700 font-medium text-sm flex items-center space-x-1">
            <span>View All</span>
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
        
        <div className="space-y-4">
          {recentPosts.map((post, index) => {
            const platform = socialPlatforms.find(p => p.id === post.platform);
            const Icon = platform?.icon || MessageCircle;
            
            return (
              <div key={index} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 ${platform?.bgColor || 'bg-gray-100'} rounded-full flex items-center justify-center`}>
                    <Icon className={`h-4 w-4 ${platform?.textColor || 'text-gray-600'}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-medium text-gray-900 capitalize">{post.platform}</span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-500">{post.time}</span>
                    </div>
                    <p className="text-gray-700 mb-3">{post.content}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4" />
                        <span>{post.likes.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Share Section */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-6 text-white text-center">
        <Share2 className="h-12 w-12 mx-auto mb-4 opacity-90" />
        <h3 className="text-xl font-bold mb-2">Share UzHotels</h3>
        <p className="opacity-90 mb-6">
          Help your friends discover amazing hotels in Uzbekistan!
        </p>
        <button
          onClick={handleShare}
          disabled={isSharing}
          className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 flex items-center space-x-2 mx-auto"
        >
          {isSharing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-teal-600"></div>
              <span>Sharing...</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              <span>Share with Friends</span>
            </>
          )}
        </button>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Stay in the Loop
          </h3>
          <p className="text-gray-600 mb-6">
            Get exclusive updates, travel tips, and special offers delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex space-x-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaLinks;