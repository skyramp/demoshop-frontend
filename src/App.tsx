import { RouterProvider, Navigate, createBrowserRouter } from 'react-router-dom'
import ProductCatalog from './components/products/ProductCatalog'
import ProductDetail from './components/products/ProductDetail'
import OrderCatalog from './components/orders/OrderCatalog'
import OrderDetail from './components/orders/OrderDetail'
import { useState, useEffect } from 'react'
import { ensureSessionId } from './lib/utils'
import './App.css'

const router = createBrowserRouter([
  {
    path: '/products',
    element: <ProductCatalog />,
  },
  {
    path: '/products/:id',
    element: <ProductDetail />,
  },
  {
    path: '/orders',
    element: <OrderCatalog />,
  },
  {
    path: '/orders/:order_id',
    element: <OrderDetail />,
  },
  {
    path: '/',
    element: <Navigate to="/products" replace />,
  },
])

function App() {
  const [sessionId, setSessionId] = useState<string>('');

  useEffect(() => {
    (async () => {
      const id = await ensureSessionId();
      setSessionId(id);
    })();
  }, []);

  if (!sessionId) {
    return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Initializing session...</div>;
  }


  return <RouterProvider router={router} />
}

export default App
