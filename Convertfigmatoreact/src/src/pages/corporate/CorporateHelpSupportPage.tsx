import { useState } from 'react';
import { ArrowLeft, Phone, Mail, Clock, MessageSquare, FileText, Video } from 'lucide-react';

interface CorporateHelpSupportPageProps {
  onNavigate: (page: string) => void;
}

export default function CorporateHelpSupportPage({ onNavigate }: CorporateHelpSupportPageProps) {
  const [activeCategory, setActiveCategory] = useState("faq");

  const faqs = [
    {
      question: "How do I create a campaign?",
      answer: "To create a new campaign, go to campaign section and click on the 'new campaign' button. Follow the on-screen instructions to set up your new campaign."
    },
    {
      question: "How can I redeem a voucher?",
      answer: "Vouchers can be redeemed by visiting the vendor location and presenting the QR code from your dashboard."
    },
    {
      question: "What should I do if transaction is pending?",
      answer: "Pending transactions usually clear within 24-48 hours. If it takes longer, contact our support team."
    },
    {
      question: "How to add members on the campaigns?",
      answer: "You can add members by going to the campaign settings and using the 'Add Members' feature."
    }
  ];

  const tutorials = [
    { title: "Onboarding Guide", description: "Get started with your corporate account" },
    { title: "Managing Campaigns", description: "Learn how to create and manage campaigns" },
    { title: "Using Vouchers", description: "How to issue and redeem vouchers" },
    { title: "Transaction Insights", description: "Understanding your transaction reports" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => onNavigate("corporateDashboard")}
            className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Category Tabs */}
            <div className="flex border-b mb-6">
              {[
                { id: "faq", label: "Frequently Asked Questions" },
                { id: "contact", label: "Customer Support" },
                { id: "guides", label: "Guide & Tutorials" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-6 py-3 font-medium border-b-2 ${
                    activeCategory === tab.id
                      ? "border-[#8363f2] text-[#8363f2]"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* FAQ Content */}
            {activeCategory === "faq" && (
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-sm border">
                    <h3 className="font-bold mb-2">{faq.question}</h3>
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Contact Content */}
            {activeCategory === "contact" && (
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-bold mb-4">Get in Touch</h3>
                    <p className="text-gray-600 mb-4">
                      Our support team is here to help you with any questions or issues.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <Phone className="w-5 h-5 text-gray-400 mr-3" />
                        <span className="text-sm">+27 123 456 7890</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-5 h-5 text-gray-400 mr-3" />
                        <span className="text-sm">support@kashcontact.com</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-gray-400 mr-3" />
                        <span className="text-sm">Mon-Fri, 8AM-6PM</span>
                      </div>
                    </div>

                    <button className="btn-primary w-full mt-4">
                      Start Live Chat
                    </button>
                  </div>
                  
                  <div>
                    <h4 className="font-bold mb-4">Send us a Message</h4>
                    <form className="space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="input-field"
                      />
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="input-field"
                      />
                      <textarea
                        placeholder="Your Message"
                        className="input-field h-24"
                      ></textarea>
                      <button type="submit" className="btn-primary w-full">
                        Send Message
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* Guides Content */}
            {activeCategory === "guides" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tutorials.map((tutorial, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-3">
                      <Video className="w-5 h-5 text-[#8363f2] mr-2" />
                      <h3 className="font-bold">{tutorial.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{tutorial.description}</p>
                    <button className="text-[#8363f2] text-sm hover:underline">
                      Watch Tutorial →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Help */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-bold mb-4">Quick Help</h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center">
                  <MessageSquare className="w-4 h-4 text-gray-400 mr-3" />
                  Live Chat
                </button>
                <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center">
                  <FileText className="w-4 h-4 text-gray-400 mr-3" />
                  Documentation
                </button>
                <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center">
                  <Video className="w-4 h-4 text-gray-400 mr-3" />
                  Video Tutorials
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-bold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 text-gray-400 mr-3" />
                  <div className="text-sm">
                    <div className="font-medium">Phone</div>
                    <div className="text-gray-600">+27 123 456 7890</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 text-gray-400 mr-3" />
                  <div className="text-sm">
                    <div className="font-medium">Email</div>
                    <div className="text-gray-600">support@kashcontact.com</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-3" />
                  <div className="text-sm">
                    <div className="font-medium">Hours</div>
                    <div className="text-gray-600">Mon-Fri, 8AM-6PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Articles */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-bold mb-4">Recent Articles</h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium hover:text-[#8363f2] cursor-pointer">Getting Started Guide</div>
                  <div className="text-gray-600">2 days ago</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium hover:text-[#8363f2] cursor-pointer">Campaign Best Practices</div>
                  <div className="text-gray-600">1 week ago</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium hover:text-[#8363f2] cursor-pointer">Security Guidelines</div>
                  <div className="text-gray-600">2 weeks ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}