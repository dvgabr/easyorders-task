import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartDrawer } from './components/cart/CartDrawer';
import { CompareDrawer } from './components/product/CompareDrawer';
import { ProductPage } from './pages/ProductPage';
import { Header } from './components/layout/header';
import { Footer } from './components/layout/footer';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <ProductPage />
          </main>
          <Footer />
          <CartDrawer />
          <CompareDrawer />
        </div>
    </QueryClientProvider>
  );
}
