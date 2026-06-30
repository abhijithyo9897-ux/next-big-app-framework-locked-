import os
import json
import uuid
import re

TARGET_DIR = r"D:\work\NBT\Bharat Next Big Thing Project\New folder (2)\2"
OUTPUT_FILE = r"D:\work\NBT\A\next big app\Next Big Elixir- bharat ayurveda project\backend\data\blog_data.json"

def clean_rtf(text):
    # Very basic RTF cleaner just to strip out the worst of the formatting tags
    # if a file is an rtf. 
    # A robust solution would use the 'striprtf' module, but this is a fallback.
    text = re.sub(r'{\\.*?}', '', text)
    text = re.sub(r'\\[a-z0-9]+\s?', '', text)
    return text.strip()

def extract_blogs():
    articles = []
    
    for root, dirs, files in os.walk(TARGET_DIR):
        for file in files:
            if file.endswith('.txt') or file.endswith('.rtf'):
                file_path = os.path.join(root, file)
                
                try:
                    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                        content = f.read()
                        
                    if file.endswith('.rtf'):
                        content = clean_rtf(content)
                        
                    # Extract title from filename (remove extension and clean up)
                    title = file.rsplit('.', 1)[0].replace("''", "").strip()
                    
                    if len(content) > 10: # Only add if it actually has content
                        articles.append({
                            "id": str(uuid.uuid4()),
                            "title": title.title(),
                            "content": content
                        })
                        print(f"Ingested: {title}")
                except Exception as e:
                    print(f"Failed to read {file_path}: {e}")
                    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)
        
    print(f"Total articles ingested: {len(articles)}")
    print(f"Saved to: {OUTPUT_FILE}")

if __name__ == "__main__":
    extract_blogs()
