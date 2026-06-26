from flask import Blueprint, jsonify, request
from app.models.country import Country
from app.models.continent import Continent
from app.schemas.country import country_schema, countries_schema
from app.extensions import db, auth

country_bp = Blueprint('country', __name__)


@country_bp.route('/', methods=['GET'])
def get_countries():
    countries = Country.query.order_by(Country.name).all()
    return jsonify({
        "success": True,
        "countries": countries_schema.dump(countries)
    }), 200


@country_bp.route('/', methods=['POST'])
@auth.login_required
def create_country():
    data = request.get_json() or {}
    name = (data.get('name') or '').strip()
    continent_id = data.get('continent_id')

    if not name:
        return jsonify({"success": False, "error": "Укажите название страны"}), 400
    if not continent_id:
        return jsonify({"success": False, "error": "Укажите континент"}), 400

    continent = Continent.query.get(continent_id)
    if not continent:
        return jsonify({"success": False, "error": "Континент не найден"}), 404

    existing = Country.query.filter(db.func.lower(Country.name) == name.lower()).first()
    if existing:
        return jsonify({"success": False, "error": "Такая страна уже существует"}), 409

    try:
        country = Country(name=name, continent_id=continent_id)
        db.session.add(country)
        db.session.commit()
        return jsonify({
            "success": True,
            "country": country_schema.dump(country)
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500