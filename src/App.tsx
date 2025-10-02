import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/layout/ScrollToTop";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth pages
import CustomerLogin from "./pages/auth/CustomerLogin";
import ArtistLogin from "./pages/auth/ArtistLogin";
import CustomerSignup from "./pages/auth/CustomerSignup";
import ArtistSignup from "./pages/auth/ArtistSignup";
import ConfirmEmailPage from "./pages/auth/ConfirmEmail";

// Customer pages
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import ExploreArt from "./pages/customer/ExploreArt";
import Artists from "./pages/customer/Artists";
import ArtistDetailsPage from "./pages/customer/ArtistDetailsPage";
import Wishlist from "./pages/customer/Wishlist";
import Cart from "./pages/customer/Cart";
import CustomerProfile from "./pages/customer/CustomerProfile";

// Artist pages
import ArtistDashboard from "./pages/artist/ArtistDashboard";
import MyArts from "./pages/artist/MyArts";
import Sales from "./pages/artist/Sales";
import ArtistProfile from "./pages/artist/ArtistProfile";
import ArtworkDetails from "./pages/artist/ArtworkDetails";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Index />} />
          
          {/* Auth Routes */}
          <Route path="/login/customer" element={<CustomerLogin />} />
          <Route path="/login/artist" element={<ArtistLogin />} />
          <Route path="/signup/customer" element={<CustomerSignup />} />
          <Route path="/signup/artist" element={<ArtistSignup />} />
          <Route path="/auth/confirm-email" element={<ConfirmEmailPage />} />

          {/* Customer Routes */}
          <Route path="/customer" element={<CustomerDashboard />} />
          <Route path="/customer/explore-art" element={<ExploreArt />} />
          <Route path="/customer/artists" element={<Artists />} />
          <Route path="/customer/artist/:id" element={<ArtistDetailsPage />} />
          <Route path="/customer/wishlist" element={<Wishlist />} />
          <Route path="/customer/cart" element={<Cart />} />
          <Route path="/customer/profile" element={<CustomerProfile />} />
          
          {/* Artist Routes */}
          <Route path="/artist" element={<ArtistDashboard />} />
          <Route path="/artist/my-arts" element={<MyArts />} />
          <Route path="/artist/sales" element={<Sales />} />
          <Route path="/artist/profile" element={<ArtistProfile />} />
          <Route path="/artist/artwork/:id" element={<ArtworkDetails />} />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
