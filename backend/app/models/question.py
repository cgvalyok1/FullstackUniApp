from app.extensions import db


class Question(db.Model):
    """
    Вопрос теста. Тип вопроса определяет, какие связанные записи
    (QuestionOption) у него есть и как они интерпретируются:

      - 'single'   — один правильный вариант из options (is_correct=True у одного)
      - 'multiple' — несколько правильных вариантов из options (is_correct=True у нескольких)
      - 'sort'     — варианты надо расставить в правильном порядке;
                     правильный порядок = sort_order вариантов (по возрастанию)
      - 'match'    — варианты надо сопоставить парами;
                     left_text/right_text у каждого option образуют верную пару
    """
    __tablename__ = 'question'

    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(20), nullable=False)   # single | multiple | sort | match
    title = db.Column(db.String(500), nullable=False)
    position = db.Column(db.Integer, nullable=False, default=0)  # порядок вопроса в тесте

    options = db.relationship(
        'QuestionOption',
        backref='question',
        cascade='all, delete-orphan',
        order_by='QuestionOption.sort_order'
    )

    def __init__(self, type, title, position=0):
        self.type = type
        self.title = title
        self.position = position

    def __repr__(self):
        return f'\nid: {self.id}, type: {self.type}, title: {self.title}'


class QuestionOption(db.Model):
    """
    Вариант ответа / элемент вопроса.

    Использование полей по типам вопроса:
      single / multiple : text, is_correct
      sort              : text  (sort_order — правильная позиция элемента, начиная с 0)
      match             : left_text, right_text (правильная пара)
    """
    __tablename__ = 'question_option'

    id = db.Column(db.Integer, primary_key=True)
    question_id = db.Column(db.Integer, db.ForeignKey('question.id'), nullable=False)

    text = db.Column(db.String(500))            # для single/multiple/sort
    is_correct = db.Column(db.Boolean, default=False)  # для single/multiple

    left_text = db.Column(db.String(500))        # для match
    right_text = db.Column(db.String(500))        # для match

    sort_order = db.Column(db.Integer, nullable=False, default=0)

    def __init__(self, question_id, text=None, is_correct=False,
                 left_text=None, right_text=None, sort_order=0):
        self.question_id = question_id
        self.text = text
        self.is_correct = is_correct
        self.left_text = left_text
        self.right_text = right_text
        self.sort_order = sort_order

    def __repr__(self):
        return f'\nid: {self.id}, question_id: {self.question_id}, text: {self.text}'
