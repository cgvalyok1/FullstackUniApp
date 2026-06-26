from app.models.country import Country
from app.extensions import ma, db
from app.schemas.continent import ContinentSchema

class CountrySchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Country

    continent_id = ma.auto_field()
    continent = ma.Nested(ContinentSchema())

country_schema = CountrySchema()
countries_schema = CountrySchema(many=True)