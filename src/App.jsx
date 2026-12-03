import { RouterProvider } from 'react-router'
import AuthProvider from './context/AuthProvider.jsx'
import WatchlistProvider from './context/WatchlistProvider.jsx'
import { router } from './router.jsx'

export default function App() {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <RouterProvider router={router} />
      </WatchlistProvider>
    </AuthProvider>
  )
}