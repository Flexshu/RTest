import { RouterProvider } from 'react-router'
import WatchlistProvider from './context/WatchlistProvider.jsx'
import { router } from './router.jsx'

export default function App() {
  return (
    <WatchlistProvider>
      <RouterProvider router={router} />
    </WatchlistProvider>
  )
}