import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { Question } from '../../api/types';
import { RootState } from '../../store';
import { setAnswer } from './quizSlice';

interface Props {
  question: Question;
}

function MultipleChoice({ question }: Props) {
  const dispatch = useDispatch();
  const options = question.options;
  const saved: boolean[] = useSelector((state: RootState) => state.quiz.answers[question.id]) ||
    options.map(() => false);

  const handleChange = (idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = options.map((_, i) => (i === idx ? e.target.checked : saved[i] || false));
    dispatch(setAnswer({ id: question.id, value: newVal }));
  };

  return (
    <FormGroup>
      {options.map((opt, idx) => (
        <FormControlLabel
          key={opt.id}
          control={
            <Checkbox
              checked={saved[idx] || false}
              onChange={handleChange(idx)}
            />
          }
          label={opt.text}
        />
      ))}
    </FormGroup>
  );
}

export default MultipleChoice;
