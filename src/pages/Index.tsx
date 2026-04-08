import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Database, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container max-w-2xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-3 tracking-tight">
          Zeerostock
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
          Surplus inventory search and management platform
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
          <Link to="/search" className="group">
            <div className="bg-card rounded-lg border p-6 hover:border-primary/50 hover:shadow-md transition-all text-left">
              <Search className="h-8 w-8 text-primary mb-3" />
              <h2 className="font-heading font-semibold text-foreground mb-1">
                Assignment A
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                Search-focused — Inventory Search API + UI
              </p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          <Link to="/database" className="group">
            <div className="bg-card rounded-lg border p-6 hover:border-primary/50 hover:shadow-md transition-all text-left">
              <Database className="h-8 w-8 text-primary mb-3" />
              <h2 className="font-heading font-semibold text-foreground mb-1">
                Assignment B
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                Database-focused — Inventory DB + APIs
              </p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
