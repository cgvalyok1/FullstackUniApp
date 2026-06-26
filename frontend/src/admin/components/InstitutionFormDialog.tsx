import React, { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import { Institution, InstitutionFormData, Country, Continent, StudyType } from '../../api/types';
import { createCountry, createContinent } from '../../api/lookups';


const NEW_COUNTRY_VALUE = '__new_country__';
const NEW_CONTINENT_VALUE = '__new_continent__';

interface Props {
  open: boolean;
  institution: Institution | null;
  countries: Country[];
  continents: Continent[];
  studyTypes: StudyType[];
  onClose: () => void;
  onSubmit: (data: InstitutionFormData) => Promise<void>;
  onCountryCreated: (country: Country) => void;
  onContinentCreated: (continent: Continent) => void;
}

const emptyForm: InstitutionFormData = {
  name: '',
  founded: '',
  enrollment: '',
  country_id: '',
  studytype_ids: [],
};

function InstitutionFormDialog({
  open,
  institution,
  countries,
  continents,
  studyTypes,
  onClose,
  onSubmit,
  onCountryCreated,
  onContinentCreated,
}: Props) {
  const [form, setForm] = useState<InstitutionFormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [newCountryName, setNewCountryName] = useState('');
  const [newCountryContinentId, setNewCountryContinentId] = useState<number | ''>('');
  const [addingNewContinent, setAddingNewContinent] = useState(false);
  const [newContinentName, setNewContinentName] = useState('');
  const [quickAddSaving, setQuickAddSaving] = useState(false);
  const [quickAddError, setQuickAddError] = useState<string | null>(null);

  const resetQuickAdd = () => {
    setQuickAddOpen(false);
    setNewCountryName('');
    setNewCountryContinentId('');
    setAddingNewContinent(false);
    setNewContinentName('');
    setQuickAddError(null);
    setQuickAddSaving(false);
  };

  useEffect(() => {
    if (institution) {
      setForm({
        name: institution.name,
        founded: institution.founded || '',
        enrollment: institution.enrollment ?? '',
        country_id: institution.country_id,
        studytype_ids: (institution.studytypes || []).map(st => st.id),
      });
    } else {
      setForm(emptyForm);
    }
    setError(null);
    resetQuickAdd();
  }, [institution, open]);

  const handleCountrySelectChange = (value: string) => {
    if (value === NEW_COUNTRY_VALUE) {
      setQuickAddOpen(true);
      setQuickAddError(null);
      return;
    }
    setForm({ ...form, country_id: Number(value) });
  };

  const handleQuickAddSave = async () => {
    const name = newCountryName.trim();
    if (!name) {
      setQuickAddError('Укажите название страны');
      return;
    }
    if (!addingNewContinent && newCountryContinentId === '') {
      setQuickAddError('Выберите континент');
      return;
    }
    if (addingNewContinent && !newContinentName.trim()) {
      setQuickAddError('Укажите название континента');
      return;
    }

    setQuickAddSaving(true);
    setQuickAddError(null);
    try {
      let continentId = newCountryContinentId as number;

      if (addingNewContinent) {
        const continent = await createContinent(newContinentName.trim());
        onContinentCreated(continent);
        continentId = continent.id;
      }

      const country = await createCountry(name, continentId);
      onCountryCreated(country);

      
      setForm(prev => ({ ...prev, country_id: country.id }));
      resetQuickAdd();
    } catch (e: any) {
      setQuickAddError(e?.response?.data?.error || 'Не удалось создать страну');
    } finally {
      setQuickAddSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      setError('Укажите название университета');
      return;
    }
    if (form.country_id === '') {
      setError('Выберите страну');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSubmit(form);
    } catch (e: any) {
      setError(e?.response?.data?.error || e?.response?.data?.errors
        ? JSON.stringify(e.response.data.errors || e.response.data.error)
        : 'Не удалось сохранить запись');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{institution ? 'Редактировать университет' : 'Новый университет'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Название"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            fullWidth
            required
          />

          <TextField
            label="Год основания"
            value={form.founded}
            onChange={(e) => setForm({ ...form, founded: e.target.value })}
            fullWidth
            helperText="Например: 1985 или 1948 and 2014"
          />

          <TextField
            label="Число студентов"
            type="number"
            value={form.enrollment}
            onChange={(e) => setForm({
              ...form,
              enrollment: e.target.value === '' ? '' : Number(e.target.value),
            })}
            fullWidth
          />

          <FormControl fullWidth required>
            <InputLabel>Страна</InputLabel>
            <Select
              value={quickAddOpen ? NEW_COUNTRY_VALUE : form.country_id}
              label="Страна"
              onChange={(e) => handleCountrySelectChange(String(e.target.value))}
            >
              {countries.map(c => (
                <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
              ))}
              <Divider />
              <MenuItem value={NEW_COUNTRY_VALUE} sx={{ color: 'primary.main' }}>
                <AddCircleOutlineIcon fontSize="small" sx={{ mr: 1 }} />
                Новая страна...
              </MenuItem>
            </Select>
          </FormControl>

          {quickAddOpen && (
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                Добавление новой страны
              </Typography>

              <Stack spacing={1.5}>
                {quickAddError && <Alert severity="error">{quickAddError}</Alert>}

                <TextField
                  label="Название страны"
                  value={newCountryName}
                  onChange={(e) => setNewCountryName(e.target.value)}
                  fullWidth
                  size="small"
                  autoFocus
                />

                {!addingNewContinent ? (
                  <FormControl fullWidth size="small">
                    <InputLabel>Континент</InputLabel>
                    <Select
                      value={newCountryContinentId}
                      label="Континент"
                      onChange={(e) => {
                        const value = String(e.target.value);
                        if (value === NEW_CONTINENT_VALUE) {
                          setAddingNewContinent(true);
                          setNewCountryContinentId('');
                        } else {
                          setNewCountryContinentId(Number(value));
                        }
                      }}
                    >
                      {continents.map(ct => (
                        <MenuItem key={ct.id} value={ct.id}>{ct.name}</MenuItem>
                      ))}
                      <Divider />
                      <MenuItem value={NEW_CONTINENT_VALUE} sx={{ color: 'primary.main' }}>
                        <AddCircleOutlineIcon fontSize="small" sx={{ mr: 1 }} />
                        Новый континент...
                      </MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <TextField
                    label="Название континента"
                    value={newContinentName}
                    onChange={(e) => setNewContinentName(e.target.value)}
                    fullWidth
                    size="small"
                    helperText={
                      <Button
                        size="small"
                        sx={{ p: 0, minWidth: 0, textTransform: 'none' }}
                        onClick={() => {
                          setAddingNewContinent(false);
                          setNewContinentName('');
                        }}
                      >
                        Выбрать из существующих континентов
                      </Button>
                    }
                  />
                )}

                <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                  <Button size="small" onClick={resetQuickAdd} disabled={quickAddSaving}>
                    Отмена
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={handleQuickAddSave}
                    disabled={quickAddSaving}
                  >
                    {quickAddSaving ? <CircularProgress size={16} /> : 'Создать страну'}
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          )}

          <FormControl fullWidth>
            <InputLabel>Типы обучения</InputLabel>
            <Select
              multiple
              value={form.studytype_ids}
              onChange={(e) => {
                const value = e.target.value;
                setForm({
                  ...form,
                  studytype_ids: typeof value === 'string'
                    ? value.split(',').map(Number)
                    : (value as number[]),
                });
              }}
              input={<OutlinedInput label="Типы обучения" />}
              renderValue={(selected) =>
                studyTypes
                  .filter(st => (selected as number[]).includes(st.id))
                  .map(st => st.name)
                  .join(', ')
              }
            >
              {studyTypes.map(st => (
                <MenuItem key={st.id} value={st.id}>
                  <Checkbox checked={form.studytype_ids.includes(st.id)} />
                  <ListItemText primary={st.name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Отмена</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={saving || quickAddOpen}>
          {saving ? <CircularProgress size={20} /> : 'Сохранить'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default InstitutionFormDialog;