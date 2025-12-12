import { useState } from 'react';
import { ArrowLeft, Upload, Save } from 'lucide-react';

interface CreateCampaignPageProps {
  onNavigate: (page: string) => void;
}

export default function CreateCampaignPage({
  onNavigate,
}: CreateCampaignPageProps) {
  const [step, setStep] = useState(1);
  const [campaignData, setCampaignData] = useState({
    name: "",
    description: "",
    terms: "",
    goalAmount: "",
    endDate: "",
    bannerImage: null as File | null,
    selectedPackages: [] as any[],
    selectedMembers: [] as any[],
  });

  const steps = [
    { id: 1, label: "Campaign Details" },
    { id: 2, label: "Assign Packages" },
    { id: 3, label: "Add Members" },
    { id: 4, label: "Review" },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCampaignData({ ...campaignData, bannerImage: file });
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Enter campaign name"
                value={campaignData.name}
                onChange={(e) => setCampaignData({ ...campaignData, name: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                className="input-field h-32"
                placeholder="Describe your campaign"
                value={campaignData.description}
                onChange={(e) => setCampaignData({ ...campaignData, description: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Terms & Conditions
              </label>
              <textarea
                className="input-field h-24"
                placeholder="Enter terms and conditions"
                value={campaignData.terms}
                onChange={(e) => setCampaignData({ ...campaignData, terms: e.target.value })}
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
                  placeholder="25000"
                  value={campaignData.goalAmount}
                  onChange={(e) => setCampaignData({ ...campaignData, goalAmount: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  className="input-field"
                  value={campaignData.endDate}
                  onChange={(e) => setCampaignData({ ...campaignData, endDate: e.target.value })}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Banner
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  id="banner-upload"
                />
                <label
                  htmlFor="banner-upload"
                  className="mt-2 inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-md cursor-pointer hover:bg-gray-200"
                >
                  Choose File
                </label>
                {campaignData.bannerImage && (
                  <p className="mt-2 text-sm text-green-600">
                    Selected: {campaignData.bannerImage.name}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      case 2:
        return <AssignPackagesStep />;
      case 3:
        return <AddMembersStep />;
      case 4:
        return <ReviewStep campaignData={campaignData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => onNavigate("corporateDashboard")}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          {/* Progress Steps */}
          <div className="border-b p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">Create New Campaign</h1>
              <div className="text-sm text-gray-500">Step {step} of {steps.length}</div>
            </div>
            <div className="flex items-center space-x-4">
              {steps.map((stepItem) => (
                <div key={stepItem.id} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      stepItem.id === step
                        ? "bg-[#8363f2] text-white"
                        : stepItem.id < step
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {stepItem.id}
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700">
                    {stepItem.label}
                  </span>
                  {stepItem.id < steps.length && (
                    <div className="w-12 h-0.5 bg-gray-200 ml-4"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="p-6">{renderStep()}</div>

          {/* Navigation */}
          <div className="border-t p-6 flex justify-between">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className={`btn-secondary ${
                step === 1 ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Previous
            </button>
            <div className="flex space-x-3">
              <button
                onClick={() => onNavigate("saveDraft")}
                className="btn-outline flex items-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </button>
              {step < steps.length ? (
                <button
                  onClick={() => setStep(Math.min(steps.length, step + 1))}
                  className="btn-primary"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={() => {
                    alert("Campaign created successfully!");
                    onNavigate("corporateDashboard");
                  }}
                  className="btn-primary"
                >
                  Launch Campaign
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssignPackagesStep() {
  const packages = [
    {
      category: "Accommodation",
      name: "Protea Hotel",
      price: "R1,200.00",
    },
    {
      category: "Meal Voucher",
      name: "Foodie.com",
      price: "R500.00",
    },
    {
      category: "Transport",
      name: "G-Transport Tour",
      price: "R1,200.00",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h3 className="font-bold text-lg mb-4">Available Packages</h3>
        <div className="space-y-4">
          {packages.map((pkg, index) => (
            <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-medium">{pkg.name}</div>
                  <div className="text-sm text-gray-600">{pkg.category}</div>
                </div>
                <div className="font-bold text-[#8363f2]">{pkg.price}</div>
              </div>
              <button className="btn-outline text-sm">
                Add to Campaign
              </button>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-4">Selected Packages</h3>
        <div className="border rounded-lg p-4">
          <p className="text-gray-600 text-sm">
            No packages selected yet. Add packages from the left panel.
          </p>
        </div>
      </div>
    </div>
  );
}

function AddMembersStep() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-lg mb-4">Add Members</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Members
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Enter email or username"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <div className="font-medium mb-2">Team Members</div>
              <div className="text-sm text-gray-600 mb-3">
                Add internal team members to manage this campaign
              </div>
              <button className="btn-outline text-sm w-full">
                + Add Team Member
              </button>
            </div>
            <div className="border rounded-lg p-4">
              <div className="font-medium mb-2">Campaign Contributors</div>
              <div className="text-sm text-gray-600 mb-3">
                Add employees who will benefit from this campaign
              </div>
              <button className="btn-outline text-sm w-full">
                + Add Contributor
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewStep({ campaignData }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-lg mb-4">Campaign Overview</h3>
        <div className="bg-gray-50 rounded-lg p-6">
          <p className="font-medium mb-2">
            Corporate Campaign - Helping our staff members with their Cape Town
            getaway weekend
          </p>
          <div className="space-y-2 mt-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Goal Amount:</span>
              <span className="font-medium">R{campaignData.goalAmount || '25,000'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">End Date:</span>
              <span className="font-medium">{campaignData.endDate || 'Not set'}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-4">Selected Vendors</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center border-b pb-3">
            <div>
              <div className="font-medium">Protea Hotel</div>
              <div className="text-sm text-gray-600">Accommodation</div>
            </div>
            <div className="font-bold text-[#8363f2]">R1,200.00</div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <div className="font-medium">G-Transport Tour</div>
              <div className="text-sm text-gray-600">Transport</div>
            </div>
            <div className="font-bold text-[#8363f2]">R1,200.00</div>
          </div>
        </div>
      </div>
    </div>
  );
}