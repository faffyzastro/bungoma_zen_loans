import { supabase } from "@/integrations/supabase/client";

export interface AnalyticsData {
  totalApplications: number;
  totalLoanAmount: number;
  approvedApplications: number;
  approvedAmount: number;
  pendingApplications: number;
  rejectedApplications: number;
  averageLoanAmount: number;
  applicationsByType: Record<string, number>;
  applicationsByMonth: Array<{
    month: string;
    count: number;
    amount: number;
  }>;
  statusDistribution: Array<{
    status: string;
    count: number;
    percentage: number;
  }>;
  topLoanTypes: Array<{
    type: string;
    count: number;
    totalAmount: number;
  }>;
}

export class AnalyticsService {
  static async getAnalyticsData(): Promise<AnalyticsData> {
    try {
      // Fetch all applications
      const { data: applications, error } = await supabase
        .from("loan_applications")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      if (!applications || applications.length === 0) {
        return this.getEmptyAnalytics();
      }

      // Calculate basic metrics
      const totalApplications = applications.length;
      const totalLoanAmount = applications.reduce((sum, app) => sum + app.loan_amount, 0);
      
      const approvedApplications = applications.filter(app => app.status === "approved");
      const approvedAmount = approvedApplications.reduce((sum, app) => sum + app.loan_amount, 0);
      
      const pendingApplications = applications.filter(app => app.status === "pending").length;
      const rejectedApplications = applications.filter(app => app.status === "rejected").length;
      
      const averageLoanAmount = totalLoanAmount / totalApplications;

      // Applications by type
      const applicationsByType = applications.reduce((acc, app) => {
        acc[app.loan_type] = (acc[app.loan_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Applications by month (last 12 months)
      const applicationsByMonth = this.getApplicationsByMonth(applications);

      // Status distribution
      const statusDistribution = [
        {
          status: "Approved",
          count: approvedApplications.length,
          percentage: Math.round((approvedApplications.length / totalApplications) * 100)
        },
        {
          status: "Pending",
          count: pendingApplications,
          percentage: Math.round((pendingApplications / totalApplications) * 100)
        },
        {
          status: "Rejected",
          count: rejectedApplications,
          percentage: Math.round((rejectedApplications / totalApplications) * 100)
        }
      ];

      // Top loan types
      const topLoanTypes = Object.entries(applicationsByType)
        .map(([type, count]) => {
          const typeApplications = applications.filter(app => app.loan_type === type);
          const totalAmount = typeApplications.reduce((sum, app) => sum + app.loan_amount, 0);
          return { type, count, totalAmount };
        })
        .sort((a, b) => b.count - a.count);

      return {
        totalApplications,
        totalLoanAmount,
        approvedApplications: approvedApplications.length,
        approvedAmount,
        pendingApplications,
        rejectedApplications,
        averageLoanAmount,
        applicationsByType,
        applicationsByMonth,
        statusDistribution,
        topLoanTypes
      };

    } catch (error) {
      console.error("Error fetching analytics data:", error);
      return this.getEmptyAnalytics();
    }
  }

  private static getApplicationsByMonth(applications: any[]) {
    const months = [];
    const now = new Date();
    
    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = date.toISOString().slice(0, 7); // YYYY-MM format
      const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      
      const monthApplications = applications.filter(app => {
        const appDate = new Date(app.created_at);
        return appDate.getFullYear() === date.getFullYear() && 
               appDate.getMonth() === date.getMonth();
      });
      
      const count = monthApplications.length;
      const amount = monthApplications.reduce((sum, app) => sum + app.loan_amount, 0);
      
      months.push({
        month: monthName,
        count,
        amount
      });
    }
    
    return months;
  }

  private static getEmptyAnalytics(): AnalyticsData {
    return {
      totalApplications: 0,
      totalLoanAmount: 0,
      approvedApplications: 0,
      approvedAmount: 0,
      pendingApplications: 0,
      rejectedApplications: 0,
      averageLoanAmount: 0,
      applicationsByType: {},
      applicationsByMonth: [],
      statusDistribution: [],
      topLoanTypes: []
    };
  }

  static async getApplicationTrends(days: number = 30) {
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const { data: applications, error } = await supabase
        .from("loan_applications")
        .select("*")
        .gte("created_at", startDate.toISOString())
        .order("created_at", { ascending: true });

      if (error) {
        throw error;
      }

      // Group by day
      const dailyData = applications?.reduce((acc, app) => {
        const date = new Date(app.created_at).toISOString().split('T')[0];
        if (!acc[date]) {
          acc[date] = { count: 0, amount: 0 };
        }
        acc[date].count += 1;
        acc[date].amount += app.loan_amount;
        return acc;
      }, {} as Record<string, { count: number; amount: number }>) || {};

      return Object.entries(dailyData).map(([date, data]) => ({
        date,
        count: data.count,
        amount: data.amount
      }));

    } catch (error) {
      console.error("Error fetching application trends:", error);
      return [];
    }
  }

  static async getConversionRates() {
    try {
      const { data: applications, error } = await supabase
        .from("loan_applications")
        .select("status, created_at");

      if (error) {
        throw error;
      }

      if (!applications || applications.length === 0) {
        return { approvalRate: 0, rejectionRate: 0, pendingRate: 0 };
      }

      const total = applications.length;
      const approved = applications.filter(app => app.status === "approved").length;
      const rejected = applications.filter(app => app.status === "rejected").length;
      const pending = applications.filter(app => app.status === "pending").length;

      return {
        approvalRate: Math.round((approved / total) * 100),
        rejectionRate: Math.round((rejected / total) * 100),
        pendingRate: Math.round((pending / total) * 100)
      };

    } catch (error) {
      console.error("Error fetching conversion rates:", error);
      return { approvalRate: 0, rejectionRate: 0, pendingRate: 0 };
    }
  }
}
