import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import { Question } from '../../api/types';
import { RootState } from '../../store';
import { setAnswer } from './quizSlice';

interface Props {
  question: Question;
}

function SingleChoice({ question }: Props) {
  const dispatch = useDispatch();
  const options = question.options;
  const saved: boolean[] = useSelector((state: RootState) => state.quiz.answers[question.id]) ||
    options.map(() => false);
  const selectedIndex = saved.findIndex(v => v === true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = Number(e.target.value);
    const newVal = options.map((_, i) => i === idx);
    dispatch(setAnswer({ id: question.id, value: newVal }));
  };

  return (
    <RadioGroup value={selectedIndex >= 0 ? String(selectedIndex) : ''} onChange={handleChange}>
      {options.map((opt, idx) => (
        <FormControlLabel key={opt.id} value={String(idx)} control={<Radio />} label={opt.text} />
      ))}
    </RadioGroup>
  );
}

export default SingleChoice;
