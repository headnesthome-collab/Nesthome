import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { syncLeadToGoogleSheets, getSpreadsheetUrl, type LeadData } from "./google-sheets";
import { sendLeadNotification } from "./email-notifications";
import { z } from "zod";

const leadSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  mobile: z.string().min(10, "Valid mobile required"),
  city: z.string().min(1, "City is required"),
  plotSize: z.string().min(1, "Plot size required"),
  budget: z.string().min(1, "Budget required"),
  projectType: z.string().min(1, "Project type required"),
  startMonth: z.string().min(1, "Start month required"),
  notes: z.string().optional(),
  submittedAt: z.string().optional(),
  status: z.string().optional()
});

export async function registerRoutes(app: Express): Promise<Server> {
  // API to save lead and sync to Google Sheets
  app.post("/api/leads", async (req, res) => {
    try {
      console.log("📥 Received lead data:", JSON.stringify(req.body));
      
      // Validate incoming data
      const parsed = leadSchema.safeParse(req.body);
      if (!parsed.success) {
        console.error("❌ Validation failed:", parsed.error);
        return res.status(400).json({ success: false, error: "Invalid lead data", details: parsed.error.errors });
      }
      
      const leadData: LeadData = {
        id: parsed.data.id || crypto.randomUUID(),
        name: parsed.data.name,
        mobile: parsed.data.mobile,
        city: parsed.data.city,
        plotSize: parsed.data.plotSize,
        budget: parsed.data.budget,
        projectType: parsed.data.projectType,
        startMonth: parsed.data.startMonth,
        notes: parsed.data.notes || "",
        submittedAt: parsed.data.submittedAt || new Date().toISOString(),
        status: parsed.data.status || "New"
      };

      // Sync to Google Sheets
      const sheetsSynced = await syncLeadToGoogleSheets(leadData);
      
      // Send email notification
      const emailSent = await sendLeadNotification(leadData);
      
      console.log("✅ Lead received:", leadData.name, "| Google Sheets:", sheetsSynced ? "✅" : "❌", "| Email:", emailSent ? "✅" : "❌");
      
      res.json({ 
        success: true, 
        leadId: leadData.id,
        googleSheetsSynced: sheetsSynced,
        emailNotificationSent: emailSent
      });
    } catch (error) {
      console.error("Error saving lead:", error);
      res.status(500).json({ success: false, error: "Failed to save lead" });
    }
  });

  // API to get Google Sheets URL
  app.get("/api/spreadsheet-url", async (req, res) => {
    try {
      const url = await getSpreadsheetUrl();
      res.json({ url });
    } catch (error) {
      console.error("Error getting spreadsheet URL:", error);
      res.status(500).json({ url: null, error: "Failed to get spreadsheet URL" });
    }
  });

  // API to sync all leads to Google Sheets (bulk sync)
  app.post("/api/sync-all-leads", async (req, res) => {
    try {
      const leads = req.body.leads as LeadData[];
      
      if (!leads || !Array.isArray(leads)) {
        return res.status(400).json({ success: false, error: "No leads provided" });
      }

      console.log(`📤 Syncing ${leads.length} leads to Google Sheets...`);
      
      let synced = 0;
      let failed = 0;

      for (const lead of leads) {
        const success = await syncLeadToGoogleSheets(lead);
        if (success) {
          synced++;
        } else {
          failed++;
        }
      }

      console.log(`✅ Bulk sync complete: ${synced} synced, ${failed} failed`);
      
      res.json({ 
        success: true, 
        synced, 
        failed,
        total: leads.length
      });
    } catch (error) {
      console.error("Error in bulk sync:", error);
      res.status(500).json({ success: false, error: "Failed to sync leads" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
