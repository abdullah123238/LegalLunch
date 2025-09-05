import DashboardLayout from "../components/DashboardLayout";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { 
  Users, 
  Plus, 
  Send, 
  MessageSquare, 
  Eye, 
  PenTool,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Mail,
  Calendar,
  User
} from "lucide-react";
import { useState } from "react";

const Collaboration = () => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("viewer");

  // Mock data for active collaborations
  const activeDocuments = [
    {
      id: 1,
      name: "Series A Term Sheet",
      type: "Fundraising",
      status: "In Review",
      collaborators: [
        { name: "John Doe", role: "Founder", status: "Signed", avatar: "JD" },
        { name: "Jane Smith", role: "Co-Founder", status: "Pending", avatar: "JS" },
        { name: "Mike Wilson", role: "Investor", status: "Reviewing", avatar: "MW" }
      ],
      lastActivity: "2 hours ago",
      comments: 3
    },
    {
      id: 2,
      name: "Employee Agreement - Sarah Chen",
      type: "HR",
      status: "Pending Signatures",
      collaborators: [
        { name: "John Doe", role: "Founder", status: "Signed", avatar: "JD" },
        { name: "Sarah Chen", role: "Employee", status: "Pending", avatar: "SC" }
      ],
      lastActivity: "1 day ago",
      comments: 1
    },
    {
      id: 3,
      name: "Board Resolution - Q1 2024",
      type: "Corporate",
      status: "Draft",
      collaborators: [
        { name: "John Doe", role: "Founder", status: "Draft", avatar: "JD" },
        { name: "Jane Smith", role: "Co-Founder", status: "Not Started", avatar: "JS" }
      ],
      lastActivity: "3 days ago",
      comments: 0
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "signature",
      user: "John Doe",
      action: "signed",
      document: "Series A Term Sheet",
      time: "2 hours ago"
    },
    {
      id: 2,
      type: "comment",
      user: "Mike Wilson",
      action: "commented on",
      document: "Series A Term Sheet",
      time: "4 hours ago"
    },
    {
      id: 3,
      type: "invite",
      user: "Jane Smith",
      action: "invited Sarah Chen to review",
      document: "Employee Agreement",
      time: "1 day ago"
    }
  ];

  const handleInvite = () => {
    if (inviteEmail) {
      console.log("Inviting:", inviteEmail, "as", inviteRole);
      setInviteEmail("");
      setShowInviteModal(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Signed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Reviewing':
        return 'bg-blue-100 text-blue-800';
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDocumentStatusColor = (status) => {
    switch (status) {
      case 'In Review':
        return 'bg-blue-100 text-blue-800';
      case 'Pending Signatures':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-legallaunch-navy">Collaboration</h1>
            <p className="text-gray-600 mt-2">Manage document reviews, signatures, and team collaboration</p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button 
              onClick={() => setShowInviteModal(true)}
              className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white"
            >
              <Plus className="mr-2 h-4 w-4" />
              Invite Collaborator
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Documents */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-legallaunch-navy">Active Documents</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {activeDocuments.map((doc) => (
                  <div key={doc.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-legallaunch-navy/10 rounded-lg flex items-center justify-center">
                            <FileText className="h-5 w-5 text-legallaunch-navy" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{doc.name}</h3>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-sm text-gray-500">{doc.type}</span>
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getDocumentStatusColor(doc.status)}`}>
                              {doc.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageSquare className="h-4 w-4" />
                          {doc.comments > 0 && (
                            <span className="ml-1 text-xs">{doc.comments}</span>
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Collaborators */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Collaborators</h4>
                      <div className="flex flex-wrap gap-3">
                        {doc.collaborators.map((collaborator, index) => (
                          <div key={index} className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2">
                            <div className="w-6 h-6 bg-legallaunch-navy text-white rounded-full flex items-center justify-center text-xs font-semibold">
                              {collaborator.avatar}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{collaborator.name}</div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-gray-500">{collaborator.role}</span>
                                <span className={`inline-flex px-1.5 py-0.5 text-xs font-semibold rounded ${getStatusColor(collaborator.status)}`}>
                                  {collaborator.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3 w-3" />
                          {doc.lastActivity}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Send className="mr-1 h-3 w-3" />
                          Send Reminder
                        </Button>
                        <Button variant="outline" size="sm">
                          <PenTool className="mr-1 h-3 w-3" />
                          Sign Document
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-legallaunch-navy mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {activity.type === 'signature' && (
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                      )}
                      {activity.type === 'comment' && (
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <MessageSquare className="h-4 w-4 text-blue-600" />
                        </div>
                      )}
                      {activity.type === 'invite' && (
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <Mail className="h-4 w-4 text-purple-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                        <span className="font-medium">{activity.document}</span>
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-legallaunch-navy mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Review
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Manage Team
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  Document Templates
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Invite Modal */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-legallaunch-navy mb-4">
                Invite Collaborator
              </h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="inviteEmail">Email Address</Label>
                  <Input
                    id="inviteEmail"
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="colleague@example.com"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="inviteRole">Role</Label>
                  <select
                    id="inviteRole"
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-legallaunch-green focus:border-transparent"
                  >
                    <option value="viewer">Viewer</option>
                    <option value="reviewer">Reviewer</option>
                    <option value="signer">Signer</option>
                    <option value="editor">Editor</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <Button 
                  variant="outline" 
                  onClick={() => setShowInviteModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleInvite}
                  className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white"
                >
                  Send Invitation
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Collaboration;
