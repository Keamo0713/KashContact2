// src/pages/corporate/ProfilePage.tsx
import { ArrowLeft, Edit, User, Mail, Phone, MapPin, Lock, Shield, Camera, Check } from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';

type Page = 'dashboard' | 'campaigns' | 'vouchers' | 'transactions' | 'profile' | 'overview' | 'draft' | 'howItWorks' | 'campaignDetail' | 'viewCampaign' | 'messaging' | 'messageChat' | 'serviceDetail' | 'selectedServices' | 'createCampaign' | 'manageCampaign' | 'contributors' | 'contributorDetail' | 'campaignSchedule' | 'myCampaignSchedule' | 'campaignsHistory' | 'contribute' | 'individualCampaign' | 'groupCampaign' | 'managingCampaigns' | 'helpSupport' | 'saveDraft' | 'selectServices' | 'viewCampaignDetail' | 'serviceProviders' | 'signup' | 'vendorSignup' | 'otpVerification' | 'signupSuccess' | 'login' | 'forgotPassword' | 'createNewPassword' | 'selectUserType' | 'vendorDashboard' | 'vendorProfile' | 'vendorCampaigns' | 'vendorServices' | 'vendorTransactions' | 'vendorOverview' | 'vendorDrafts' | 'vendorHelp' | 'vendorInvoice' | 'vendorReport' | 'approveBookingRequest' | 'editBooking' | 'corporateDashboard' | 'corporateCampaigns' | 'corporateProfile' | 'corporateCampaignDetail' | 'corporateSchedule' | 'corporateTransactions' | 'corporateVouchers' | 'corporateOverview' | 'corporateDrafts' | 'corporateHelp' | 'corporateGoalsTracker' | 'corporateTransactionsTable' | 'addMembers' | 'campaignScheduleDetail' | 'campaignTransactions' | 'cancelCampaign' | 'createCampaignCorporate' | 'editCampaign' | 'viewCampaign' | 'sendReminders' | 'personalGoals' | 'corporateHelpSupport';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
  onLogout?: () => void;
}

export function ProfilePage({ onNavigate, onLogout }: ProfilePageProps) {
  const [profileData, setProfileData] = useState({
    fullName: "Addmore Digital",
    email: "vukonahlayisi@gmail.com",
    phone: "+27 123 456 7890",
    address: "123 Corporate Street, Johannesburg, South Africa",
    twoFactorEnabled: false,
  });

  const [isEditing, setIsEditing] = useState(false);

  const profileCompletion = [
    { task: "Setup Account", percentage: 50 },
    { task: "Upload your photo", percentage: 5 },
    { task: "Personal information", percentage: 5 },
    { task: "Location", percentage: 5 },
    { task: "Bank Details", percentage: 100 },
  ];

  const toggleTwoFactor = () => {
    setProfileData({
      ...profileData,
      twoFactorEnabled: !profileData.twoFactorEnabled,
    });
    toast.success(`Two-factor authentication ${profileData.twoFactorEnabled ? 'disabled' : 'enabled'}`);
  };

  const handleEditProfile = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      toast.success('Profile updated successfully');
    }
  };

  const handleChangePassword = () => {
    toast.success('Password change request sent to your email');
  };

  const handleUploadPhoto = () => {
    toast.success('Photo upload feature coming soon');
  };

  const handleEditField = (field: string) => {
    toast.success(`Edit ${field} feature coming soon`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate("corporateDashboard")}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Corporate Profile</h1>
          </div>
          <button 
            onClick={handleEditProfile}
            className="flex items-center px-4 py-2 text-[#8363f2] border border-[#8363f2] rounded-lg hover:bg-[#8363f2] hover:text-white transition-colors"
          >
            <Edit className="w-4 h-4 mr-2" />
            {isEditing ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-12 h-12 text-gray-400" />
                  </div>
                  <button 
                    onClick={handleUploadPhoto}
                    className="absolute bottom-0 right-0 w-8 h-8 bg-[#8363f2] rounded-full flex items-center justify-center hover:bg-[#7354e1] transition-colors"
                  >
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="ml-6">
                  <div className="flex items-center">
                    <h2 className="text-xl font-bold mr-3">{profileData.fullName}</h2>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Primary User
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{profileData.email}</p>
                </div>
              </div>

              {/* Corporate Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold mb-4">Corporate Information</h3>
                  <div className="space-y-4">
                    {[
                      { icon: User, label: "Full names", value: profileData.fullName, field: "fullName" },
                      { icon: Mail, label: "Email", value: profileData.email, field: "email" },
                      { icon: Phone, label: "Phone number", value: profileData.phone, field: "phone" },
                      { icon: MapPin, label: "Address", value: profileData.address, field: "address" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-md hover:bg-gray-50 transition-colors">
                        <item.icon className="w-5 h-5 text-gray-400 mr-3" />
                        <div className="flex-1">
                          <p className="text-sm text-gray-600">{item.label}</p>
                          <p className="font-medium">{item.value}</p>
                        </div>
                        <Edit 
                          className="w-4 h-4 text-gray-400 cursor-pointer hover:text-[#8363f2] transition-colors" 
                          onClick={() => handleEditField(item.label)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security */}
                <div>
                  <h3 className="font-bold mb-4">Security</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-md hover:bg-gray-50 transition-colors">
                      <div className="flex items-center">
                        <Lock className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <p className="font-medium">Password</p>
                          <p className="text-sm text-gray-600">Last changed 30 days ago</p>
                        </div>
                      </div>
                      <button 
                        onClick={handleChangePassword}
                        className="text-[#8363f2] hover:text-[#7354e1] transition-colors"
                      >
                        Change
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-md hover:bg-gray-50 transition-colors">
                      <div className="flex items-center">
                        <Shield className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <p className="font-medium">Two-Factor Authentication</p>
                          <p className="text-sm text-gray-600">
                            {profileData.twoFactorEnabled ? "Enabled" : "Disabled"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-3 text-sm text-gray-600">
                          {profileData.twoFactorEnabled ? "ON" : "OFF"}
                        </span>
                        <button
                          onClick={toggleTwoFactor}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            profileData.twoFactorEnabled ? "bg-[#8363f2]" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                              profileData.twoFactorEnabled ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Completion */}
          <div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="font-bold mb-6">Complete Your Profile</h3>
              <div className="space-y-4">
                {profileCompletion.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{item.task}</span>
                      <span className="font-medium">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#8363f2] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium">Profile Strength: Good</p>
                    <p className="text-sm text-gray-600">
                      Complete all sections for full access
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold mb-4">Account Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Account Type</span>
                  <span className="font-medium">Corporate</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Verification Status</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Verified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-medium">Jan 2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Campaigns Created</span>
                  <span className="font-medium">8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}