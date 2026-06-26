# -*- coding: utf-8 -*-
"""
Заполнение таблиц теста (question, question_option) демонстрационными
данными. Данные перенесены из исходного фронтенд-файла quizData.tsx
третьей практической работы.

Запуск:
    flask seed-quiz
"""
from app.extensions import db
from app.models.question import Question, QuestionOption


QUIZ_DATA = [
    {
        "type": "match",
        "title": "Сопоставьте университет и страну",
        "pairs": [
            ("Indira Gandhi National Open University", "India"),
            ("University of South Africa", "South Africa"),
            ("University of California system", "United States"),
        ],
    },
    {
        "type": "match",
        "title": "Сопоставьте университет и число студентов (приблизительно)",
        "pairs": [
            ("Indira Gandhi National Open University", "7 140 000"),
            ("California Community Colleges System", "2 133 846"),
            ("Islamic Azad University", "1 000 000"),
        ],
    },
    {
        "type": "sort",
        "title": "Расставьте университеты по году основания (от самого старого к новому)",
        "items": [
            "University of Mumbai",
            "University of California system",
            "California State University system",
            "Anadolu University",
        ],
    },
    {
        "type": "single",
        "title": "На каком континенте находится больше всего университетов с дистанционным обучением?",
        "options": [
            ("Asia", True),
            ("North America", False),
            ("Europe", False),
            ("Africa", False),
        ],
    },
    {
        "type": "multiple",
        "title": "Выберите все университеты, основанные до 1950 года",
        "options": [
            ("University of Mumbai", True),
            ("California State University system", True),
            ("Anadolu University", True),
            ("Indira Gandhi National Open University", False),
        ],
    },
    {
        "type": "multiple",
        "title": "Какие из перечисленных университетов имеют тип обучения \"distance\"?",
        "options": [
            ("Indira Gandhi National Open University", True),
            ("University of South Africa", True),
            ("California Community Colleges System", False),
            ("National Open University of Nigeria", True),
        ],
    },
]


def seed_quiz():
    """Очищает и заново заполняет таблицы question/question_option."""
    QuestionOption.query.delete()
    Question.query.delete()
    db.session.commit()

    for position, q in enumerate(QUIZ_DATA, start=1):
        question = Question(type=q["type"], title=q["title"], position=position)
        db.session.add(question)
        db.session.flush()  # чтобы получить question.id

        if q["type"] == "match":
            for order, (left, right) in enumerate(q["pairs"]):
                db.session.add(QuestionOption(
                    question_id=question.id,
                    left_text=left,
                    right_text=right,
                    sort_order=order,
                ))
        elif q["type"] == "sort":
            for order, item_text in enumerate(q["items"]):
                db.session.add(QuestionOption(
                    question_id=question.id,
                    text=item_text,
                    sort_order=order,
                ))
        elif q["type"] in ("single", "multiple"):
            for order, (text, is_correct) in enumerate(q["options"]):
                db.session.add(QuestionOption(
                    question_id=question.id,
                    text=text,
                    is_correct=is_correct,
                    sort_order=order,
                ))

    db.session.commit()
    print(f"Загружено вопросов: {len(QUIZ_DATA)}")


def register_seed_command(app):
    @app.cli.command("seed-quiz")
    def seed_quiz_command():
        """Заполняет таблицы теста демонстрационными вопросами."""
        seed_quiz()
