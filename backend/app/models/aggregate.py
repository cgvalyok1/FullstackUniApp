from app.models.continent import Continent
from app.models.country import Country
from app.models.study_type import StudyType
from app.models.institution import Institution
from app.models.inst_study_type import InstStudyType
from app.extensions import db
from sqlalchemy import func, cast, Integer
from collections import defaultdict


def get_all_institutions():
    query = (
        db.session.query(
            Institution.id,
            Institution.name,
            Country.name.label('country'),
            Continent.name.label('continent'),
            Institution.founded,
            Institution.enrollment
        )
        .select_from(Institution)
        .join(Country)
        .join(Continent)
    )
    results = query.all()
    keys = ['id', 'name', 'country', 'continent', 'founded', 'enrollment']
    #return [dict(zip(keys, row)) for row in results]
    institutions = [dict(zip(keys, row)) for row in results]

    studytypes_query = (
        db.session.query(
            InstStudyType.institution_id,
            StudyType.name.label('studytype_name')
        )
        .join(StudyType, StudyType.id == InstStudyType.studytype_id)
    )
    
    studytypes_map = defaultdict(list)
    for inst_id, st_name in studytypes_query:
        studytypes_map[inst_id].append(st_name)

    
    for inst in institutions:
        inst['studytypes'] = studytypes_map.get(inst['id'], [])

    return institutions

def get_continent_stat():
    #Среднее, макс, мин числа студентов по континентам
    query = (
        db.session.query(
            Continent.id,
            Continent.name,
            func.avg(Institution.enrollment).label('avg_enrollment'),
            func.max(Institution.enrollment).label('max_enrollment'),
            func.min(Institution.enrollment).label('min_enrollment')
        )
        .select_from(Institution)
        .join(Country)
        .join(Continent)
        .group_by(Continent.id, Continent.name)
        .order_by(Continent.name)
    )
    results = query.all()
    keys = ['id', 'name', 'avg_enrollment', 'max_enrollment', 'min_enrollment']
    return [dict(zip(keys, row)) for row in results]

def get_country_stat():
    #Среднее, макс, мин числа студентов по странам
    query = (
        db.session.query(
            Country.id,
            Country.name,
            func.avg(Institution.enrollment).label('avg_enrollment'),
            func.max(Institution.enrollment).label('max_enrollment'),
            func.min(Institution.enrollment).label('min_enrollment')
        )
        .select_from(Institution)
        .join(Country)
        .group_by(Country.id, Country.name)
        .order_by(Country.name)
    )
    results = query.all()
    keys = ['id', 'name', 'avg_enrollment', 'max_enrollment', 'min_enrollment']
    return [dict(zip(keys, row)) for row in results]

def get_study_type_stat():
    #Среднее, макс, мин числа студентов по типу обучения
    query = (
        db.session.query(
            StudyType.id,
            StudyType.name,
            func.avg(Institution.enrollment).label('avg_enrollment'),
            func.max(Institution.enrollment).label('max_enrollment'),
            func.min(Institution.enrollment).label('min_enrollment')
        )
        .select_from(Institution)
        .join(InstStudyType, InstStudyType.institution_id == Institution.id)
        .join(StudyType, StudyType.id == InstStudyType.studytype_id)
        .group_by(StudyType.id, StudyType.name)
        .order_by(StudyType.name)
    )
    results = query.all()
    keys = ['id', 'name', 'avg_enrollment', 'max_enrollment', 'min_enrollment']
    return [dict(zip(keys, row)) for row in results]