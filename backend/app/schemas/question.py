from app.extensions import ma
from app.models.question import Question, QuestionOption


class QuestionOptionSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = QuestionOption
        load_instance = True


class QuestionSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Question
        load_instance = True

    options = ma.Nested(QuestionOptionSchema, many=True, dump_only=True)


question_schema = QuestionSchema()
questions_schema = QuestionSchema(many=True)
