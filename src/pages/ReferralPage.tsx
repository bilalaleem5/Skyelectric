import { Gift, Users, TrendingUp, Award, ChevronRight, CheckCircle, Star } from 'lucide-react';

export default function ReferralPage() {
  const steps = [
    {
      number: '01',
      title: 'Share Your Link',
      description: 'Get your unique referral code and share it with friends, family, and colleagues.',
      icon: Users,
    },
    {
      number: '02',
      title: 'They Go Solar',
      description: 'Your referral installs a SkyElectric system and starts saving on energy bills.',
      icon: CheckCircle,
    },
    {
      number: '03',
      title: 'Earn Rewards',
      description: 'Receive cashback, gifts, or discounts once installation is complete.',
      icon: Gift,
    },
  ];

  const rewards = [
    {
      tier: 'Bronze',
      referrals: '1-2',
      reward: 'PKR 10,000',
      perks: ['Cash reward or bill discount', 'Priority support', 'Referral dashboard access'],
      color: 'from-[#CD7F32] to-[#A0522D]',
    },
    {
      tier: 'Silver',
      referrals: '3-5',
      reward: 'PKR 30,000',
      perks: ['Higher cash rewards', 'Free system upgrade', 'VIP support line', 'Exclusive merchandise'],
      color: 'from-[#C0C0C0] to-[#808080]',
      popular: true,
    },
    {
      tier: 'Gold',
      referrals: '6-10',
      reward: 'PKR 75,000',
      perks: ['Maximum rewards', 'Free battery upgrade', 'Lifetime priority support', 'Partnership opportunities', 'Annual recognition'],
      color: 'from-[#FFD100] to-[#FFA500]',
    },
    {
      tier: 'Platinum',
      referrals: '10+',
      reward: 'PKR 150,000+',
      perks: ['Unlimited earning potential', 'Business partnership', 'Revenue sharing model', 'Exclusive events access', 'Brand ambassador status'],
      color: 'from-[#E5E4E2] to-[#D0D0D0]',
    },
  ];

  const faqs = [
    {
      question: 'How does the referral program work?',
      answer: 'Share your unique referral code with anyone interested in solar. When they install a SkyElectric system and mention your code, you earn rewards based on the system size and your referral tier.',
    },
    {
      question: 'When do I receive my rewards?',
      answer: 'Rewards are processed within 30 days after the successful installation and activation of your referrals system. You can choose between cash payment, bill credits, or system upgrades.',
    },
    {
      question: 'Is there a limit to how many people I can refer?',
      answer: 'No limit! The more you refer, the more you earn. Our Platinum tier offers unlimited earning potential with revenue sharing opportunities.',
    },
    {
      question: 'Can I track my referrals?',
      answer: 'Yes! Access your personalized referral dashboard to track all your referrals, their status, and your total earnings in real-time.',
    },
    {
      question: 'What if my referral already contacted SkyElectric?',
      answer: 'Make sure your referral mentions your code during their first consultation. If they have already been in contact, notify us immediately and we will link your referral retroactively.',
    },
  ];

  const testimonials = [
    {
      name: 'Ahmed Malik',
      referrals: 12,
      earned: 'PKR 180,000',
      quote: 'The referral program is amazing! I have helped my community go solar and earned significant rewards.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Fatima Khan',
      referrals: 8,
      earned: 'PKR 95,000',
      quote: 'Easy to share, and the rewards are generous. SkyElectric made it simple to help others save money.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-32 bg-gradient-to-br from-[#001B33] via-[#0A0A0A] to-[#001B33] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD100] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#0072BC] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Gift className="h-20 w-20 text-[#FFD100] mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Referral <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD100] to-[#0072BC]">Rewards</span> Program
          </h1>
          <p className="text-xl md:text-2xl text-[#E6E6E6] max-w-4xl mx-auto leading-relaxed mb-8">
            Share the power of solar and earn incredible rewards. Help friends save money while you build your income.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#FFD100] to-[#FFA500] text-[#0A0A0A] font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-[#FFD100]/50 transition-all duration-300 hover:scale-105 flex items-center space-x-2 mx-auto">
            <span>Join Now & Start Earning</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-[#E6E6E6]">Three simple steps to start earning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-[#001B33] rounded-2xl p-8 border border-[#0072BC]/20 hover:border-[#FFD100]/50 transition-all duration-500 hover:scale-105">
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0072BC] to-[#FFD100] mb-6">
                    {step.number}
                  </div>
                  <div className="relative inline-block mb-6">
                    <step.icon className="h-16 w-16 text-[#FFD100]" />
                    <div className="absolute inset-0 blur-2xl bg-[#FFD100] opacity-30" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-[#E6E6E6] leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ChevronRight className="h-8 w-8 text-[#0072BC]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#001B33]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Reward Tiers
            </h2>
            <p className="text-xl text-[#E6E6E6]">The more you refer, the more you earn</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {rewards.map((tier, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-6 transition-all duration-500 hover:scale-105 ${
                  tier.popular
                    ? 'bg-gradient-to-br from-[#0072BC] to-[#005A9C] border-2 border-[#FFD100] lg:scale-110'
                    : 'bg-[#0A0A0A] border border-[#0072BC]/20 hover:border-[#FFD100]/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-[#FFD100] text-[#0A0A0A] font-bold rounded-full text-xs flex items-center space-x-1">
                    <Star className="h-3 w-3" fill="currentColor" />
                    <span>POPULAR</span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`inline-block px-6 py-3 rounded-full bg-gradient-to-r ${tier.color} mb-4`}>
                    <h3 className="text-2xl font-bold text-white">{tier.tier}</h3>
                  </div>
                  <div className="text-sm text-[#E6E6E6] mb-2">{tier.referrals} Referrals</div>
                  <div className="text-3xl font-bold text-[#FFD100]">{tier.reward}</div>
                </div>

                <div className="space-y-3">
                  {tier.perks.map((perk, i) => (
                    <div key={i} className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <span className="text-[#E6E6E6] text-sm">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-[#E6E6E6]">Real people earning real rewards</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#001B33] rounded-2xl p-8 border border-[#0072BC]/20 hover:border-[#FFD100]/50 transition-all duration-500"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full border-2 border-[#FFD100]"
                  />
                  <div>
                    <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                    <p className="text-[#0072BC] font-semibold">{testimonial.referrals} Referrals</p>
                  </div>
                </div>

                <div className="bg-[#0A0A0A] rounded-xl p-4 mb-6 text-center">
                  <div className="text-sm text-[#E6E6E6] mb-1">Total Earned</div>
                  <div className="text-3xl font-bold text-[#FFD100]">{testimonial.earned}</div>
                </div>

                <p className="text-[#E6E6E6] italic leading-relaxed">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#001B33]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0072BC] to-[#FFD100] mx-auto" />
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#0A0A0A] rounded-2xl p-8 border border-[#0072BC]/20 hover:border-[#FFD100]/50 transition-all duration-500"
              >
                <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-[#E6E6E6] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-[#FFD100] via-[#FFA500] to-[#0072BC]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <TrendingUp className="h-20 w-20 text-[#001B33] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-[#001B33] mb-4">
            Ready to Start Earning?
          </h2>
          <p className="text-xl text-[#001B33] mb-8">
            Join our referral program today and turn your network into income.
          </p>
          <button className="px-8 py-4 bg-[#001B33] text-[#FFD100] font-bold rounded-full hover:bg-[#0A0A0A] transition-all duration-300 hover:scale-105">
            Get Your Referral Code
          </button>
        </div>
      </section>
    </div>
  );
}
