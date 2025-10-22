import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EmailService } from "@/services/emailService";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import { LogOut, Mail, Phone, Calendar, Search, Filter, Download, Send, CheckCircle, XCircle, Clock, DollarSign, FileText, Users, TrendingUp, BarChart3 } from "lucide-react";

interface LoanApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  loan_type: string;
  loan_amount: number;
  collateral_value: number | null;
  collateral_description: string | null;
  message: string | null;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState<LoanApplication[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedApplications, setSelectedApplications] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"applications" | "analytics">("applications");

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }

    // Check if user has admin role
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id)
      .eq("role", "admin")
      .single();

    if (!roleData) {
      toast({
        title: "Access Denied",
        description: "You don't have admin privileges",
        variant: "destructive",
      });
      navigate("/dashboard");
      return;
    }

    setIsAdmin(true);
    fetchApplications();
  };

  const fetchApplications = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("loan_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to load applications",
        variant: "destructive",
      });
    } else {
      setApplications(data || []);
    }
    setLoading(false);
  };

  const updateStatus = async (id: string, newStatus: string) => {
    const application = applications.find(app => app.id === id);
    if (!application) return;

    const { error } = await supabase
      .from("loan_applications")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    } else {
      // Send email notification
      try {
        await EmailService.sendStatusUpdateNotification(
          application.email,
          application.full_name,
          application.loan_type,
          application.loan_amount,
          newStatus,
          application.id
        );
      } catch (emailError) {
        console.error("Failed to send email notification:", emailError);
      }

      toast({
        title: "Status Updated",
        description: `Application marked as ${newStatus} and notification sent`,
      });
      fetchApplications();
    }
  };

  const bulkUpdateStatus = async (newStatus: string) => {
    if (selectedApplications.length === 0) {
      toast({
        title: "No Selection",
        description: "Please select applications to update",
        variant: "destructive",
      });
      return;
    }

    const { error } = await supabase
      .from("loan_applications")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .in("id", selectedApplications);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update applications",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Bulk Update Complete",
        description: `${selectedApplications.length} applications marked as ${newStatus}`,
      });
      setSelectedApplications([]);
      fetchApplications();
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.loan_type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalLoanAmount = applications.reduce((sum, app) => sum + app.loan_amount, 0);
  const approvedAmount = applications
    .filter(app => app.status === "approved")
    .reduce((sum, app) => sum + app.loan_amount, 0);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "rejected":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage loan applications and view analytics</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === "applications" ? "default" : "outline"}
            onClick={() => setActiveTab("applications")}
          >
            <FileText className="mr-2 h-4 w-4" />
            Applications
          </Button>
          <Button
            variant={activeTab === "analytics" ? "default" : "outline"}
            onClick={() => setActiveTab("analytics")}
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </Button>
        </div>

        {activeTab === "applications" && (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{applications.length}</div>
                  <p className="text-xs text-muted-foreground">All time</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">
                    {applications.filter(app => app.status === "pending").length}
                  </div>
                  <p className="text-xs text-muted-foreground">Awaiting decision</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Approved</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {applications.filter(app => app.status === "approved").length}
                  </div>
                  <p className="text-xs text-muted-foreground">KSh {approvedAmount.toLocaleString()}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    KSh {totalLoanAmount.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">All applications</p>
                </CardContent>
              </Card>
            </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder="Search by name, email, or loan type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedApplications.length > 0 && (
          <div className="bg-muted/50 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {selectedApplications.length} application(s) selected
              </span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => bulkUpdateStatus("approved")}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve All
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => bulkUpdateStatus("rejected")}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject All
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSelectedApplications([])}
                >
                  Clear Selection
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">
            Applications ({filteredApplications.length})
          </h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((app) => (
              <Card key={app.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={selectedApplications.includes(app.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedApplications([...selectedApplications, app.id]);
                          } else {
                            setSelectedApplications(selectedApplications.filter(id => id !== app.id));
                          }
                        }}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{app.full_name}</h3>
                          <Badge className={`${getStatusColor(app.status)} flex items-center gap-1`}>
                            {app.status === "approved" && <CheckCircle className="w-3 h-3" />}
                            {app.status === "pending" && <Clock className="w-3 h-3" />}
                            {app.status === "rejected" && <XCircle className="w-3 h-3" />}
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {app.email}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {app.phone}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {new Date(app.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Select value={app.status} onValueChange={(value) => updateStatus(app.id, value)}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                      {app.status === "pending" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            const daysPending = Math.floor(
                              (new Date().getTime() - new Date(app.created_at).getTime()) / (1000 * 60 * 60 * 24)
                            );
                            try {
                              await EmailService.sendReminderNotification(
                                app.email,
                                app.full_name,
                                app.loan_type,
                                app.loan_amount,
                                app.id,
                                daysPending
                              );
                              toast({
                                title: "Reminder Sent",
                                description: `Reminder sent to ${app.full_name}`,
                              });
                            } catch (error) {
                              toast({
                                title: "Error",
                                description: "Failed to send reminder",
                                variant: "destructive",
                              });
                            }
                          }}
                        >
                          <Send className="mr-2 h-4 w-4" />
                          Remind
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="font-semibold mb-1">Loan Details</p>
                      <p className="text-sm">Type: {app.loan_type}</p>
                      <p className="text-sm">Amount: KSh {app.loan_amount.toLocaleString()}</p>
                    </div>
                    {app.collateral_description && (
                      <div>
                        <p className="font-semibold mb-1">Collateral</p>
                        <p className="text-sm">{app.collateral_description}</p>
                        {app.collateral_value && (
                          <p className="text-sm">Value: KSh {app.collateral_value.toLocaleString()}</p>
                        )}
                      </div>
                    )}
                    {app.message && (
                      <div className="md:col-span-2">
                        <p className="font-semibold mb-1">Message</p>
                        <p className="text-sm">{app.message}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
          </>
        )}

        {activeTab === "analytics" && (
          <AnalyticsDashboard />
        )}
      </main>
      <Footer />
    </div>
  );
}
