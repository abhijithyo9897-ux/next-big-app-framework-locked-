from fastapi import APIRouter

router = APIRouter()

articles = [
    {
        "id": "1",
        "title": "The Bio-Structural Fertility Contrast",
        "content": "The text evaluates the steep biological hurdles involved in attempting to force temporary infertility using unrefined botanicals. The Female Contraceptive Hurdle: Safe contraception requires precise, sustained suppression of ovulation..."
    },
    {
        "id": "2",
        "title": "Advanced Phased Extraction & Standardization Roadmap",
        "content": "To discover exactly what medicinal compounds are inside a plant, scientists avoid simple checks and follow a strict hierarchy of analytical validation. Tier 1: The Extraction & Baseline Node..."
    },
    {
        "id": "3",
        "title": "Tribal Sovereignty & Legal Shielding",
        "content": "Direct corporate intervention into remote tribal communities often fails due to historical exploitation. We must protect Indigenous knowledge using the Traditional Knowledge Digital Library (TKDL) and Geographic Indication tags."
    }
]

@router.get("/")
def get_all_articles():
    return articles

@router.get("/{article_id}")
def get_article(article_id: str):
    for article in articles:
        if article["id"] == article_id:
            return article
    return {"error": "Article not found"}
