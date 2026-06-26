from app.extensions import db
from app.models.inst_study_type import InstStudyType

class Institution(db.Model):
    __tablename__ = 'institution'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column('Название', db.String(200), nullable=False)
    founded = db.Column('Год основания', db.String(50))
    enrollment = db.Column('Число студентов', db.Integer)
    country_id = db.Column(db.Integer, db.ForeignKey('country.id'), nullable=False)

    country = db.relationship('Country', back_populates='institutions')
    #inststudytypes = db.relationship(InstStudyType, cascade='all, delete')

    studytypes = db.relationship(
        'StudyType',
        secondary='inststudytype',
        viewonly=False,
        backref='institutions'
    )

    def __init__(self, name, founded, enrollment, country_id):
        self.name = name
        self.founded = founded
        self.enrollment = enrollment
        self.country_id = country_id

    def __repr__(self):
        return f'\nid: {self.id}, Институт: {self.name}, год: {self.founded}, студентов: {self.enrollment}'
