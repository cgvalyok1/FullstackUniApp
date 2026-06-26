from app.extensions import db

class Country(db.Model):
    __tablename__ = 'country'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column('Страна', db.String(100), nullable=False)
    continent_id = db.Column(db.Integer, db.ForeignKey('continent.id'), nullable=False)

    continent = db.relationship('Continent', back_populates='countries')
    institutions = db.relationship("Institution", cascade='all, delete')

    def __init__(self, name, continent_id):
        self.name = name
        self.continent_id = continent_id

    def __repr__(self):
        return f'\nid: {self.id}, Страна: {self.name}, continent_id: {self.continent_id}'
