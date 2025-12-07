import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

let roundTime = 30;
let timeLeft = roundTime;

let lastResult = {
    dice: [1, 1, 1],
    sum: 3,
    result: "xiu",
    timestamp: Date.now()
};

let history = [];

/* =========================
   HÀM TUNG XÚC XẮC
========================= */
function rollDice() {
    let a = Math.floor(Math.random() * 6) + 1;
    let b = Math.floor(Math.random() * 6) + 1;
    let c = Math.floor(Math.random() * 6) + 1;

    let sum = a + b + c;
    let result = sum >= 11 ? "tai" : "xiu";

    lastResult = {
        dice: [a, b, c],
        sum,
        result,
        timestamp: Date.now()
    };

    history.unshift(lastResult);
    if (history.length > 50) history.pop();

    console.log("🎲 Kết quả mới:", lastResult);
}

/* =========================
   BỘ ĐẾM 30 GIÂY
========================= */
setInterval(() => {
    timeLeft--;

    if (timeLeft <= 0) {
        rollDice();
        timeLeft = roundTime;
    }
}, 1000);

/* =========================
   API CHÍNH CLIENT SỬ DỤNG
========================= */
app.get("/state", (req, res) => {
    res.json({
        timeLeft,
        dice: lastResult.dice,
        sum: lastResult.sum,
        result: lastResult.result,
        history
    });
});

/* =========================
   SERVER START
========================= */
app.listen(8888, () => {
    console.log("Server chạy tại http://localhost:8888");
    rollDice();
});
