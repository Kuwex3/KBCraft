from sqlalchemy import create_engine, text
from config import DB_URL

engine = create_engine(DB_URL, echo=True)

with engine.connect() as conn:
    result = conn.execute(text("select 'hello, world!'"))
    print(result.all())