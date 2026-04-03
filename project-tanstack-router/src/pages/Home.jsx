import {
  Typography, Box, Button, Grid, Card,
  CardContent, CardActions, Chip, Stack
} from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import StarIcon from '@mui/icons-material/Star';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const features = [
  { icon: <RocketLaunchIcon color="primary" />, title: 'Быстрая доставка',   text: 'Доставляем за 1–2 дня по всей стране' },
  { icon: <StarIcon color="warning" />,         title: 'Высокое качество',   text: 'Все товары проходят строгий контроль' },
  { icon: <LocalShippingIcon color="success" />, title: 'Бесплатный возврат', text: '30 дней на возврат без вопросов' },
];

export default function Home() {
  return (
    <Box>
      {/* Hero-секция */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          borderRadius: 3,
          color: 'white',
          p: { xs: 4, md: 8 },
          textAlign: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Добро пожаловать в МойМагазин 🎉
        </Typography>
        <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
          Лучшие товары по лучшим ценам — всё в одном месте
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap">
          <Button variant="contained" color="secondary" size="large" href="/products">
            Смотреть товары
          </Button>
          <Button variant="outlined" color="inherit" size="large" href="/about">
            О нас
          </Button>
        </Stack>
      </Box>

      {/* Теги-преимущества */}
      <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 4 }}>
        {['Скидки до 50%', 'Более 1000 товаров', 'Гарантия качества', 'Служба поддержки 24/7'].map(tag => (
          <Chip key={tag} label={tag} color="primary" variant="outlined" />
        ))}
      </Stack>

      {/* Карточки преимуществ */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Почему выбирают нас?
      </Typography>
      <Grid container spacing={3}>
        {features.map(({ icon, title, text }) => (
          <Grid item xs={12} md={4} key={title}>
            <Card elevation={2} sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ mb: 1 }}>{icon}</Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {title}
                </Typography>
                <Typography color="text.secondary">{text}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}