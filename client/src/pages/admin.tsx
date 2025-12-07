import { useState } from "react";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  FileText, 
  Folder, 
  MessageSquare, 
  Settings, 
  LogOut,
  TrendingUp,
  Users,
  Eye
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const SidebarItem = ({ icon: Icon, label, id }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
        activeTab === id 
          ? "bg-primary text-primary-foreground" 
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-background flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border p-6 hidden md:block h-[calc(100vh-80px)] sticky top-20">
        <h2 className="text-lg font-bold mb-8 px-4">Admin Panel</h2>
        <nav className="space-y-2">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" id="dashboard" />
          <SidebarItem icon={Folder} label="Projects" id="projects" />
          <SidebarItem icon={FileText} label="Blog Posts" id="blog" />
          <SidebarItem icon={MessageSquare} label="Messages" id="messages" />
          <SidebarItem icon={Settings} label="Settings" id="settings" />
        </nav>
        <div className="absolute bottom-6 left-6 right-6">
          <Button variant="outline" className="w-full gap-2">
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 overflow-y-auto">
        {activeTab === "dashboard" && (
          <div className="space-y-8">
             <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Dashboard Overview</h1>
                <Button>Create New</Button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: "Total Views", value: "12,450", icon: Eye, change: "+12%" },
                  { label: "Projects", value: "14", icon: Folder, change: "+2" },
                  { label: "Messages", value: "28", icon: MessageSquare, change: "+5" },
                ].map((stat, i) => (
                  <div key={i} className="bg-card border border-border p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-muted-foreground font-medium">{stat.label}</span>
                      <stat.icon className="text-primary opacity-80" size={24} />
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="text-3xl font-bold">{stat.value}</span>
                      <span className="text-green-500 text-sm font-medium flex items-center gap-1">
                        <TrendingUp size={14} /> {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
             </div>

             <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                       <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold">
                         U
                       </div>
                       <div>
                         <p className="font-medium">User submitted a contact form</p>
                         <p className="text-xs text-muted-foreground">2 hours ago</p>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        )}
        
        {activeTab !== "dashboard" && (
           <div className="flex flex-col items-center justify-center h-[50vh] text-center">
              <HandWrittenTitle title="Coming Soon" subtitle="This section is under construction" />
           </div>
        )}
      </main>
    </div>
  );
}
