import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Zap, 
  Leaf, 
  TrendingUp, 
  DollarSign, 
  Settings,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  Users,
  Building2
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Dummy data for charts and analytics
  const cityWiseData = [
    { city: 'Karachi', installations: 1250, percentage: 35 },
    { city: 'Lahore', installations: 980, percentage: 28 },
    { city: 'Islamabad', installations: 750, percentage: 21 },
    { city: 'Faisalabad', installations: 320, percentage: 9 },
    { city: 'Rawalpindi', installations: 200, percentage: 6 },
    { city: 'Others', installations: 50, percentage: 1 }
  ];

  const overviewStats = {
    totalPanels: 125000,
    totalMW: 450,
    dailyProduction: 2800,
    co2Saved: 1250000,
    treesEquivalent: 8500,
    activeSystems: 3500,
    inverterCapacity: 2800,
    totalHybrid: 2800,
    totalPV: 122200
  };

  const dailyProductionData = [
    { day: 'Mon', production: 2800 },
    { day: 'Tue', production: 3200 },
    { day: 'Wed', production: 2900 },
    { day: 'Thu', production: 3500 },
    { day: 'Fri', production: 3100 },
    { day: 'Sat', production: 2700 },
    { day: 'Sun', production: 2600 }
  ];

  const inverterData = [
    { type: '5kW', count: 1200, percentage: 40 },
    { type: '10kW', count: 900, percentage: 30 },
    { type: '15kW', count: 600, percentage: 20 },
    { type: '20kW+', count: 300, percentage: 10 }
  ];

  const AnimatedCounter = ({ end, duration = 2000, prefix = '', suffix = '' }: { end: number; duration?: number; prefix?: string; suffix?: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }, [end, duration]);

    return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
  };

  const BarChart = ({ data, maxValue, color = 'bg-gradient-to-r from-primary-500 to-accent-500' }: { data: any[]; maxValue: number; color?: string }) => (
    <div className="space-y-3">
      {data.map((item, index) => (
        <div key={index} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-text-primary">{item.city || item.type || item.day}</span>
            <span className="text-text-secondary">{item.installations || item.count || item.production?.toLocaleString()}</span>
          </div>
          <div className="w-full bg-background-graphite rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${color} transition-all duration-1000 ease-out`}
              style={{ 
                width: `${((item.installations || item.count || item.production) / maxValue) * 100}%`,
                animationDelay: `${index * 100}ms`
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );

  const PieChartComponent = ({ data, colors }: { data: any[]; colors: string[] }) => {
    const total = data.reduce((sum, item) => sum + (item.installations || item.count), 0);
    let cumulativePercentage = 0;

    return (
      <div className="relative w-48 h-48 mx-auto">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {data.map((item, index) => {
            const percentage = ((item.installations || item.count) / total) * 100;
            const startAngle = cumulativePercentage * 3.6;
            const endAngle = (cumulativePercentage + percentage) * 3.6;
            cumulativePercentage += percentage;

            const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
            const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
            const x2 = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
            const y2 = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
            const largeArcFlag = percentage > 50 ? 1 : 0;

            return (
              <path
                key={index}
                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                fill={colors[index % colors.length]}
                className="transition-all duration-500 hover:opacity-80"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">
              <AnimatedCounter end={total} />
            </div>
            <div className="text-sm text-text-secondary">Total</div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-navy flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Loading Dashboard</h2>
          <p className="text-text-secondary">Analyzing solar intelligence data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-navy">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-background-navy via-background-graphite to-background-navy py-20">
        <div className="absolute inset-0 bg-gradient-primary opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">
              Solar Intelligence
              <span className="block bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
                Dashboard
              </span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Real-time analytics and insights from Pakistan's leading smart solar platform
            </p>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="py-16 bg-background-graphite">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12 animate-fade-up">
            System Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-background-navy rounded-2xl p-6 text-center hover-lift card-zoom">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.totalPanels} />
              </h3>
              <p className="text-text-secondary">Total Panels Installed</p>
            </div>

            <div className="bg-background-navy rounded-2xl p-6 text-center hover-lift card-zoom">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.totalMW} suffix=" MW" />
              </h3>
              <p className="text-text-secondary">Total Capacity</p>
            </div>

            <div className="bg-background-navy rounded-2xl p-6 text-center hover-lift card-zoom">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.co2Saved} suffix=" kg" />
              </h3>
              <p className="text-text-secondary">CO₂ Saved</p>
            </div>

            <div className="bg-background-navy rounded-2xl p-6 text-center hover-lift card-zoom">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.totalHybrid} />
              </h3>
              <p className="text-text-secondary">Hybrid Systems</p>
            </div>
          </div>
        </div>
      </div>

      {/* Installation Breakdown Section */}
      <div className="py-16 bg-background-graphite">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12 animate-fade-up">
            Installation Breakdown
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-background-navy rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <Zap className="w-8 h-8 text-primary-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">Total PV Installations</h3>
              </div>
              <div className="text-4xl font-bold text-primary-500 mb-4">
                <AnimatedCounter end={overviewStats.totalPV} />
              </div>
              <p className="text-text-secondary leading-relaxed">
                Our photovoltaic installations span across Pakistan, providing clean energy to thousands of homes and businesses. Each panel contributes to our nation's renewable energy goals.
              </p>
            </div>

            <div className="bg-background-navy rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <Settings className="w-8 h-8 text-accent-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">Hybrid Systems</h3>
              </div>
              <div className="text-4xl font-bold text-accent-500 mb-4">
                <AnimatedCounter end={overviewStats.totalHybrid} />
              </div>
              <p className="text-text-secondary leading-relaxed">
                Advanced hybrid systems combining solar panels with battery storage, ensuring uninterrupted power supply even during grid outages. Perfect for critical applications.
              </p>
            </div>

            <div className="bg-background-navy rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <Activity className="w-8 h-8 text-green-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">Total Capacity</h3>
              </div>
              <div className="text-4xl font-bold text-green-500 mb-4">
                <AnimatedCounter end={overviewStats.totalMW} suffix=" MW" />
              </div>
              <p className="text-text-secondary leading-relaxed">
                Combined capacity of all our solar installations, generating clean electricity equivalent to powering entire neighborhoods while reducing carbon footprint.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="py-16 bg-background-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* City Wise Installations */}
            <div className="bg-background-graphite rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <MapPin className="w-6 h-6 text-primary-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">City Wise Installations</h3>
              </div>
              <BarChart 
                data={cityWiseData} 
                maxValue={Math.max(...cityWiseData.map(d => d.installations))}
                color="bg-gradient-to-r from-primary-500 to-accent-500"
              />
            </div>

            {/* Daily Production */}
            <div className="bg-background-graphite rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <TrendingUp className="w-6 h-6 text-accent-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">Daily Production (kWh)</h3>
              </div>
              <BarChart 
                data={dailyProductionData} 
                maxValue={Math.max(...dailyProductionData.map(d => d.production))}
                color="bg-gradient-to-r from-accent-500 to-primary-500"
              />
            </div>

            {/* Inverter Capacity Distribution */}
            <div className="bg-background-graphite rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <Settings className="w-6 h-6 text-primary-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">Inverter Capacity</h3>
              </div>
              <PieChartComponent 
                data={inverterData} 
                colors={['#3B82F6', '#10B981', '#F59E0B', '#EF4444']}
              />
              <div className="mt-6 space-y-2">
                {inverterData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <div 
                        className="w-4 h-4 rounded-full mr-3"
                        style={{ backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index] }}
                      />
                      <span className="text-text-primary">{item.type}</span>
                    </div>
                    <span className="text-text-secondary">{item.count} units</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Environmental Impact */}
            <div className="bg-background-graphite rounded-2xl p-8 hover-lift card-zoom">
              <div className="flex items-center mb-6">
                <Leaf className="w-6 h-6 text-green-500 mr-3" />
                <h3 className="text-2xl font-bold text-text-primary">Environmental Impact</h3>
              </div>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-500 mb-2">
                    <AnimatedCounter end={overviewStats.treesEquivalent} />
                  </div>
                  <p className="text-text-secondary">Trees Equivalent Planted</p>
                </div>
                <div className="w-full bg-background-navy rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-4 rounded-full transition-all duration-2000"
                    style={{ width: '85%' }}
                  />
                </div>
                <p className="text-sm text-text-secondary text-center">
                  Carbon footprint reduced by 85% across all installations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Stats */}
      <div className="py-16 bg-background-graphite">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12 animate-fade-up">
            Live System Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-background-navy rounded-2xl p-8 text-center hover-lift card-zoom">
              <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Activity className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.activeSystems} />
              </h3>
              <p className="text-text-secondary">Active Solar Systems</p>
              <div className="mt-4 text-sm text-green-500 font-medium">
                ✓ All systems operational
              </div>
              <p className="mt-4 text-xs text-text-secondary leading-relaxed">
                Our smart monitoring system ensures 99.9% uptime across all installations. Real-time diagnostics and predictive maintenance keep your solar investment running optimally.
              </p>
            </div>

            <div className="bg-background-navy rounded-2xl p-8 text-center hover-lift card-zoom">
              <div className="w-20 h-20 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.dailyProduction} suffix=" kWh" />
              </h3>
              <p className="text-text-secondary">Today's Production</p>
              <div className="mt-4 text-sm text-accent-500 font-medium">
                +12% from yesterday
              </div>
              <p className="mt-4 text-xs text-text-secondary leading-relaxed">
                Peak production hours show excellent performance with smart tracking systems maximizing energy harvest. Weather conditions and system efficiency are continuously optimized.
              </p>
            </div>

            <div className="bg-background-navy rounded-2xl p-8 text-center hover-lift card-zoom">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                <AnimatedCounter end={overviewStats.inverterCapacity} suffix=" kW" />
              </h3>
              <p className="text-text-secondary">Total Inverter Capacity</p>
              <div className="mt-4 text-sm text-green-500 font-medium">
                98% efficiency rate
              </div>
              <p className="mt-4 text-xs text-text-secondary leading-relaxed">
                High-efficiency inverters convert DC to AC power with minimal losses. Advanced MPPT technology ensures maximum power point tracking for optimal energy conversion.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analytics Section */}
      <div className="py-16 bg-background-navy">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12 animate-fade-up">
            Performance Analytics
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-background-graphite rounded-2xl p-8 hover-lift card-zoom">
              <h3 className="text-2xl font-bold text-text-primary mb-6">System Performance Overview</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">Average Daily Production</span>
                  <span className="text-xl font-bold text-primary-500">2,800 kWh</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">Peak Efficiency</span>
                  <span className="text-xl font-bold text-accent-500">98.2%</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">System Uptime</span>
                  <span className="text-xl font-bold text-green-500">99.9%</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">Energy Storage Utilization</span>
                  <span className="text-xl font-bold text-purple-500">85%</span>
                </div>
              </div>
              <p className="mt-6 text-text-secondary leading-relaxed">
                Our intelligent monitoring systems provide real-time insights into system performance. Advanced analytics help optimize energy production and identify potential issues before they impact performance.
              </p>
            </div>

            <div className="bg-background-graphite rounded-2xl p-8 hover-lift card-zoom">
              <h3 className="text-2xl font-bold text-text-primary mb-6">Environmental Impact</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">CO₂ Emissions Avoided</span>
                  <span className="text-xl font-bold text-green-500">1.25M kg</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">Trees Equivalent</span>
                  <span className="text-xl font-bold text-emerald-500">8,500</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">Fossil Fuel Saved</span>
                  <span className="text-xl font-bold text-blue-500">450,000 L</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background-navy rounded-lg">
                  <span className="text-text-secondary">Carbon Footprint Reduction</span>
                  <span className="text-xl font-bold text-purple-500">85%</span>
                </div>
              </div>
              <p className="mt-6 text-text-secondary leading-relaxed">
                Every solar installation contributes to Pakistan's clean energy future. Our systems have collectively prevented millions of kilograms of CO₂ emissions, equivalent to planting thousands of trees.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* API Integration Notice */}
      <div className="py-12 bg-background-navy">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready for API Integration
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              This dashboard is designed to seamlessly connect with your backend API. 
              Replace dummy data with real-time solar intelligence analytics.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-primary-500/20 text-primary-300 px-3 py-1 rounded-full">REST API Ready</span>
              <span className="bg-accent-500/20 text-accent-300 px-3 py-1 rounded-full">Real-time Updates</span>
              <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full">Secure Authentication</span>
              <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full">Scalable Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
