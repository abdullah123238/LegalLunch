import DashboardLayout from "../components/DashboardLayout";
import { Button } from "../components/ui/button";
import { 
  Building, 
  FileText, 
  Clock, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Plus,
  ExternalLink,
  Calendar,
  DollarSign,
  Shield
} from "lucide-react";

const Dashboard = () => {
  // Mock data - in real app this would come from API
  const stats = [
    {
      title: "Incorporation Status",
      value: "Completed",
      icon: Building,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Documents Generated",
      value: "12",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Team Members",
      value: "3",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Funding Raised",
      value: "$0",
      icon: DollarSign,
      color: "text-gray-600",
      bgColor: "bg-gray-50"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: "document",
      title: "Articles of Incorporation filed",
      description: "Your Delaware C-Corp has been successfully incorporated",
      time: "2 hours ago",
      status: "completed"
    },
    {
      id: 2,
      type: "compliance",
      title: "EIN received",
      description: "Federal Tax ID: 88-1234567",
      time: "1 day ago",
      status: "completed"
    },
    {
      id: 3,
      type: "reminder",
      title: "Annual report due soon",
      description: "Delaware annual report due in 45 days",
      time: "2 days ago",
      status: "pending"
    }
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: "Issue founder shares",
      description: "Allocate initial equity to founders",
      dueDate: "Today",
      priority: "high"
    },
    {
      id: 2,
      title: "Set up corporate bank account",
      description: "Open business banking with required documents",
      dueDate: "This week",
      priority: "medium"
    },
    {
      id: 3,
      title: "Employee handbook template",
      description: "Create standardized policies and procedures",
      dueDate: "Next week",
      priority: "low"
    }
  ];

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-legallaunch-navy">Welcome back, John!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your startup today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-legallaunch-navy mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button className="w-full justify-start bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  Generate Document
                </Button>
                <Button variant="outline" className="w-full justify-start border-legallaunch-navy text-legallaunch-navy hover:bg-legallaunch-navy hover:text-white">
                  <Users className="mr-2 h-4 w-4" />
                  Invite Team Member
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Lawyer Review
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Start Fundraising
                </Button>
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mt-6">
              <h2 className="text-lg font-semibold text-legallaunch-navy mb-4">Upcoming Tasks</h2>
              <div className="space-y-4">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="flex items-start space-x-3">
                    <div className={`mt-1 h-2 w-2 rounded-full ${
                      task.priority === 'high' ? 'bg-red-500' :
                      task.priority === 'medium' ? 'bg-yellow-500' : 'bg-gray-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{task.title}</p>
                      <p className="text-xs text-gray-500">{task.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{task.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-legallaunch-navy">Recent Activity</h2>
                <Button variant="ghost" size="sm" className="text-legallaunch-green">
                  View All
                  <ExternalLink className="ml-1 h-3 w-3" />
                </Button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-0">
                    <div className={`mt-1 p-2 rounded-full ${
                      activity.status === 'completed' ? 'bg-green-50' : 'bg-yellow-50'
                    }`}>
                      {activity.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <Clock className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance Overview */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-legallaunch-navy flex items-center">
                  <Shield className="mr-2 h-5 w-5" />
                  Compliance Status
                </h2>
                <Button variant="ghost" size="sm" className="text-legallaunch-green">
                  View Details
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Delaware Filing</p>
                    <p className="text-xs text-gray-500">Current</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Federal EIN</p>
                    <p className="text-xs text-gray-500">Obtained</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="text-sm font-medium">Annual Report</p>
                    <p className="text-xs text-gray-500">Due in 45 days</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Registered Agent</p>
                    <p className="text-xs text-gray-500">Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
