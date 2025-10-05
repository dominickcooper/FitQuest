import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import PointsDisplay from "@/components/PointsDisplay";
import DashboardPage from "@/pages/DashboardPage";
import TrackPage from "@/pages/TrackPage";
import BadgesPage from "@/pages/BadgesPage";
import ProfilePage from "@/pages/ProfilePage";
import SocialPage from "@/pages/SocialPage";
import { Home, TrendingUp, Award, User, Users } from "lucide-react";

function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: Home, testId: "nav-dashboard" },
    { path: "/track", label: "Track", icon: TrendingUp, testId: "nav-track" },
    { path: "/social", label: "Social", icon: Users, testId: "nav-social" },
    { path: "/badges", label: "Badges", icon: Award, testId: "nav-badges" },
    { path: "/profile", label: "Profile", icon: User, testId: "nav-profile" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground font-bold text-lg">
              FQ
            </div>
            <h1 className="text-xl font-bold text-foreground font-[Outfit] hidden sm:block">
              FitQuest
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <PointsDisplay points={2450} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
        <div className="grid grid-cols-5 h-16">
          {navItems.map(({ path, label, icon: Icon, testId }) => (
            <Link key={path} href={path}>
              <div
                className={`flex flex-col items-center justify-center gap-1 h-full hover-elevate cursor-pointer ${
                  location === path ? "text-primary" : "text-muted-foreground"
                }`}
                data-testid={testId}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            </Link>
          ))}
        </div>
      </nav>

      <nav className="hidden md:block sticky top-16 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-4">
          <div className="flex h-14 items-center gap-6">
            {navItems.map(({ path, label, icon: Icon, testId }) => (
              <Link key={path} href={path}>
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-md hover-elevate transition-colors cursor-pointer ${
                    location === path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground"
                  }`}
                  data-testid={testId}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

function Router() {
  return (
    <div className="pb-16 md:pb-0">
      <Switch>
        <Route path="/" component={DashboardPage} />
        <Route path="/track" component={TrackPage} />
        <Route path="/social" component={SocialPage} />
        <Route path="/badges" component={BadgesPage} />
        <Route path="/profile" component={ProfilePage} />
        <Route>
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-2">404</h1>
              <p className="text-muted-foreground">Page not found</p>
            </div>
          </div>
        </Route>
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Navigation />
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
