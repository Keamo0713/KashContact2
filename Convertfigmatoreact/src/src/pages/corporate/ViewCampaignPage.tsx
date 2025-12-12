import { ArrowLeft, Edit, Pause } from 'lucide-react';

interface ViewCampaignPageProps {
  onNavigate: (page: string) => void;
}

export default function ViewCampaignPage({ onNavigate }: ViewCampaignPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => onNavigate("corporateDashboard")}
                className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </button>
              <h1 className="text-2xl font-bold text-gray-900">Swiss Adventure</h1>
            </div>
            <div className="flex space-x-3">
              <button className="btn-secondary flex items-center">
                <Pause className="w-4 h-4 mr-2" />
                Pause Campaign
              </button>
              <button 
                onClick={() => onNavigate("editCampaign")}
                className="btn-outline flex items-center"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Campaign
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Campaign Stats */}
        <div className="mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">R10,000</div>
                <p className="text-sm text-gray-600">Contributed</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">R25,000</div>
                <p className="text-sm text-gray-600">Goal</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#8363f2]">70%</div>
                <p className="text-sm text-gray-600">Progress</p>
              </div>
            </div>
            
            <div className="campaign-progress mb-2">
              <div className="campaign-progress-fill" style={{ width: "70%" }}></div>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>R0</span>
              <span>R25,000</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Campaign Description */}
            <div className="dashboard-card">
              <h2 className="text-lg font-bold mb-4">Overview</h2>
              <p className="text-gray-700">
                Raise Funds for an Inclusive Accommodation, Food, Transport and Activities Trip 
                for 50 beneficiaries to Cape Town
              </p>
            </div>

            {/* Tabs Navigation */}
            <div className="bg-white rounded-xl border overflow-hidden">
              <div className="border-b">
                <div className="flex">
                  <button className="px-6 py-3 border-b-2 border-[#8363f2] text-[#8363f2] font-medium">
                    Sponsors
                  </button>
                  <button className="px-6 py-3 text-gray-600 hover:text-gray-900">
                    Members
                  </button>
                  <button className="px-6 py-3 text-gray-600 hover:text-gray-900">
                    Transactions
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Sponsors List */}
                <div className="mb-6">
                  <h3 className="font-bold mb-4">Active Sponsors</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-purple-100 rounded-full mr-3"></div>
                        <div>
                          <div className="font-medium">Kash Contact Group</div>
                          <div className="text-sm text-gray-600">Corporate Sponsor</div>
                        </div>
                      </div>
                      <div className="font-bold text-[#8363f2]">R5,000</div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-full mr-3"></div>
                        <div>
                          <div className="font-medium">Individual Donor</div>
                          <div className="text-sm text-gray-600">Private Sponsor</div>
                        </div>
                      </div>
                      <div className="font-bold text-[#8363f2]">R3,000</div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div>
                  <h3 className="font-bold mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <p className="text-sm">New sponsor contribution received</p>
                        <p className="text-xs text-gray-500">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <p className="text-sm">Team member added to campaign</p>
                        <p className="text-xs text-gray-500">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <p className="text-sm">Campaign milestone reached</p>
                        <p className="text-xs text-gray-500">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Report Stats */}
            <div className="dashboard-card">
              <h3 className="font-bold mb-4">Report</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Members</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Active Sponsors</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Days Remaining</span>
                  <span className="font-medium">25</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dashboard-card">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => onNavigate("addMembers")}
                  className="w-full btn-outline text-left"
                >
                  Add Members
                </button>
                <button 
                  onClick={() => onNavigate("sendReminders")}
                  className="w-full btn-outline text-left"
                >
                  Send Reminders
                </button>
                <button 
                  onClick={() => onNavigate("campaignTransactions")}
                  className="w-full btn-outline text-left"
                >
                  View Transactions
                </button>
                <button 
                  onClick={() => onNavigate("cancelCampaign")}
                  className="w-full btn-outline text-left text-red-600"
                >
                  Cancel Campaign
                </button>
              </div>
            </div>

            {/* Timeline */}
            <div className="dashboard-card">
              <h3 className="font-bold mb-4">Timeline</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <div>
                    <div className="text-sm font-medium">Campaign Created</div>
                    <div className="text-xs text-gray-500">Aug 1, 2025</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <div>
                    <div className="text-sm font-medium">First Sponsor</div>
                    <div className="text-xs text-gray-500">Aug 5, 2025</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <div>
                    <div className="text-sm font-medium">50% Milestone</div>
                    <div className="text-xs text-gray-500">Aug 15, 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}