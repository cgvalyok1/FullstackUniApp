from app.models.continent import Continent
from app.extensions import ma, db

class ContinentSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Continent

continent_schema = ContinentSchema()
continents_schema = ContinentSchema(many=True)