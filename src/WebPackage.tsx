import cbeLogo from './assets/cbe-birr.svg';
import telebirrLogo from './assets/telebirr.svg';
import chapaLogo from './assets/chapa.svg';
import bankLogo from './assets/bank-transfer.svg';
import TheGrayCodeMark from './assets/thegraycode-mark.svg';
import TheGrayCodeWordmark from './assets/thegraycode-wordmark.svg';

const Check = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const X = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WebPackage = () => {
  const packages = [
    {
      id: 1,
      name: "Essential Startup",
      subtitle: "Perfect for individuals, freelancers, small shops",
      price: "20,000 - 35,000",
      renewal: "3,000 - 4,500",
      delivery: "1 month",
      featured: false,
      included: [
        "5-7 Custom Designed Pages",
        "Mobile-Friendly & Responsive Design",
        "Basic Contact Form",
        "Social Media Integration",
        "Client-provided content (optimized)",
        "Basic SEO Setup (Meta tags)",
        "Google Maps Integration",
        "Free SSL Certificate (HTTPS)",
        "Up to 2 Rounds of Revisions",
        "1 Month Post-Launch Support"
      ],
      notIncluded: [
        "E-commerce functionality",
        "Blog/News section",
        "Advanced features",
        "Custom graphics design",
        "Content writing services"
      ]
    },
    {
      id: 2,
      name: "Professional Business",
      subtitle: "Growing businesses, agencies, schools, organizations",
      price: "55,000 - 70,000",
      renewal: "5,000 - 7,000",
      delivery: "3-4 month",
      featured: true,
      included: [
        "Everything in Essential, plus:",
        "10-15 Pages with Advanced Layouts",
        "Premium Custom Design",
        "Interactive Elements & Animations",
        "Basic Content Writing (5 pages)",
        "Image Optimization & Sourcing",
        "Blog/News Section",
        "Service/Portfolio Gallery",
        "Advanced SEO Setup",
        "Business Email Setup (2-5 accounts)",
        "Website Backup System",
        "Up to 3 Rounds of Revisions",
        "3 Months Post-Launch Support",
        "1-hour Training Session"
      ],
      notIncluded: [
        "E-commerce functionality",
        "Payment gateway integration",
        "Advanced security features",
        "Custom applications"
      ]
    },
    {
      id: 3,
      name: "Advanced E-Commerce",
      subtitle: "Businesses ready to sell products/services online",
      price: "85,000 - 100,000+",
      renewal: "8,000 - 12,000",
      delivery: "4-6 month",
      featured: false,
      included: [
        "Everything in Professional, plus:",
        "Full Online Store Setup",
        "Product Catalog (up to 50 products)",
        "Secure Payment Gateway (CBE Birr, Telebirr, Chapa)",
        "Shopping Cart & Checkout System",
        "Inventory Management System",
        "Order Management Dashboard",
        "Customer Account Area",
        "Email Marketing Integration",
        "Discount Coupon System",
        "Priority Support",
        "6 Months Post-Launch Support",
        "2-hour Advanced Training"
      ],
      notIncluded: [
        "Multi-vendor marketplace",
        "Custom ERP/CRM systems",
        "Enterprise security suite",
        "Dedicated hosting"
      ]
    },
    {
      id: 4,
      name: "Custom Enterprise",
      subtitle: "Large corporations, government, NGOs, banks, hospitals",
      price: "180,000 - 350,000+",
      renewal: "20,000 - 50,000+",
      delivery: "8-16+ Month",
      featured: false,
      premium: true,
      included: [
        "Unlimited Custom Pages",
        "Enterprise-Grade UI/UX Design",
        "User Research & Wireframing",
        "Multi-Level Navigation",
        "Full Content Strategy & Copywriting",
        "Custom Photography/Videography",
        "Multi-Language Support (Amharic, Oromo, English)",
        "Custom Web Applications (CRM, ERP, Portals)",
        "User Role Management System",
        "Advanced Database & API Development",
        "Enterprise Security Suite",
        "Automated Workflow Systems",
        "Real-time Features (Chat, notifications)",
        "Payment Gateway & System Integration",
        "Dedicated/VPS Hosting with Load Balancing",
        "99.9% Uptime Guarantee",
        "Disaster Recovery & Backup",
        "Dedicated Project Manager",
        "24/7 Priority Emergency Support",
        "12 Months Comprehensive Support",
        "Full Documentation & Training",
        "SLA Contract"
      ],
      notIncluded: [
        "Nothing excluded - fully bespoke solution"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 p-4">
      <div className="container mx-auto max-w-8xl px-6 lg:px-12">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-4 mb-2">
            <img src={TheGrayCodeMark} alt="TG" className="h-16 w-auto" />
            <img src={TheGrayCodeWordmark} alt="TheGrayCode" className="h-10 w-auto" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Subscription Plans
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Professional web development solutions tailored to your business needs with modern design, fast delivery, and comprehensive support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative group transition-all duration-300`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <span className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div
                className={`rounded-3xl p-10 border transition-all duration-500 h-full ${
                  pkg.featured
                    ? 'border-2 border-blue-500 bg-slate-800/60 backdrop-blur-xl shadow-2xl shadow-blue-500/20'
                    : 'border border-blue-500/30 bg-slate-900/40 backdrop-blur-xl hover:border-blue-500/50'
                }`}
              >
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-white mb-2">{pkg.name}</h2>
                  <p className="text-gray-400 text-lg mb-4">{pkg.subtitle}</p>
                </div>

                <div className="mb-8 p-8 bg-slate-900/50 rounded-2xl border border-blue-500/20">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold  text-white">ETB {pkg.price}</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-1">One-time development fee</p>
                  <p className="text-gray-300 text-sm mb-4">Annual Renewal: ETB {pkg.renewal}</p>
                  <div className="pt-4 border-t border-blue-500/20">
                    <p className="text-sm text-gray-300">
                      Delivery: <span className="font-semibold text-white">{pkg.delivery}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 rounded bg-blue-500"></div>
                      What's Included
                    </h3>
                    <ul className="space-y-3">
                      {pkg.included.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors"
                        >
                          <div className="mt-0.5 p-1 rounded-full bg-blue-500/30 flex-shrink-0">
                            <Check className="w-3 h-3 text-blue-400" />
                          </div>
                          <span className="text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-400 mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 rounded bg-gray-600"></div>
                      Not Included
                    </h3>
                    <ul className="space-y-3">
                      {pkg.notIncluded.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-500"
                        >
                          <div className="mt-0.5 p-1 rounded-full bg-gray-700 flex-shrink-0">
                            <X className="w-3 h-3 text-gray-400" />
                          </div>
                          <span className="text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-5xl mx-auto">
          <div className="border border-blue-500/30 rounded-3xl bg-slate-900/40 backdrop-blur-xl p-10">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Payment Terms</h2>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-slate-900/50 rounded-2xl p-6 border border-blue-500/30">
                <div className="text-5xl font-bold text-blue-400 mb-2">20%</div>
                <div className="text-gray-300 font-semibold mb-1">Upfront</div>
                <div className="text-gray-500 text-sm">Upon design approval</div>
              </div>

              <div className="bg-slate-900/50 rounded-2xl p-6 border border-blue-500/30">
                <div className="text-5xl font-bold text-blue-400 mb-2">30%</div>
                <div className="text-gray-300 font-semibold mb-1">Mid-Project</div>
                <div className="text-gray-500 text-sm">Upon Project implemented</div>
              </div>

              <div className="bg-slate-900/50 rounded-2xl p-6 border border-blue-500/30">
                <div className="text-5xl font-bold text-blue-400 mb-2">50%</div>
                <div className="text-gray-300 font-semibold mb-1">Final</div>
                <div className="text-gray-500 text-sm">Before launch</div>
              </div>
            </div>

            <div className="border-t border-blue-500/20 pt-8">
              <h3 className="text-xl font-bold text-white mb-6 text-center">Accepted Payment Methods</h3>
              <div className="flex flex-wrap justify-center gap-6 items-center">
                <img src={cbeLogo} alt="Dashen" className="h-10 w-auto rounded-md shadow-md bg-slate-900/40 p-1" />
                <img src={telebirrLogo} alt="Abyssiniya" className="h-10 w-auto rounded-md shadow-md bg-slate-900/40 p-1" />
                <img src={chapaLogo} alt="CBE" className="h-10 w-auto rounded-md shadow-md bg-slate-900/40 p-1" />
                <img src={bankLogo} alt="Telebirr" className="h-10 w-auto rounded-md shadow-md bg-slate-900/40 p-1" />
              </div>

            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            All prices are in Ethiopian Birr (ETB) • Prices may vary based on specific requirements
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebPackage;
