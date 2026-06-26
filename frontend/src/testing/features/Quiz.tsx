import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { Question } from '../../api/types';
import { fetchQuizQuestions } from '../../api/quiz';
import Matching from './Matching';
import Sorting from './Sorting';
import SingleChoice from './SingleChoice';
import MultipleChoice from './MultipleChoice';
import { RootState } from '../../store';
import { resetAll } from './quizSlice';

function Quiz() {
  const dispatch = useDispatch();
  const answers = useSelector((state: RootState) => state.quiz.answers);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<number[]>([]);

  useEffect(() => {
    fetchQuizQuestions()
      .then(setQuestions)
      .catch(() => setError('Не удалось загрузить вопросы теста с сервера. Проверьте, что backend запущен.'))
      .finally(() => setLoading(false));
  }, []);

  const countCorrect = (q: Question) => {
    if (q.type === 'match') return q.options.length;
    if (q.type === 'sort') return q.options.length;
    return q.options.filter(o => o.is_correct).length;
  };

  const handleCheck = () => {
    const newResults = questions.map((q) => {
      const user: any[] = answers[q.id] || [];
      let correctCount = 0;

      if (q.type === 'match') {
        const correctArr = q.options.map(o => o.right_text);
        for (let i = 0; i < correctArr.length; i++) {
          if (user[i] === correctArr[i]) correctCount++;
        }
        return correctCount;
      }

      if (q.type === 'sort') {
        const correctArr = q.options
          .slice()
          .sort((a, b) => a.sort_order - b.sort_order)
          .map(o => o.text);
        for (let i = 0; i < correctArr.length; i++) {
          if (user[i] === correctArr[i]) correctCount++;
        }
        return correctCount;
      }

      // single / multiple
      const correctAnswers = q.options.map(o => o.is_correct);
      const fullUser = correctAnswers.map((_, i) => user[i] || false);
      for (let i = 0; i < correctAnswers.length; i++) {
        if (fullUser[i] === true && correctAnswers[i] === true) {
          correctCount++;
        }
      }
      return correctCount;
    });

    // Результаты теста выводятся только на экран и НЕ сохраняются в БД.
    setResults(newResults);
    setShowResults(true);
  };

  const handleReset = () => {
    dispatch(resetAll());
    setShowResults(false);
    setResults([]);
  };

  const renderQuestion = (q: Question) => {
    switch (q.type) {
      case 'match': return <Matching question={q} />;
      case 'sort': return <Sorting question={q} />;
      case 'single': return <SingleChoice question={q} />;
      case 'multiple': return <MultipleChoice question={q} />;
      default: return null;
    }
  };

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ my: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ my: 4 }}>
      {questions.map((q, idx) => (
        <Box key={q.id} sx={{ mb: 4, p: 2, border: '1px solid #ddd', borderRadius: 2 }}>
          <Typography variant="h6">{idx + 1}. {q.title}</Typography>
          {renderQuestion(q)}
        </Box>
      ))}
      <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 3 }}>
        <Button variant="contained" onClick={handleCheck}>Проверить</Button>
        <Button variant="outlined" onClick={handleReset}>Начать снова</Button>
      </Box>
      {showResults && (
        <Box sx={{ mt: 4, p: 2, bgcolor: '#e3f2fd', borderRadius: 2 }}>
          <Typography variant="h6">Результаты</Typography>
          {questions.map((q, idx) => (
            <Typography key={q.id}>
              Задание {idx + 1}: верных {results[idx] ?? 0} из {countCorrect(q)}
            </Typography>
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Quiz;
