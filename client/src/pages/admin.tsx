import { useEffect, useState } from "react";
import { SEO } from "@/components/seo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Lead {
  id: string;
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

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    // Load leads from local storage
    const storedLeads = localStorage.getItem("nesthome_leads");
    console.log("Stored leads from localStorage:", storedLeads);
    if (storedLeads) {
      const parsedLeads = JSON.parse(storedLeads);
      console.log("Parsed leads:", parsedLeads);
      setLeads(parsedLeads);
    } else {
      console.log("No leads found in localStorage");
    }
  }, []);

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
    localStorage.setItem("nesthome_leads", JSON.stringify(updatedLeads));
    toast({ title: "Lead Deleted" });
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
              <p className="text-xs text-center text-muted-foreground">Hint: admin123</p>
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Lead Dashboard</h1>
          <div className="flex gap-4">
             <Button variant="outline" onClick={() => window.location.reload()}>Logout</Button>
             <Button onClick={() => {
                const storedLeads = localStorage.getItem("nesthome_leads");
                console.log("Manual refresh - stored leads:", storedLeads);
                if (storedLeads) {
                  const parsed = JSON.parse(storedLeads);
                  setLeads(parsed);
                  toast({ title: `Leads Refreshed - ${parsed.length} leads found` });
                } else {
                  toast({ title: "No leads found in storage" });
                }
             }}>Refresh Data</Button>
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
