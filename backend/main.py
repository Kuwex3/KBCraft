from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def mainPage():
    return {"Hello": "World!"}