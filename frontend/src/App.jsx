import React, { useState } from "react";

function App() {
    const [text, setText] = useState("");
    const [emotion, setEmotion] = useState("");
    const [error, setError] = useState(null);
    const [history, setHistory] = useState([]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        
        try {
            const response = await fetch("http://localhost:5000/api/emotion", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ text })
            });
            
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            
            const data = await response.json();
            setEmotion(data);
            setHistory([
                { text, emotion: data.emotion, score: data.score },
                ...history
            ]);
            setText("");
        } catch (error) {
            setError(error.message);
        }
    }
    
    return (
        <div style={{
            maxWidth: "500px",
            margin: "50px auto",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            background: "#fafafa",
            textAlign: "center"
        }}>
            <h1 style={{ color: "#4a90e2" }}>Emotion Detector</h1>
            <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="テキストを入力してください"
                    style={{
                        padding: "8px",
                        width: "70%",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                        marginRight: "10px"
                    }}
                />
                <button
                    type="submit"
                    style={{
                        padding: "8px 16px",
                        borderRadius: "4px",
                        border: "none",
                        background: "#4a90e2",
                        color: "#fff",
                        cursor: "pointer"
                    }}
                >
                    判定
                </button>
            </form>
            {emotion && (
                <div style={{ marginBottom: "20px" }}>
                    <p>感情: <b>{emotion.emotion}</b></p>
                    <p>信頼度: <b>{emotion.score}</b></p>
                </div>
            )}
            {error && (
                <div style={{ color: "red", marginBottom: "20px" }}>
                    <p>エラー: {error}</p>
                </div>
            )}
            {history.length > 0 && (
                <div style={{ textAlign: "left" }}>
                    <h2 style={{ fontSize: "1.1em", color: "#333" }}>履歴</h2>
                    <ul style={{ paddingLeft: "20px" }}>
                        {history.map((item, idx) => (
                            <li key={idx} style={{ marginBottom: "8px" }}>
                                <span style={{ color: "#888" }}>{item.text}</span>
                                <span> → <b>{item.emotion}</b>（{item.score}）</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default App;