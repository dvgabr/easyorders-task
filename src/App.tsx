import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProductRepositoryProvider } from './app/ProductRepositoryProvider';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { CompareDrawer } from './components/product/CompareDrawer';
import { ProductPage } from './pages/ProductPage';
import { createProductRepository } from './lib/api/createProductRepository';

const queryClient = new QueryClient();
const productRepository = createProductRepository();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductRepositoryProvider repository={productRepository}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <ProductPage />
          </main>
          <Footer />
          <CartDrawer />
          <CompareDrawer />
        </div>
      </ProductRepositoryProvider>
    </QueryClientProvider>
  );
}
