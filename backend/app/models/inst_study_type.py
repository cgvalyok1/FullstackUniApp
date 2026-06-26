from app.extensions import db

class InstStudyType(db.Model):
    __tablename__ = 'inststudytype'
    institution_id = db.Column(db.Integer, db.ForeignKey('institution.id'), primary_key=True)
    studytype_id = db.Column(db.Integer, db.ForeignKey('studytype.id'), primary_key=True)

    #studytype = db.relationship('StudyType', back_populates='inststudytypes')
    #institution = db.relationship('Institution', back_populates='inststudytypes')

    def __init__(self, institution_id, studytype_id):
        self.institution_id = institution_id
        self.studytype_id = studytype_id

    def __repr__(self):
        return f'\ninst_id: {self.institution_id}, studytype_id: {self.studytype_id}'