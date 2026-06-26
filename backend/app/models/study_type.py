from app.extensions import db
from app.models.inst_study_type import InstStudyType

class StudyType(db.Model):
    __tablename__ = 'studytype'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column('Тип обучения', db.String(50), nullable=False)

    #inststudytypes = db.relationship(InstStudyType, cascade='all, delete')

    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f'\nid: {self.id}, Тип: {self.name}'