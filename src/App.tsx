import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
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
import ProductPage from "./pages/ProductPage.tsx";
import InstallPrompt from "./components/InstallPrompt";
import MobileBottomBar from "./components/MobileBottomBar";
import { RevealObserver } from "./lib/motion";
import Shop from "./pages/Shop.tsx";
import { CartProvider } from "./lib/cart";
import CartDrawer from "./components/CartDrawer";
import Cart from "./pages/shop/Cart.tsx";
import Checkout from "./pages/shop/Checkout.tsx";
import OrderConfirmed from "./pages/shop/OrderConfirmed.tsx";
import SellHub from "./pages/SellHub.tsx";
import BrandPage from "./pages/BrandPage.tsx";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  // In-page anchors (#apply, #designers) scroll smoothly and never change the route (works with HashRouter too).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || id.startsWith("/")) return;
      const el = document.getElementById(id);
      e.preventDefault();
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
    <CartProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <InstallPrompt />
      <BrowserRouter>
        <RevealObserver />
        <ScrollToTop />
        <MobileBottomBar />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<Index />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/brand/:slug" element={<BrandPage />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sell" element={<SellHub />} />
          <Route path="/sell/new" element={<SellNew />} />
          <Route path="/sell/:id/edit" element={<SellNew />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/listings" element={<MyListings />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/confirmed" element={<OrderConfirmed />} />
          <Route path="/u/:username" element={<SellerProfile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </CartProvider>
  </AuthProvider>
  </QueryClientProvider>
);

export default App;
