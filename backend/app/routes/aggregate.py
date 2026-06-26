from flask import Blueprint, jsonify
from app.models.aggregate import *
from app.schemas.aggregate import *

aggregate_bp = Blueprint('aggregate', __name__)

@aggregate_bp.route('/all/', methods=['GET'])
def all_institutions():
    results = get_all_institutions()
    return jsonify({"success": True, "all_institutions": all_institutions_schema.dump(results)}), 200

@aggregate_bp.route('/continent/', methods=['GET'])
def continent_stat():
    results = get_continent_stat()
    return jsonify({"success": True, "stat": stat_schema.dump(results)}), 200

@aggregate_bp.route('/country/', methods=['GET'])
def country_stat():
    results = get_country_stat()
    return jsonify({"success": True, "stat": stat_schema.dump(results)}), 200

@aggregate_bp.route('/study-type/', methods=['GET'])
def study_type_stat():
    results = get_study_type_stat()
    return jsonify({"success": True, "stat": stat_schema.dump(results)}), 200

