import { useState } from 'react';
import { ArrowLeft, UserPlus, Search, Building, X, Check } from 'lucide-react';

interface AddMembersPageProps {
  onNavigate: (page: string) => void;
}

export default function AddMembersPage({ onNavigate }: AddMembersPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [selectedSponsors, setSelectedSponsors] = useState<string[]>([]);

  const members = [
    { id: "1", name: "Alicia Jones", email: "alicia@example.com", role: "Admin", type: "member" },
    { id: "2", name: "Ayanda Khumalo", email: "ayanda@example.com", role: "Contributor", type: "member" },
    { id: "3", name: "Shaun Mkhize", email: "shaun@example.com", role: "Admin", type: "member" },
  ];

  const sponsors = [
    { id: "s1", name: "Kash Contact Group", type: "Corporate Sponsor", category: "corporate" },
    { id: "s2", name: "Chibulo Moonde", type: "Individual Sponsor", category: "individual" },
    { id: "s3", name: "Tech Solutions Inc", type: "Corporate Sponsor", category: "corporate" },
  ];

  const toggleMember = (id: string) => {
    setSelectedMembers((prev: string[]) =>
      prev.includes(id)
        ? prev.filter((memberId: string) => memberId !== id)
        : [...prev, id]
    );
  };

  const toggleSponsor = (id: string) => {
    setSelectedSponsors((prev: string[]) =>
      prev.includes(id)
        ? prev.filter((sponsorId: string) => sponsorId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate("corporateDashboard")}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Add Members</h1>
          </div>
          <div className="text-sm text-gray-600">
            Invite team members to manage campaign & sponsors to sponsor it
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Add Members */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Add Team Members</h2>
              <UserPlus className="w-5 h-5 text-gray-400" />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by email or username
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter email or username"
                  className="input-field pl-10"
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Role
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input type="radio" name="role" className="mr-2" defaultChecked />
                  Admin
                </label>
                <label className="flex items-center">
                  <input type="radio" name="role" className="mr-2" />
                  Contributor
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-700">Invites</h3>
              {members.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-gray-600">{member.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleMember(member.id)}
                    className={`px-3 py-1 rounded text-sm ${
                      selectedMembers.includes(member.id)
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {selectedMembers.includes(member.id) ? "Added" : "Add"}
                  </button>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 btn-primary">
              Add Selected Members
            </button>
          </div>

          {/* Right Column - Add Sponsors */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Add Sponsors</h2>
              <Building className="w-5 h-5 text-gray-400" />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search sponsors
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for sponsors"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Sponsor Type
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input type="radio" name="sponsorType" className="mr-2" defaultChecked />
                  All
                </label>
                <label className="flex items-center">
                  <input type="radio" name="sponsorType" className="mr-2" />
                  Corporate
                </label>
                <label className="flex items-center">
                  <input type="radio" name="sponsorType" className="mr-2" />
                  Individual
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-gray-700">Available Sponsors</h3>
              {sponsors.map((sponsor) => (
                <div key={sponsor.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium">{sponsor.name}</p>
                      <p className="text-sm text-gray-600">{sponsor.type}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSponsor(sponsor.id)}
                    className={`px-3 py-1 rounded text-sm ${
                      selectedSponsors.includes(sponsor.id)
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {selectedSponsors.includes(sponsor.id) ? "Added" : "Add"}
                  </button>
                </div>
              ))}
            </div>

            <div className="flex space-x-3 mt-6">
              <button className="flex-1 btn-secondary">Invite New Sponsor</button>
              <button className="flex-1 btn-primary">Add Selected</button>
            </div>
          </div>
        </div>

        {/* Selected Summary */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold mb-4">Selected Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Team Members ({selectedMembers.length})</h4>
              {selectedMembers.length === 0 ? (
                <p className="text-gray-500 text-sm">No members selected</p>
              ) : (
                <div className="space-y-2">
                  {selectedMembers.map((id: string) => {
                    const member = members.find(m => m.id === id);
                    return member ? <div key={id} className="text-sm">{member.name}</div> : null;
                  })}
                </div>
              )}
            </div>
            <div>
              <h4 className="font-medium mb-2">Sponsors ({selectedSponsors.length})</h4>
              {selectedSponsors.length === 0 ? (
                <p className="text-gray-500 text-sm">No sponsors selected</p>
              ) : (
                <div className="space-y-2">
                  {selectedSponsors.map((id: string) => {
                    const sponsor = sponsors.find(s => s.id === id);
                    return sponsor ? <div key={id} className="text-sm">{sponsor.name}</div> : null;
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}