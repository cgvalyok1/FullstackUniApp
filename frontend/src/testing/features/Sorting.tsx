import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import List from '@mui/material/List';
import SortableItem from '../components/SortableItem';
import { RootState } from '../../store';
import { setAnswer } from './quizSlice';
import { Question } from '../../api/types';

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

interface Props {
  question: Question;
}

function Sorting({ question }: Props) {
  const dispatch = useDispatch();
  const itemTexts = question.options.map(o => o.text || '');
  const saved = useSelector((state: RootState) => state.quiz.answers[question.id]);
  const initial = saved && saved.length ? saved : shuffle(itemTexts);
  const [items, setItems] = useState<string[]>(initial);

  useEffect(() => {
    dispatch(setAnswer({ id: question.id, value: items }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = items.indexOf(active.id);
      const newIdx = items.indexOf(over.id);
      setItems(arrayMove(items, oldIdx, newIdx));
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <List>
          {items.map(item => <SortableItem key={item} item={item} />)}
        </List>
      </SortableContext>
    </DndContext>
  );
}

export default Sorting;
