import { useEffect, useState } from "react";
import { SEO } from "@/components/seo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getLeads, deleteLead, updateLeadStatus } from "@/lib/firebase";

interface Lead {
  id: string;
  firebaseId?: string;
  name: string;
  mobile: string;
  city: string;
  plotSize: string;
  budget: string;
  projectType: string;
  startMonth: string;
  notes?: string;
  submittedAt: string;
  status: string;
}

// In-memory fallback storage for leads
let inMemoryLeads: Lead[] = [];

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  const syncAllToGoogleSheets = async () => {
    if (leads.length === 0) {
      toast({ title: "No leads to sync" });
      return;
    }

    setIsSyncing(true);
    try {
      const response = await fetch("/api/sync-all-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leads })
      });

      const result = await response.json();
      
      if (result.success) {
        toast({ 
          title: "Sync Complete!", 
          description: `${result.synced} of ${result.total} leads synced to Google Sheets` 
        });
      } else {
        toast({ title: "Sync Failed", variant: "destructive" });
      }
    } catch (error) {
      console.error("Sync error:", error);
      toast({ title: "Sync Failed", description: "Could not connect to server", variant: "destructive" });
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    // Subscribe to Firebase leads
    let unsubscribe: (() => void) | null = null;
    let pollInterval: NodeJS.Timeout | null = null;
    
    const loadLeads = () => {
      // Always try to load from localStorage first
      const loadStorageLeads = () => {
        try {
          const storedLeads = localStorage.getItem("nesthome_leads");
          console.log("Loading leads from localStorage:", storedLeads);
          if (storedLeads) {
            const parsedLeads = JSON.parse(storedLeads);
            setLeads(parsedLeads);
            inMemoryLeads = parsedLeads;
            console.log("✅ Loaded from localStorage:", parsedLeads.length, "leads");
          } else {
            setLeads([]);
            inMemoryLeads = [];
          }
        } catch (e) {
          console.error("Error loading leads from storage:", e);
          setLeads([]);
        }
      };
      
      // Load immediately
      loadStorageLeads();
      
      // Poll localStorage every 2 seconds for new leads
      pollInterval = setInterval(loadStorageLeads, 2000);
      
      // Also try Firebase in background
      try {
        const unsub = getLeads((firebaseLeads) => {
          console.log("✅ Leads from Firebase:", firebaseLeads);
          if (firebaseLeads && firebaseLeads.length > 0) {
            setLeads(firebaseLeads);
            inMemoryLeads = firebaseLeads;
          }
        });
        if (unsub) {
          unsubscribe = unsub;
        }
      } catch (error) {
        console.warn("Firebase not available, using localStorage only:", error);
      }
    };

    if (isAuthenticated) {
      loadLeads();
    }

    return () => {
      if (unsubscribe) unsubscribe();
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      setIsAuthenticated(true);
      toast({ title: "Welcome Admin" });
    } else {
      toast({ title: "Invalid Password", variant: "destructive" });
    }
  };

  const deleteLead = (id: string) => {
    const updatedLeads = leads.filter(lead => lead.id !== id);
    setLeads(updatedLeads);
    inMemoryLeads = updatedLeads;
    try {
      localStorage.setItem("nesthome_leads", JSON.stringify(updatedLeads));
    } catch (e) {
      console.error("Could not save to localStorage:", e);
    }
    toast({ title: "Lead Deleted" });
  };

  const addTestLead = () => {
    const testLead: Lead = {
      id: crypto.randomUUID(),
      name: "Test Customer",
      mobile: "9876543210",
      city: "Indore",
      plotSize: "1200",
      budget: "30L - 50L",
      projectType: "New Build",
      startMonth: "Next Month",
      submittedAt: new Date().toISOString(),
      status: "New"
    };
    
    const updatedLeads = [testLead, ...leads];
    setLeads(updatedLeads);
    inMemoryLeads = updatedLeads;
    
    try {
      localStorage.setItem("nesthome_leads", JSON.stringify(updatedLeads));
      console.log("Test lead added to localStorage:", updatedLeads);
      toast({ title: "Test Lead Added", description: "Check if this appears in the table" });
    } catch (e) {
      console.error("Could not save test lead:", e);
      toast({ title: "Saved in Memory", description: "localStorage unavailable, using memory" });
    }
  };

  const downloadCSV = () => {
    if (leads.length === 0) {
      toast({ title: "No leads to download" });
      return;
    }

    const headers = ["Date", "Name", "Mobile", "City", "Plot Size", "Budget", "Project Type", "Timeline", "Notes", "Status"];
    const rows = leads.map(lead => [
      new Date(lead.submittedAt).toLocaleString(),
      lead.name,
      lead.mobile,
      lead.city,
      lead.plotSize,
      lead.budget,
      lead.projectType,
      lead.startMonth,
      lead.notes || "",
      lead.status
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `nesthome-leads-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({ title: "Downloaded!", description: `${leads.length} leads exported to CSV` });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
         <SEO title="Admin Login" description="Admin Access Only" />
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                placeholder="Enter Admin Password"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" className="w-full">Login</Button>
              <p className="text-xs text-center text-muted-foreground">Contact Nesthome team if you forgot your password</p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <SEO title="Admin Dashboard" description="Manage Leads" />
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <h1 className="text-3xl font-bold text-slate-900">Lead Dashboard</h1>
          <div className="flex gap-2 flex-wrap">
             <Button size="sm" variant="secondary" className="bg-green-600 hover:bg-green-700 text-white" onClick={async () => {
               try {
                 const res = await fetch("/api/spreadsheet-url");
                 const data = await res.json();
                 if (data.url) {
                   window.open(data.url, "_blank");
                   toast({ title: "Opening Google Sheets" });
                 } else {
                   toast({ title: "Submit a lead first to create the spreadsheet" });
                 }
               } catch (e) {
                 toast({ title: "Could not open Google Sheets" });
               }
             }} data-testid="button-view-sheets">📊 View Google Sheets</Button>
             <Button 
               size="sm" 
               variant="secondary" 
               className="bg-blue-600 hover:bg-blue-700 text-white"
               onClick={syncAllToGoogleSheets}
               disabled={isSyncing}
               data-testid="button-sync-sheets"
             >
               {isSyncing ? (
                 <>
                   <RefreshCw className="w-4 h-4 mr-1 animate-spin" />
                   Syncing...
                 </>
               ) : (
                 "🔄 Sync All to Sheets"
               )}
             </Button>
             <Button size="sm" onClick={downloadCSV} data-testid="button-download-csv">📥 Download CSV</Button>
             <Button size="sm" onClick={() => {
                try {
                  const storedLeads = localStorage.getItem("nesthome_leads");
                  console.log("Manual refresh - stored leads:", storedLeads);
                  if (storedLeads) {
                    const parsed = JSON.parse(storedLeads);
                    setLeads(parsed);
                    inMemoryLeads = parsed;
                    toast({ title: `Leads Refreshed - ${parsed.length} leads found` });
                  } else if (inMemoryLeads.length > 0) {
                    setLeads(inMemoryLeads);
                    toast({ title: `Memory Leads - ${inMemoryLeads.length} found` });
                  } else {
                    toast({ title: "No leads found" });
                  }
                } catch (e) {
                  console.error("Refresh error:", e);
                  toast({ title: "Error loading leads" });
                }
             }}>Refresh</Button>
             <Button size="sm" variant="secondary" onClick={addTestLead}>+ Test Lead</Button>
             <Button variant="outline" size="sm" onClick={() => window.location.reload()}>Logout</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{leads.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">New Leads (Today)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {leads.filter(l => new Date(l.submittedAt).toDateString() === new Date().toDateString()).length}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            {leads.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No leads found yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Budget</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell className="whitespace-nowrap">
                          {new Date(lead.submittedAt).toLocaleDateString()}
                          <div className="text-xs text-muted-foreground">
                            {new Date(lead.submittedAt).toLocaleTimeString()}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{lead.name}</TableCell>
                        <TableCell>
                          <div>{lead.mobile}</div>
                          <div className="text-xs text-muted-foreground">{lead.city}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{lead.projectType}</div>
                          <div className="text-xs text-muted-foreground">{lead.plotSize} sq.ft</div>
                        </TableCell>
                        <TableCell>{lead.budget}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{lead.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" onClick={() => deleteLead(lead.id)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
