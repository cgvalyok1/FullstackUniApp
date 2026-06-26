from app.models.institution import Institution
from app.extensions import ma, db
from app.schemas.country import CountrySchema
from app.schemas.study_type import StudyTypeSchema

class InstitutionSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Institution
        load_instance = True
        sqla_session = db.session
    
    country_id = ma.auto_field()
    studytype_ids = ma.List(ma.Integer, load_only=True, attribute=None)

    country = ma.Nested(CountrySchema())
    studytypes = ma.Nested(StudyTypeSchema, many=True, dump_only=True)

institution_cschema = InstitutionSchema()
institutions_cschema = InstitutionSchema(many=True)