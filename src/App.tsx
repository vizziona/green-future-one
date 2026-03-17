import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DonateProvider } from "@/context/DonateContext";
import DonateModal from "@/components/DonateModal";
import { useDonate } from "@/context/DonateContext";
import Index from "./pages/Index.tsx";
import WhoWeAre from "./pages/WhoWeAre.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const AppContent = () => {
  const { isOpen, closeDonateModal } = useDonate();

  return (
    <>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <DonateModal isOpen={isOpen} onClose={closeDonateModal} />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <DonateProvider>
        <AppContent />
      </DonateProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
