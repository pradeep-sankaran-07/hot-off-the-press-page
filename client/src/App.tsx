import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Q4Q1Release from "@/pages/Q4Q1Release";
import TestImages from "@/pages/TestImages";
import TestFeatureImage from "@/pages/TestFeatureImage";
import AdminFeedback from "@/pages/AdminFeedback";
import Feedback from "@/pages/Feedback";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";
import FeedbackButton from "@/components/hot-off-press/FeedbackButton";

function Router() {
  const [location] = useLocation();
  
  // Only show the floating button on main pages, not on the feedback page itself
  const showFloatingButton = !location.includes('/feedback') && 
                            !location.includes('/admin');
  
  return (
    <>
      <Switch>
        <Route path="/" component={Q4Q1Release} />
        <Route path="/test-images" component={TestImages} />
        <Route path="/test-feature-image" component={TestFeatureImage} />
        <Route path="/admin/feedback" component={AdminFeedback} />
        <Route path="/admin" component={Admin} />
        <Route path="/feedback" component={Feedback} />
        <Route component={NotFound} />
      </Switch>
      
      {/* Floating feedback button that redirects to feedback page */}
      {showFloatingButton && (
        <FeedbackButton 
          variant="fixed-idea"
          label="See and submit feature ideas"
          redirectToFeedbackPage={true}
        />
      )}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
