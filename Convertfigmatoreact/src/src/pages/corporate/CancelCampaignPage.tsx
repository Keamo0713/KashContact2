import { useState } from 'react';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

interface CancelCampaignPageProps {
  onNavigate: (page: string) => void;
}

export default function CancelCampaignPage({ onNavigate }: CancelCampaignPageProps) {
  const [confirmText, setConfirmText] = useState("");
  const [cancellationReason, setCancellationReason] = useState("");
  const [notes, setNotes] = useState("");

  const reasons = [
    "Budget constraints",
    "Change in plans",
    "Vendor issues",
    "Low engagement",
    "Other",
  ];

  const handleCancel = () => {
    if (confirmText === "CANCEL") {
      alert("Campaign cancelled successfully");
      onNavigate("corporateDashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => onNavigate("viewCampaign")}
            className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Cancel Campaign</h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          {/* Warning Banner */}
          <div className="bg-red-50 border-b border-red-200 p-6">
            <div className="flex items-center">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
              <div>
                <h3 className="font-bold text-red-800">Warning: You are about to cancel Cape Town Trip</h3>
                <p className="text-red-700 mt-1">
                  This action cannot be undone. Cancelling will notify sponsors, vendors, and campaign members. Refunds may apply.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Campaign Summary */}
              <div>
                <h3 className="font-bold mb-4">Campaign Summary</h3>
                <div className="space-y-4">
                  <div className="p-4 border rounded-md">
                    <div className="font-medium">Campaign Name</div>
                    <div className="text-gray-600">Cape Town Trip</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="font-medium">Total Funding</div>
                    <div className="text-gray-600">R25,000 / R50,000</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="font-medium">Active Members</div>
                    <div className="text-gray-600">12 team members</div>
                  </div>
                  <div className="p-4 border rounded-md">
                    <div className="font-medium">Sponsors & Vendors</div>
                    <div className="space-y-1 mt-2">
                      <div className="flex justify-between text-sm">
                        <span>Active Sponsors:</span>
                        <span>3</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Contracted Vendors:</span>
                        <span>2</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Pending Payments:</span>
                        <span>R15,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cancellation Details */}
              <div>
                <h3 className="font-bold mb-4">Cancellation Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reason for Cancellation
                    </label>
                    <select
                      className="select-field"
                      value={cancellationReason}
                      onChange={(e) => setCancellationReason(e.target.value)}
                    >
                      <option value="">Select a reason...</option>
                      {reasons.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      className="input-field h-24"
                      placeholder="Provide additional context or instructions..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirmation
                    </label>
                    <p className="text-sm text-gray-600 mb-2">
                      Type "CANCEL" to confirm cancellation:
                    </p>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Type CANCEL here"
                      value={confirmText}
                      onChange={(e) => setConfirmText(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Summary */}
            <div className="mt-8 p-6 border rounded-md">
              <h4 className="font-bold mb-4">Impact of Cancellation</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="font-bold text-red-700">12 Members</div>
                  <div className="text-sm text-red-600">Will be notified</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="font-bold text-yellow-700">R15,000</div>
                  <div className="text-sm text-yellow-600">Refunds to process</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-700">5 Contracts</div>
                  <div className="text-sm text-blue-600">To be terminated</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-t p-6 flex justify-between">
            <div className="flex space-x-3">
              <button
                onClick={() => onNavigate("viewCampaign")}
                className="btn-secondary"
              >
                Confirm Cancel
              </button>
              <button className="btn-secondary">
                Save for Later
              </button>
            </div>
            <button
              onClick={handleCancel}
              disabled={confirmText !== "CANCEL" || !cancellationReason}
              className={`px-6 py-2 rounded-md ${
                confirmText === "CANCEL" && cancellationReason
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Cancel Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}