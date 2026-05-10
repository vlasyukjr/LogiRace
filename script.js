function showFacts() {
  document.getElementById("factsBox").innerHTML = `
    <h3>🪐 Додаткові факти про Марс</h3>
    <p>• На Марсі часто бувають глобальні пилові бурі</p>
    <p>• Один рік на Марсі = 687 земних днів</p>
    <p>• Гравітація становить 38% від земної</p>
    <p>• Людина не може жити без скафандра</p>
  `;
}

// Генератор файлів
function generateFile(type) {
  const name = document.getElementById("fileName").value || "mars";

  let content = "";

  if (type === "txt") {
    content = `LogiRace Mars File

Марс - планета для майбутніх колоній.
Температура: -125°C
Атмосфера: CO2 95%
Гравітація: 38% земної`;
  }

  if (type === "html") {
    content = `
<!DOCTYPE html>
<html>
<head>
<title>Марс файл</title>
</head>
<body style="background:black;color:white;font-family:Arial;">
<h1>Марс</h1>
<p>Планета майбутніх колоній людства</p>
<ul>
<li>Температура: -125°C</li>
<li>Атмосфера: CO₂</li>
<li>Доба: 24.6 год</li>
</ul>
</body>
</html>
    `;
  }

  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = name + "." + type;
  link.click();

  document.getElementById("output").innerHTML =
    "✅ Файл створено: " + name + "." + type;
}