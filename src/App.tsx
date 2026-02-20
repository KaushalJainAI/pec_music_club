import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Pages (Placeholder)
const Home = () => (
  <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh]">
    <h1 className="text-5xl font-extrabold text-primary mb-4 animate-page-enter">Welcome to Music Club</h1>
    <p className="text-lg text-muted-foreground max-w-2xl text-center animate-fade-in-up">
      The most premium community for music enthusiasts. Replicating the NGU frontend structure for ultimate scalability and visual excellence.
    </p>
  </div>
);

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Add more routes here */}
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster />
      </Router>
    </QueryClientProvider>
  )
}

export default App
