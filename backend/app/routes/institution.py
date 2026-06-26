from flask import Blueprint, jsonify, request
from marshmallow import ValidationError
from app.models.institution import Institution
from app.extensions import db, auth
from app.schemas.institution import institution_cschema, institutions_cschema
from app.models.study_type import StudyType



institution_bp = Blueprint('institution', __name__)

@institution_bp.route('/', methods=['GET'])
def get_institutions():
    institutions = Institution.query.all()
    return jsonify({
        "success": True,
        "institutions": institutions_cschema.dump(institutions)
    }), 200

@institution_bp.route('/<int:id>', methods=['GET'])
def get_one_institution(id):
    institution = Institution.query.get(id)
    if not institution:
        return jsonify({
            "success": False, 
            "error": "Institution not found"
        }), 404
    return jsonify({
        "success": True,
        "institution": institution_cschema.dump(institution)
    }), 200

@institution_bp.route('/', methods=['POST'])
@auth.login_required
def create_institution():
    try:
        data = request.get_json()
        institution = institution_cschema.load(data, session=db.session)
        if 'studytype_ids' in data:
            studytypes = StudyType.query.filter(StudyType.id.in_(data['studytype_ids'])).all()
            institution.studytypes = studytypes
        db.session.add(institution)
        db.session.commit()
        return jsonify({
            "success": True,
            "institution": institution_cschema.dump(institution)
        }), 201
    except ValidationError as err:
        db.session.rollback()
        return jsonify({
            "success": False, 
            "errors": err.messages
        }), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False, 
            "error": str(e)
        }), 500

@institution_bp.route('/<int:id>', methods=['PUT'])
@auth.login_required
def update_institution(id):
    institution = Institution.query.get(id)
    if not institution:
        return jsonify({
            "success": False, 
            "error": "Institution not found"
        }), 404
    try:
        data = request.get_json()
        institution_cschema.load(data, session=db.session, instance=institution, partial=True)
        if 'studytype_ids' in data:
            studytypes = StudyType.query.filter(StudyType.id.in_(data['studytype_ids'])).all()
            institution.studytypes = studytypes
        db.session.commit()
        return jsonify({
            "success": True,
            "institution": institution_cschema.dump(institution)
        }), 200
    except ValidationError as err:
        db.session.rollback()
        return jsonify({
            "success": False, 
            "errors": err.messages
        }), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False, 
            "error": str(e)
        }), 500

@institution_bp.route('/<int:id>', methods=['DELETE'])
@auth.login_required
def delete_institution(id):
    institution = Institution.query.get(id)
    if not institution:
        return jsonify({
            "success": False, 
            "error": "Institution not found"
        }), 404
    try:
        institution_data = institution_cschema.dump(institution)
        db.session.delete(institution)
        db.session.commit()
        return jsonify({
            "success": True, 
            "institution": institution_data
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False, 
            "error": str(e)
        }), 500