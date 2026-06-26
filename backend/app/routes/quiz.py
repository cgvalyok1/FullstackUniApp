from flask import Blueprint, jsonify
from app.models.question import Question
from app.schemas.question import questions_schema

quiz_bp = Blueprint('quiz', __name__)


@quiz_bp.route('/', methods=['GET'])
def get_questions():
    questions = Question.query.order_by(Question.position).all()
    return jsonify({
        "success": True,
        "questions": questions_schema.dump(questions)
    }), 200
