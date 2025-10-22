import { supabase } from "@/integrations/supabase/client";

export interface EmailNotification {
  to: string;
  subject: string;
  template: string;
  data: Record<string, any>;
}

export class EmailService {
  static async sendStatusUpdateNotification(
    email: string,
    fullName: string,
    loanType: string,
    loanAmount: number,
    status: string,
    applicationId: string
  ) {
    const subject = `Loan Application Update - ${status.toUpperCase()}`;
    
    let template = "";
    let message = "";
    
    switch (status) {
      case "approved":
        template = "loan_approved";
        message = `Congratulations! Your ${loanType} application for KSh ${loanAmount.toLocaleString()} has been approved. We will contact you within 24 hours to finalize the process.`;
        break;
      case "rejected":
        template = "loan_rejected";
        message = `We regret to inform you that your ${loanType} application for KSh ${loanAmount.toLocaleString()} was not approved at this time. Please contact us for more information.`;
        break;
      case "pending":
        template = "loan_received";
        message = `Thank you for your ${loanType} application for KSh ${loanAmount.toLocaleString()}. We are currently reviewing your application and will update you within 24-48 hours.`;
        break;
      default:
        template = "loan_update";
        message = `Your loan application status has been updated to ${status}.`;
    }

    // In a real app, you'd integrate with an email service like SendGrid, Resend, or AWS SES
    // For now, we'll log the email and store it in the database for demo purposes
    console.log("Email would be sent:", {
      to: email,
      subject,
      template,
      data: {
        fullName,
        loanType,
        loanAmount,
        status,
        message,
        applicationId
      }
    });

    // Store email notification in database for tracking
    const { error } = await supabase
      .from("email_notifications")
      .insert({
        to_email: email,
        subject,
        template,
        status: "sent",
        data: {
          fullName,
          loanType,
          loanAmount,
          status,
          message,
          applicationId
        }
      });

    if (error) {
      console.error("Failed to log email notification:", error);
    }

    return { success: true, message: "Email notification logged" };
  }

  static async sendReminderNotification(
    email: string,
    fullName: string,
    loanType: string,
    loanAmount: number,
    applicationId: string,
    daysPending: number
  ) {
    const subject = `Reminder: Your Loan Application is Still Pending`;
    const message = `Hello ${fullName}, your ${loanType} application for KSh ${loanAmount.toLocaleString()} has been pending for ${daysPending} days. We are working on it and will update you soon.`;

    console.log("Reminder email would be sent:", {
      to: email,
      subject,
      message
    });

    // Store reminder in database
    const { error } = await supabase
      .from("email_notifications")
      .insert({
        to_email: email,
        subject,
        template: "reminder",
        status: "sent",
        data: {
          fullName,
          loanType,
          loanAmount,
          daysPending,
          message,
          applicationId
        }
      });

    if (error) {
      console.error("Failed to log reminder notification:", error);
    }

    return { success: true, message: "Reminder notification logged" };
  }

  static async getNotificationHistory(applicationId?: string) {
    let query = supabase
      .from("email_notifications")
      .select("*")
      .order("created_at", { ascending: false });

    if (applicationId) {
      query = query.eq("data->applicationId", applicationId);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Failed to fetch notification history:", error);
      return [];
    }

    return data || [];
  }
}
