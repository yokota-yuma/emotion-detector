from transformers import pipeline
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
classifier = pipeline(
    "sentiment-analysis", 
    model="LoneWolfgang/bert-for-japanese-twitter-sentiment"
)

@app.route('/api/emotion', methods=['POST'])
def emotion():
    text = request.json.get('text', '')
    
    result = classifier(text)[0]

    label = result['label']
    score = result['score']

    stars = int(label[0])
    emotions = {
        1: "とてもネガティブ 😡",
        2: "ネガティブ 😕",
        3: "中立 😐",
        4: "ポジティブ 🙂",
        5: "とてもポジティブ 😊"
    }

    return jsonify({
        'emotion': emotions.get(stars, "不明"),
        'score': score
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)

