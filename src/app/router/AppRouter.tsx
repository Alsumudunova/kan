import { Routes, Route } from 'react-router-dom';

import HomePage from '../../pages/HomePage/HomePage';
import ListingDetailsPage from '../../pages/ListingDetailsPage/ListingDetailsPage';
import AddListingPage from '../../pages/AddListingPage/AddListingPage';
import ProfilePage from '../../pages/ProfilePage/ProfilePage';
import AdminPage from '../../pages/AdminPage/AdminPage';

import LoginPage from '../../pages/LoginPage/LoginPage';
import RegisterPage from '../../pages/RegisterPage/RegisterPage';
import FavoritesPage from '../../pages/FavoritesPage/FavoritesPage';
import ListingsPage from '../../pages/ListingsPage/ListingsPage';

const AppRouter = () => {
  return (
    <Routes>
      {/* Башкы бет */}
      <Route
        path="/"
        element={<HomePage />}
      />

      {/* Жарыянын деталдуу бети */}
      <Route
        path="/listing/:id"
        element={<ListingDetailsPage />}
      />

      {/* Жарыя кошуу */}
      <Route
        path="/add-listing"
        element={<AddListingPage />}
      />

      {/* Профиль */}
      <Route
        path="/profile"
        element={<ProfilePage />}
      />

      {/* Тандалгандар */}
      <Route
        path="/favorites"
        element={<FavoritesPage />}
      />

      {/* Админ панель */}
      <Route
        path="/admin"
        element={<AdminPage />}
      />

      {/* Кирүү */}
      <Route
        path="/login"
        element={<LoginPage />}
      />

      {/* Катталуу */}
      <Route
        path="/register"
        element={<RegisterPage />}
      />

      <Route
        path="/listings"
        element={<ListingsPage />}
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <div
            style={{
              padding: '100px',
              textAlign: 'center',
            }}
          >
            <h1>404</h1>
            <p>Баракча табылган жок</p>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRouter;