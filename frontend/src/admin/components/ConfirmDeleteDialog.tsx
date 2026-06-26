import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

interface Props {
  open: boolean;
  institutionName: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

function ConfirmDeleteDialog({ open, institutionName, onClose, onConfirm }: Props) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Удалить университет?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Вы уверены, что хотите удалить «{institutionName}»? Это действие необратимо.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button onClick={onConfirm} color="error" variant="contained">Удалить</Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDeleteDialog;
