import { lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProductPage } from './pages/ProductPage';
import { Header } from './components/layout/header';

const Footer = lazy(() =>
  import('./components/layout/footer').then((module) => ({ default: module.Footer }))
);
const CartDrawer = lazy(() =>
  import('./components/cart/CartDrawer').then((module) => ({ default: module.CartDrawer }))
);
const CompareDrawer = lazy(() =>
  import('./components/product/CompareDrawer').then((module) => ({
    default: module.CompareDrawer,
  }))
);

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        <Suspense fallback={<div className="h-16" aria-hidden />}>
          <Header />
        </Suspense>
        <main className="flex-1">
          <ProductPage />
        </main>
        <Suspense fallback={<div className="h-64" aria-hidden />}>
          <Footer />
        </Suspense>
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
        <Suspense fallback={null}>
          <CompareDrawer />
        </Suspense>
      </div>
    </QueryClientProvider>
  );
}
