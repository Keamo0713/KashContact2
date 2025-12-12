import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

interface EditCampaignPageProps {
  onNavigate: (page: string) => void;
}

export default function EditCampaignPage({ onNavigate }: EditCampaignPageProps) {
  const [campaignData, setCampaignData] = useState({
    name: "Swiss Adventure",
    description: "Raise Funds for an Inclusive Accommodation, Food, Transport and Activities Trip for 50 beneficiaries to Cape Town",
    goal: 25000,
    currentAmount: 10000,
    sponsors: [
      { name: "Sponsor A", contribution: 10000, action: true },
      { name: "Sponsor B", contribution: 15000, action: true },
    ]
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate("viewCampaign")}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Edit Campaign</h1>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => onNavigate("viewCampaign")}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button className="btn-primary flex items-center">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold mb-4">Campaign Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={campaignData.name}
                  onChange={(e) => setCampaignData({...campaignData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Description
                </label>
                <textarea
                  className="input-field h-32"
                  value={campaignData.description}
                  onChange={(e) => setCampaignData({...campaignData, description: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Goal Amount (R)
                  </label>
                  <input
                    type="number"
                    className="input-field"
                    value={campaignData.goal}
                    onChange={(e) => setCampaignData({...campaignData, goal: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Amount (R)
                  </label>
                  <input
                    type="number"
                    className="input-field"
                    value={campaignData.currentAmount}
                    onChange={(e) => setCampaignData({...campaignData, currentAmount: parseInt(e.target.value)})}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 border-b">
            <h2 className="text-lg font-bold mb-4">Sponsors</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sponsor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contribution</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {campaignData.sponsors.map((sponsor, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{sponsor.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R{sponsor.contribution.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8363f2] hover:underline">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <button className="mt-4 text-[#8363f2] hover:text-[#7354e1] text-sm">
              + Add Sponsor
            </button>
          </div>

          <div className="p-6">
            <h2 className="text-lg font-bold mb-4">Progress</h2>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Campaign Progress</span>
                  <span>{Math.round((campaignData.currentAmount / campaignData.goal) * 100)}%</span>
                </div>
                <div className="campaign-progress">
                  <div className="campaign-progress-fill" style={{ width: `${(campaignData.currentAmount / campaignData.goal) * 100}%` }}></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                  <span>R{campaignData.currentAmount.toLocaleString()}</span>
                  <span>R{campaignData.goal.toLocaleString()}</span>
                </div>
              </div>

              <div className="text-center text-gray-600">
                <p>R{(campaignData.goal - campaignData.currentAmount).toLocaleString()} remaining to reach goal</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={() => onNavigate("viewCampaign")}
            className="btn-secondary"
          >
            Back to Campaign
          </button>
          <button className="btn-primary">
            Update Changes
          </button>
        </div>
      </div>
    </div>
  );
}