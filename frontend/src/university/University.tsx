import React, { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import CircularProgress from '@mui/material/CircularProgress';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fetchInstitution } from '../api/institutions';
import { Institution } from '../api/types';

function University() {
  const { id } = useParams<{ id: string }>();
  const [uni, setUni] = useState<Institution | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setNotFound(false);
    fetchInstitution(Number(id))
      .then(setUni)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (notFound) return <Navigate to="/" />;

  if (loading || !uni) {
    return (
      <>
        <Navbar active="1" />
        <Container sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
          <CircularProgress />
        </Container>
        <Footer />
      </>
    );
  }

  const studyTypeNames = (uni.studytypes || []).map(st => st.name).join(', ') || '—';
  const countryName = uni.country?.name || '—';
  const continentName = uni.country?.continent?.name || '—';

  return (
    <>
      <Navbar active="1"/>
      <Container maxWidth="xl" sx={{ my: 4 }}>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#0eb711' }}>Главная</Link>
          <Typography>/</Typography>
          <Typography>{uni.name}</Typography>
        </Box>
        <Typography variant="h4" align="center" gutterBottom>{uni.name}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
          <img
            src={`/images/${uni.id}.jpg`}
            alt={uni.name}
            style={{ maxWidth: '40%', height: 'auto', borderRadius: 2 }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        </Box>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="subtitle1"><strong>Страна:</strong> {countryName}</Typography>
              <Typography variant="subtitle1"><strong>Континент:</strong> {continentName}</Typography>
              <Typography variant="subtitle1"><strong>Год основания:</strong> {uni.founded || '—'}</Typography>
              <Typography variant="subtitle1">
                <strong>Число студентов:</strong> {uni.enrollment != null ? uni.enrollment.toLocaleString() : '—'}
              </Typography>
              <Typography variant="subtitle1"><strong>Тип обучения:</strong> {studyTypeNames}</Typography>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="body1">
                {uni.name} — один из крупнейших университетов мира. Расположен в {countryName}, на континенте {continentName}.
                Основан в {uni.founded || 'неизвестном году'}. Предлагает обучение по формам: {studyTypeNames}.
                {uni.enrollment != null && ` Общее число студентов превышает ${uni.enrollment.toLocaleString()} человек.`}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </>
  );
}

export default University;
