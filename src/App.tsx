import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "./pages/Landing.tsx";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Marketplace from "./pages/Marketplace.tsx";
import { AuthProvider } from "./lib/auth";
import Login from "./pages/auth/Login.tsx";
import Signup from "./pages/auth/Signup.tsx";
import ResetPassword from "./pages/auth/ResetPassword.tsx";
import Account from "./pages/seller/Account.tsx";
import MyListings from "./pages/seller/MyListings.tsx";
import SellNew from "./pages/seller/SellNew.tsx";
import ListingDetail from "./pages/ListingDetail.tsx";
import SellerProfile from "./pages/SellerProfile.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<Index />} />
          <Route path="/shop" element={<Index />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sell" element={<SellNew />} />
          <Route path="/sell/new" element={<SellNew />} />
          <Route path="/sell/:id/edit" element={<SellNew />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/listings" element={<MyListings />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/u/:username" element={<SellerProfile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </AuthProvider>
  </QueryClientProvider>
);

export default App;
