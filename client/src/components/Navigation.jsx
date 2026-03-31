import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSignOutAlt, FaUserShield } from 'react-icons/fa';
import { logout } from '../store/authSlice';
import toast from 'react-hot-toast';

export const Navigation = () => {
  const { user, token } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-2xl font-bold text-primary">
          DressHub
        </Link>

        <div className="flex gap-8 items-center">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <Link to="/shop" className="hover:text-primary transition">
            Shop
          </Link>

          {token ? (
            <>
              <Link to="/orders" className="hover:text-primary transition">
                Orders
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="hover:text-primary transition flex items-center gap-1">
                  <FaUserShield /> Admin
                </Link>
              )}
            </>
          ) : null}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative">
            <FaShoppingCart size={24} className="hover:text-primary transition" />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {items.length}
              </span>
            )}
          </Link>

          {token && user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <FaUser size={20} className="text-primary" />
                <span className="text-sm">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-outline flex items-center gap-2"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
