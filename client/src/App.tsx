import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProfilePage from "@/pages/ProfilePage";
import CMSPage from "@/pages/CMSPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* CMS Route */}
      <Route path="/cms" component={CMSPage} />
      
      {/* Main Profile Route */}
      <Route path="/:username" component={ProfilePage} />
      
      {/* Default Redirect to a demo user for this showcase */}
      <Route path="/">
        <Redirect to="/Navdeep" />
      </Route>
      
      {/* 404 Route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
