from flask import Blueprint, jsonify
from app.models.study_type import StudyType
from app.schemas.study_type import study_types_schema

study_type_bp = Blueprint('study_type', __name__)


@study_type_bp.route('/', methods=['GET'])
def get_study_types():
    study_types = StudyType.query.order_by(StudyType.name).all()
    return jsonify({
        "success": True,
        "study_types": study_types_schema.dump(study_types)
    }), 200
