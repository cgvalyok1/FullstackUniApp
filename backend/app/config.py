class Config:
    DEBUG = False
    TESTING = False
    SQLALCHEMY_DATABASE_URI = "sqlite:///institution.db"

class DevelopmentConfig(Config):
    DEBUG = True