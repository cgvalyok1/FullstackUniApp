from app.extensions import db

class Continent(db.Model):
    __tablename__ = 'continent'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column('Континент', db.String(100), nullable=False)
    
    countries = db.relationship("Country", cascade='all, delete')

    def __init__(self,name):
        self.name = name

    def __repr__(self):
        return f'\nid: {self.id}, Континент: {self.name}'
