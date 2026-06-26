from flask import Blueprint, jsonify, request
from app.models.continent import Continent
from app.schemas.continent import continent_schema, continents_schema
from app.extensions import db, auth

continent_bp = Blueprint('continent', __name__)


@continent_bp.route('/', methods=['GET'])
def get_continents():
    continents = Continent.query.order_by(Continent.name).all()
    return jsonify({
        "success": True,
        "continents": continents_schema.dump(continents)
    }), 200


@continent_bp.route('/', methods=['POST'])
@auth.login_required
def create_continent():
    data = request.get_json() or {}
    name = (data.get('name') or '').strip()

    if not name:
        return jsonify({"success": False, "error": "Укажите название континента"}), 400

    existing = Continent.query.filter(db.func.lower(Continent.name) == name.lower()).first()
    if existing:
        return jsonify({"success": False, "error": "Такой континент уже существует"}), 409

    try:
        continent = Continent(name=name)
        db.session.add(continent)
        db.session.commit()
        return jsonify({
            "success": True,
            "continent": continent_schema.dump(continent)
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500