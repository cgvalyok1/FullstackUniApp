import React, { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InstitutionFormDialog from './components/InstitutionFormDialog';
import ConfirmDeleteDialog from './components/ConfirmDeleteDialog';
import {
  fetchInstitutions,
  createInstitution,
  updateInstitution,
  deleteInstitution,
} from '../api/institutions';
import { fetchCountries, fetchContinents, fetchStudyTypes } from '../api/lookups';
import { Institution, InstitutionFormData, Country, Continent, StudyType } from '../api/types';


function Admin() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [continents, setContinents] = useState<Continent[]>([]);
  const [studyTypes, setStudyTypes] = useState<StudyType[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Institution | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Institution | null>(null);

  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const loadAll = () => {
    setLoading(true);
    setLoadError(null);
    Promise.all([fetchInstitutions(), fetchCountries(), fetchContinents(), fetchStudyTypes()])
      .then(([inst, countriesData, continentsData, studyTypesData]) => {
        setInstitutions(inst);
        setCountries(countriesData);
        setContinents(continentsData);
        setStudyTypes(studyTypesData);
      })
      .catch(() => setLoadError('Не удалось загрузить данные с сервера. Проверьте, что backend запущен.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleCountryCreated = (country: Country) => {
    setCountries(prev => [...prev, country].sort((a, b) => a.name.localeCompare(b.name)));
  };

  const handleContinentCreated = (continent: Continent) => {
    setContinents(prev => [...prev, continent].sort((a, b) => a.name.localeCompare(b.name)));
  };

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (inst: Institution) => {
    setEditing(inst);
    setFormOpen(true);
  };

  const handleFormSubmit = async (data: InstitutionFormData) => {
    if (editing) {
      const updated = await updateInstitution(editing.id, data);
      setInstitutions(prev => prev.map(i => (i.id === updated.id ? updated : i)));
      setSnackbar({ open: true, message: 'Университет обновлён', severity: 'success' });
    } else {
      const created = await createInstitution(data);
      setInstitutions(prev => [...prev, created]);
      setSnackbar({ open: true, message: 'Университет создан', severity: 'success' });
    }
    setFormOpen(false);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteInstitution(deleteTarget.id);
      setInstitutions(prev => prev.filter(i => i.id !== deleteTarget.id));
      setSnackbar({ open: true, message: 'Университет удалён', severity: 'success' });
    } catch {
      setSnackbar({ open: true, message: 'Не удалось удалить запись', severity: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 60 },
    { field: 'name', headerName: 'Название', flex: 1.5 },
    {
      field: 'country',
      headerName: 'Страна',
      flex: 0.8,
      valueGetter: (params: any) => (params?.value ?? params)?.name ?? '',
    },
    { field: 'founded', headerName: 'Год основания', width: 130 },
    { field: 'enrollment', headerName: 'Число студентов', type: 'number', width: 140 },
    {
      field: 'studytypes',
      headerName: 'Тип обучения',
      flex: 0.8,
      sortable: false,
      valueGetter: (params: any) => {
        const value = params?.value ?? params;
        return Array.isArray(value) ? value.map((st: StudyType) => st.name).join(', ') : '';
      },
    },
    {
      field: 'actions',
      headerName: 'Действия',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params: any) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" onClick={() => openEdit(params.row)} aria-label="Редактировать">
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="error" onClick={() => setDeleteTarget(params.row)} aria-label="Удалить">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <>
      <Navbar active="5" />
      <Container maxWidth="xl" sx={{ my: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4">Управление университетами</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
            Добавить университет
          </Button>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Создание, изменение и удаление записей требует авторизации (логин: student, пароль: dvfu) —
          она выполняется автоматически на стороне приложения.
        </Typography>

        {loadError && <Alert severity="error" sx={{ mb: 2 }}>{loadError}</Alert>}

        <div style={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={institutions}
            columns={columns}
            loading={loading}
            initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
          />
        </div>
      </Container>
      <Footer />

      <InstitutionFormDialog
        open={formOpen}
        institution={editing}
        countries={countries}
        continents={continents}
        studyTypes={studyTypes}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        onCountryCreated={handleCountryCreated}
        onContinentCreated={handleContinentCreated}
      />

      <ConfirmDeleteDialog
        open={!!deleteTarget}
        institutionName={deleteTarget?.name || null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default Admin;
