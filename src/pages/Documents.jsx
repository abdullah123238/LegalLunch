import DashboardLayout from "../components/DashboardLayout";
import { Button } from "../components/ui/button";
import { 
  FileText, 
  Plus, 
  Download, 
  Eye, 
  Share2, 
  Filter,
  Search,
  Calendar,
  User,
  MoreVertical
} from "lucide-react";

const Documents = () => {
  // Mock document data
  const documents = [
    {
      id: 1,
      name: "Articles of Incorporation",
      type: "Incorporation",
      status: "Completed",
      createdDate: "2024-01-15",
      lastModified: "2024-01-15",
      size: "245 KB",
      author: "LegalLaunch System"
    },
    {
      id: 2,
      name: "Corporate Bylaws",
      type: "Incorporation", 
      status: "Completed",
      createdDate: "2024-01-15",
      lastModified: "2024-01-16",
      size: "312 KB",
      author: "LegalLaunch System"
    },
    {
      id: 3,
      name: "Stock Certificate - Founder Shares",
      type: "Equity",
      status: "Draft",
      createdDate: "2024-01-16",
      lastModified: "2024-01-16",
      size: "128 KB",
      author: "John Doe"
    },
    {
      id: 4,
      name: "Board Resolution - Initial Meeting",
      type: "Corporate",
      status: "Pending Review",
      createdDate: "2024-01-16",
      lastModified: "2024-01-16",
      size: "89 KB",
      author: "John Doe"
    },
    {
      id: 5,
      name: "Employment Agreement Template",
      type: "HR",
      status: "Template",
      createdDate: "2024-01-10",
      lastModified: "2024-01-10", 
      size: "156 KB",
      author: "LegalLaunch System"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pending Review':
        return 'bg-orange-100 text-orange-800';
      case 'Template':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Incorporation':
        return 'bg-purple-100 text-purple-800';
      case 'Equity':
        return 'bg-green-100 text-green-800';
      case 'Corporate':
        return 'bg-blue-100 text-blue-800';
      case 'HR':
        return 'bg-orange-100 text-orange-800';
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
            <h1 className="text-3xl font-bold text-legallaunch-navy">Documents</h1>
            <p className="text-gray-600 mt-2">Manage your legal documents and templates</p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button className="bg-legallaunch-green hover:bg-legallaunch-green-dark text-white">
              <Plus className="mr-2 h-4 w-4" />
              Generate Document
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-legallaunch-green focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                Date Range
              </Button>
            </div>
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Document
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Modified
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Size
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-legallaunch-navy/10 flex items-center justify-center">
                            <FileText className="h-5 w-5 text-legallaunch-navy" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <User className="mr-1 h-3 w-3" />
                            {doc.author}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(doc.type)}`}>
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(doc.lastModified).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {doc.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Document Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <div className="text-2xl font-bold text-legallaunch-navy">5</div>
            <div className="text-sm text-gray-600">Total Documents</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <div className="text-2xl font-bold text-green-600">2</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <div className="text-2xl font-bold text-yellow-600">2</div>
            <div className="text-sm text-gray-600">In Progress</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <div className="text-2xl font-bold text-blue-600">1</div>
            <div className="text-sm text-gray-600">Templates</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Documents;
