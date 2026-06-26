from flask import Flask
from flask_cors import CORS
from .config import DevelopmentConfig
from .extensions import db

# Импортируем маршруты
from .routes import title, institution, aggregate, quiz, country, continent, study_type


def create_app():
    app = Flask(__name__)
    app.config.from_object(DevelopmentConfig)
    app.json.ensure_ascii = False

    # Разрешаем запросы с фронтенда (React, localhost:3000)
    CORS(app)

    # Инициализация расширений
    db.init_app(app)

    app.app_context().push()

    # Создаёт только отсутствующие таблицы (например, question/question_option),
    # уже существующие таблицы (institution, country, ...) не затрагиваются.
    db.create_all()

    # Регистрация Blueprint-ов
    app.register_blueprint(title.bp_title, url_prefix="/api/v1/title")
    app.register_blueprint(institution.institution_bp, url_prefix="/api/v1/institutions")
    app.register_blueprint(aggregate.aggregate_bp, url_prefix="/api/v1/aggregate")
    app.register_blueprint(quiz.quiz_bp, url_prefix="/api/v1/quiz")
    app.register_blueprint(country.country_bp, url_prefix="/api/v1/countries")
    app.register_blueprint(continent.continent_bp, url_prefix="/api/v1/continents")
    app.register_blueprint(study_type.study_type_bp, url_prefix="/api/v1/study-types")

    # CLI-команда: flask seed-quiz — заполняет таблицы теста вопросами
    from .seed_quiz import register_seed_command
    register_seed_command(app)

    return app

