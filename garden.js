// חלק ד - הגינה שלי
let plant;
let log;
let day;

function createPlant(choice) {
    if (choice === 1) {
        return { name: "חמניה", emoji: "🌻", height: 0, goal: 100, health: 120, maxHealth: 10, power: 10, fertilizer: 2 };
    }
    if (choice === 2) {
        return { name: "עגבנייה", emoji: "🍅", height: 0, goal: 100, health: 90, maxHealth: 90, power: 14, fertilizer: 2};
    }
     {
        return { name: "גזר", emoji: "🥕", height: 0, goal: 100, health:100, maxHealth: 100, power: 12, fertilizer: 2 };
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

// function render() {
//   document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
//     ${plantCard(plant)}
//   </div>`;
// }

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
//ד2
const roll = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function water(p) {
  const growth = roll(p.power - 3, p.power + 3);
  p.height=Math.min(p.height + growth,100 );
return `${p.emoji} ${p.name} גדל! הגובה גדל ב  ${growth} ס"מ`;
  // roll(p.power - 3, p.power + 3) - כמה הצמח גבה
  // Math.min - מוסיפים לגובה, אבל לא מעל היעד
  // מחזירים הודעה עם האימוג'י, השם והגידול
}


function sun(p) {
if(Math.random() < 0.3){
  return `☁️ ${p.name} לא גדל היום, יש ענן`;
}
const growth = roll(p.power + 5, p.power * 2);
 p.height = Math.min(p.height + growth, p.goal);
return `${p.emoji} ${p.name} גדל! הגובה גדל ב  ${growth} ס"מ`;

  // Math.random() < 0.3 - ב-30 אחוז יש ענן, ומחזירים הודעה בלי צמיחה
  // roll(p.power + 5, p.power * 2) - הגידול ביום שמשי
}

function fertilize(p, amount = 30) {
  if(p.fertilizer === 0){
    return `💀 ${p.name} נגמר הדשן, לא ניתן להוסיף דשן`;
  }
  p.fertilizer -= 1;
  p.health = Math.min(p.health + amount, p.maxHealth);
  return `${p.emoji} ${p.name} קיבל דשן! הבריאות כעת הינה ${p.health}`;
  // p.fertilizer === 0 - נגמר הדשן, מחזירים הודעה
  // Math.min - מורידים דשן ומוסיפים בריאות, אבל לא מעל המקסימום
}
function heatWave(p) {
  const damage = roll(10, 18);
  p.health = Math.max(p.health - damage, 0);
  return `${p.emoji} ${p.name} נפגע מחום! הבריאות נמוכה ל ${p.health}`;
  // roll(10, 18) - הנזק לבריאות, ומחזירים הודעה
  // Math.max - הבריאות לא יורדת מתחת ל-0
}

function caterpillars(p) {
  const damage = roll(12, 22);
  p.health = Math.max(p.health - damage, 0);
  return `${p.emoji} ${p.name} נפגע מחרקים! הבריאות נמוכה ל ${p.health}`;
  // roll(12, 22) - הנזק לבריאות, ומחזירים הודעה
  // Math.max - הבריאות לא יורדת מתחת ל-0
}
//ד3
function nextDay(careAction) {
   if (plant.height >= plant.goal || plant.health <= 0) {
    return;
  }
  log = careAction(plant);
  if (plant.height < plant.goal && plant.health > 0) {
    const problem = Math.random() < 0.7 ? caterpillars : heatWave;
      log = log + "<br>" + problem(plant);
  }
  day++;
render();
  // 1. אם יש כבר תוצאה - יוצאים מהפונקציה
  // 2. log = careAction(plant)
  // 3. אם הצמח עוד לא גדל, מתרחשת בעיה באקראי:
  //    const problem = Math.random() < 0.7 ? caterpillars : heatWave;
  //    log = log + "<br>" + problem(plant);
  // 4. עולים יום ומציירים מחדש
}
function render() {
  const result = getResult();
  if(result === "grown") {
  log = `🎉 ${plant.name} גדל!`;
}
if(result === "wilted") {
  log = `🥀 ${plant.name} נבל!`;
}
  const title = `יום ${day}`;
const controls = result ?
    `<button onclick="startGame()">🔄 משחק חדש</button>` :
    `<button onclick="nextDay(water)">💧 השקיה</button>
     <button onclick="nextDay(sun)">☀️ שמש</button>
     <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>`;
  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    <h2>${title}</h2>
    ${plantCard(plant)}
    <p style="min-height:50px">${log}</p>
    <div>${controls}</div>
  </div>`;
}
//ד4
function getResult() {
  if (plant.height >= plant.goal) {
    return "grown";
  }
  if (plant.health <= 0) {
    return "wilted";
  }
  return null;
  // null, "grown", "wilted" - אין תוצאה, הצמח גדל, הצמח נבל
}
startGame();
// render, getResult - אם יש תוצאה:
//   - הכותרת: הצמח גדל, או: הצמח נבל
//   - onclick="startGame()" - כפתור אחד של משחק חדש במקום שלושת הכפתורים


//🔎 גילוי עצמי: בדקי איך כותבים { name, height } במקום { name: name, height: height } כשהשם זהה
//כותבים עם פסיק אחכ בתנאי שהמשנה הוא עם אותו שם של הערך המתקבל
//אתגר