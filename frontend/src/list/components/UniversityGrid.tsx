import React, { useEffect, useState } from 'react';
import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { fetchAllInstitutionsFlat } from '../../api/aggregate';
import { FlatInstitution } from '../../api/types';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'name', headerName: 'Название', flex: 1.5 },
  { field: 'country', headerName: 'Страна', flex: 0.8 },
  { field: 'continent', headerName: 'Континент', flex: 0.8 },
  { field: 'founded', headerName: 'Год основания', width: 120 },
  { field: 'enrollment', headerName: 'Число студентов', type: 'number', width: 130 },
  {
    field: 'studytypes',
    headerName: 'Тип обучения',
    flex: 0.8,
    sortable: false,
    valueGetter: (params: any) => {
      const value = params?.value ?? params;
      return Array.isArray(value) ? value.join(', ') : '';
    },
  },
];

function UniversityGrid() {
  const [rows, setRows] = useState<FlatInstitution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAllInstitutionsFlat()
      .then(setRows)
      .catch(() => setError('Не удалось загрузить данные с сервера. Проверьте, что backend запущен.'))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <div style={{ height: 600, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        showToolbar={true}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[10, 25, 50]}
        disableRowSelectionOnClick
      />
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <CircularProgress size={24} />
        </Box>
      )}
    </div>
  );
}

export default UniversityGrid;
