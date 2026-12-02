// חלק ד - הגינה שלי
let plant;
let log;
let day;

function createPlant(choice) {
    if (choice === 1) {
        return { name: "חמניה", emoji: "🌻", height: 0, goal: 100, health: 120, maxHealth: 10, power: 10, fertilizer: 2 };
    }
    if (choice === 2) {
        return { name: "עגבנייה", emoji: "🍅", height: 0, goal: 100, health: 90, maxHealth: 10, power: 14, fertilizer: 2};
    }
     {
        return { name: "גזר", emoji: "🥕", height: 0, goal: 100, health:100, maxHealth: 10, power: 12, fertilizer: 2 };
    }
}

function plantCard(p) {
  // HTML: מחזירה מחרוזת של כרטיס עם אימוג'י, שם, שני פסים והמספרים
    return `
    <div style="border:1px solid #ccc; border-radius:12px; padding:20px; width:250px; margin:20px auto;">
      <div style="font-size:50px">${p.emoji}</div>
      <h2>${p.name}</h2>

      <p>📏 ${p.height} / ${p.goal} ס"מ</p>
      ${progressBar(p.height, p.goal, "green")}

      <p>💚 ${p.health} / ${p.maxHealth}</p>
      ${progressBar(p.health, p.maxHealth, "orange")}
    </div>
  `;
}

function render() {
  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    ${plantCard(plant)}
  </div>`;
}

function startGame() {
  plant = createPlant(Math.floor(Math.random() * 3) + 1);
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

startGame();
function progressBar(value, max, color) {
  const percent = Math.round(Math.min(value, max) / max * 100);
  return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
    <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
  </div>`;
}