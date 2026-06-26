from app.models.study_type import StudyType
from app.extensions import ma

class StudyTypeSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = StudyType

study_type_schema = StudyTypeSchema()
study_types_schema = StudyTypeSchema(many=True)