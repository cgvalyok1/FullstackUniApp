import React, { useEffect, useState } from 'react';
import { SelectChangeEvent } from '@mui/material';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GroupChart from '../chart/components/GroupChart';
import GroupGrid from '../chart/components/GroupGrid';
import { fetchContinentStats, fetchCountryStats, fetchStudyTypeStats } from '../api/aggregate';
import { GroupStat } from '../api/types';

type GroupKey = 'continent' | 'country' | 'studyType';

const fetchers: Record<GroupKey, () => Promise<GroupStat[]>> = {
  continent: fetchContinentStats,
  country: fetchCountryStats,
  studyType: fetchStudyTypeStats,
};

// Подпись для оси X — какое поле в данных хранит название группы
const groupFieldName: Record<GroupKey, string> = {
  continent: 'continent',
  country: 'country',
  studyType: 'studytype',
};

function Chart() {
  const [group, setGroup] = useState<GroupKey>('continent');
  const [groupData, setGroupData] = useState<GroupStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = (key: GroupKey) => {
    setLoading(true);
    setError(null);
    fetchers[key]()
      .then(setGroupData)
      .catch(() => setError('Не удалось загрузить данные с сервера. Проверьте, что backend запущен.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData('continent');
  }, []);

  const handleChange = (e: SelectChangeEvent) => {
    const val = e.target.value as GroupKey;
    setGroup(val);
    loadData(val);
  };

  // Данные с поименованным полем группировки для подписи оси X в графике
  const chartReadyData = groupData.map(row => ({ ...row, [groupFieldName[group]]: row.name }));

  return (
    <>
      <Navbar active="3"/>
      <Container maxWidth="xl" sx={{ my: 4 }}>
        <Box sx={{ width: { xs: '100%', sm: 300 }, mx: 'auto', mb: 4 }}>
          <FormControl fullWidth>
            <InputLabel>Группировать по</InputLabel>
            <Select value={group} label="Группировать по" onChange={handleChange}>
              <MenuItem value="continent">Континенту</MenuItem>
              <MenuItem value="country">Стране</MenuItem>
              <MenuItem value="studyType">Типу обучения</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <GroupChart data={chartReadyData} groupKey={groupFieldName[group]} />
            <GroupGrid data={groupData} />
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}

export default Chart;
