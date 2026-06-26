from marshmallow import fields
from app.extensions import ma

class AllInstitutionsSchema(ma.Schema):
    id = fields.Int(required=True)
    name = fields.Str(required=True)
    country = fields.Str(required=True)
    continent = fields.Str(required=True)
    founded = fields.Str(required=False)
    enrollment = fields.Int(required=False)
    studytypes = fields.List(fields.Str(), required=False)

all_institutions_schema = AllInstitutionsSchema(many=True)

class StatSchema(ma.Schema):
    id = fields.Int(required=True)
    name = fields.Str(required=True)
    avg_enrollment = fields.Int(required=True)
    max_enrollment = fields.Int(required=True)
    min_enrollment = fields.Int(required=True)

stat_schema = StatSchema(many=True)