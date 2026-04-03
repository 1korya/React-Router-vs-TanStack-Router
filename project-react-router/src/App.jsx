import { Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Box, Container
} from '@mui/material';

import Home     from './pages/Home';
import About    from './pages/About';
import Products from './pages/Products';
import Contacts from './pages/Contacts';
import Profile  from './pages/Profile';

const navLinks = [
  { label: 'Главная',  path: '/' },
  { label: 'О компании', path: '/about' },
  { label: 'Товары',   path: '/products' },
  { label: 'Контакты', path: '/contacts' },
  { label: 'Кабинет',  path: '/profile' },
];

export default function App() {
  const location = useLocation();

  return (
    <>
      {/* Навигационная панель */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ mr: 3, fontWeight: 'bold' }}>
            МойМагазин
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {navLinks.map(({ label, path }) => (
              <Button
                key={path}
                component={Link}
                to={path}
                color="inherit"
                variant={location.pathname === path ? 'outlined' : 'text'}
                sx={{ borderColor: 'rgba(255,255,255,0.7)' }}
              >
                {label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Страницы */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/profile"  element={<Profile />} />
        </Routes>
      </Container>
    </>
  );
}