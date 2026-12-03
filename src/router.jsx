import { createBrowserRouter } from 'react-router'
import MainLayout from './layouts/MainLayout/MainLayout.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'
import FilmPage from './pages/FilmPage/FilmPage.jsx'
import WatchlistPage from './pages/WatchlistPage/WatchlistPage.jsx'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'film/:id', element: <FilmPage /> },
      { path: 'watchlist', element: <WatchlistPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
])