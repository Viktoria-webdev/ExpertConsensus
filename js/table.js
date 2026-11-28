let addE = document.querySelector(".add-expert");
const table = document.getElementById("damageTable");
let addD = document.querySelector(".add-damages");
let random=document.querySelector(".random");
let expertCount = 1;
function addExpert(event) {
    event.preventDefault(); 
    expertCount++;
    // Отримуємо всі рядки таблиці заново, щоб врахувати зміни
    const rows = table.querySelectorAll("tbody tr");

    // Додаємо нову колонку до кожного рядка в тілі таблиці
    rows.forEach((row, index) => {
        const newCell = document.createElement("td");
        if (index === 0) {
            const button = document.createElement("button");
            button.className = "delete-exp";
            button.innerHTML = ` <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M3 6H5H21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                                                    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                                                    <path d="M10 11V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                                                    <path d="M14 11V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>`;
            newCell.appendChild(button);
        }
        else if (index === 1) {
            const input = document.createElement("input");
            input.type = "text";
            input.className = "expert";
            input.placeholder = "Введіть експерта";
            input.setAttribute("id", "expert-" + expertCount);
            newCell.appendChild(input);
        } else {
            const input = document.createElement("input");
            input.type = "text";
            input.className = "score";
            input.placeholder = "Оцінка";
            input.setAttribute("id", `score-expert-${expertCount}-damage-${index - 1}`); // Призначаємо унікальний id для оцінки
            input.setAttribute("oninput","validateAndReplaceComma(this)");
            newCell.appendChild(input);
        }
        row.appendChild(newCell);
    });
}
function addDamages(event) {
    event.preventDefault(); 
    const newRow = document.createElement("tr"); // Створюємо новий рядок

    // Створюємо клітинку для видалення пошкоджень
    const damageDel = document.createElement("td");
    const damageButton = document.createElement("button");
    damageButton.className = "delete-damage";
    damageButton.innerHTML= ` <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6H5H21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10 11V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 11V17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    damageDel.appendChild(damageButton);
    newRow.appendChild(damageDel);

    // Створюємо клітинку для пошкоджень
    const damageCell = document.createElement("td");
    const damageInput = document.createElement("input");
    damageInput.type = "text";
    damageInput.className = "damage";
    damageInput.placeholder = "Введіть пошкодження";
    damageInput.setAttribute("id", "damage-" + (table.querySelectorAll(".damage").length + 1)); // Призначаємо унікальний ID для пошкодження
    damageCell.appendChild(damageInput);
    newRow.appendChild(damageCell);

    // Додаємо нові поля оцінок для кожного експерта
    let experts = document.querySelectorAll(".expert");
    experts.forEach((expert, index) => {
        const scoreCell = document.createElement("td");
        const scoreInput = document.createElement("input");
        scoreInput.type = "text";
        scoreInput.className = "score";
        scoreInput.placeholder = "Оцінка";
        scoreInput.setAttribute("id", `score-expert-${index + 1}-damage-${table.querySelectorAll(".damage").length + 1}`); // Призначаємо унікальний id для оцінки
        scoreInput.setAttribute("oninput","validateAndReplaceComma(this)");
        scoreCell.appendChild(scoreInput);
        newRow.appendChild(scoreCell);
    });
    // Додаємо новий рядок до тіла таблиці
    table.querySelector("tbody").appendChild(newRow);
}
function ranomScore(event){
    event.preventDefault();
    const scores = document.querySelectorAll(".score");
    for(let i=0; i<scores.length; i++){
        scores[i].value = Math.random().toFixed(2); 
        scores[i].innerHTML=scores[i].value ;
    }
}

addD.onclick = addDamages;
addE.onclick = addExpert;
random.onclick=ranomScore;
// Додаємо обробник подій до таблиці
table.addEventListener('click', function(event) {

    if (event.target.closest('.delete-damage')) {

    event.target.closest('tr').remove();
    }
});

// Додаємо обробник подій до таблиці
table.addEventListener('click', function(event) {
    if (event.target.closest('.delete-exp')) {
      const button = event.target.closest('.delete-exp'); // Знаходимо кнопку
      const cell = button.closest('td'); // Знаходимо клітинку, в якій вона знаходиться
      const colIndex = Array.from(cell.parentNode.children).indexOf(cell); // Отримуємо індекс стовпця


    table.querySelectorAll('tr').forEach(row => {
        const cellToDelete = row.children[colIndex];
        if (cellToDelete) {
        cellToDelete.remove();
        }
    });
    }
});
document.getElementById('xmlFileInput').addEventListener('change', function(event) {
    let random=document.querySelector(".random");
    random.style.display="none";
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(e.target.result, "text/xml");
            
            const experts = xmlDoc.getElementsByTagName("expert");
            const damageTable = document.getElementById("damageTable");
            const tbody = damageTable.querySelector("tbody");

            // Очищаем таблицу перед добавлением данных
            tbody.innerHTML = "";

            // Собираем уникальные повреждения
            const uniqueDamages = new Set();
            for (let i = 0; i < experts.length; i++) {
                const damages = experts[i].getElementsByTagName("damage");
                for (let j = 0; j < damages.length; j++) {
                    uniqueDamages.add(damages[j].getAttribute("name"));
                }
            }

            // Создаем строку с кнопками удаления экспертов
            let deleteRow = document.createElement("tr");
            deleteRow.innerHTML = `<td>&nbsp;</td><td>&nbsp;</td>`; // Две пустые ячейки слева для кнопок
            for (let i = 0; i < experts.length; i++) {
                const deleteCell = document.createElement("td");
                deleteCell.innerHTML = `&nbsp;`;
                deleteRow.appendChild(deleteCell);
            }
            tbody.appendChild(deleteRow); // Добавляем строку с кнопками удаления экспертов

            // Создаем заголовок таблицы с экспертами
            let headerRow = document.createElement("tr");
            headerRow.innerHTML = `<td>&nbsp;</td><td>&nbsp;</td>`; // Пустые ячейки для кнопок и названий повреждений
            for (let i = 0; i < experts.length; i++) {
                const expertName = experts[i].getAttribute("name");
                const expertHeader = document.createElement("td");
                expertHeader.classList.add("experts");
                expertHeader.innerHTML = `<input type="text" class="expert" id="expert-${i + 1}" value="${expertName}" placeholder="Введіть експерта" readonly>`;
                headerRow.appendChild(expertHeader);
            }
            tbody.appendChild(headerRow); // Добавляем заголовок экспертов

            // Добавляем строки для каждого уникального повреждения
            let damageIndex = 1;
            uniqueDamages.forEach(damageName => {
                const damageRow = document.createElement("tr");

                // Ячейка с кнопкой удаления повреждения
                const deleteDamageCell = document.createElement("td");
                deleteDamageCell.innerHTML = `&nbsp;
                `;
                damageRow.appendChild(deleteDamageCell);

                // Ячейка с названием повреждения
                const damageNameCell = document.createElement("td");
                damageNameCell.innerHTML = `<input type="text" class="damage" id="damage-${damageIndex}" value="${damageName}" placeholder="Введіть пошкодження" readonly>`;
                damageRow.appendChild(damageNameCell);

                // Добавляем ячейки с оценками для каждого эксперта
                for (let i = 0; i < experts.length; i++) {
                    const damages = experts[i].getElementsByTagName("damage");
                    let score = ""; // по умолчанию пустое значение

                    for (let j = 0; j < damages.length; j++) {
                        if (damages[j].getAttribute("name") === damageName) {
                            score = damages[j].getAttribute("score");
                            break;
                        }
                    }

                    const scoreCell = document.createElement("td");
                    scoreCell.classList.add("scores");
                    scoreCell.innerHTML = `<input type="text" class="score" id="score-expert-${i + 1}-damage-${damageIndex}" value="${score}" placeholder="Оцінка" oninput="validateAndReplaceComma(this)" readonly>`;
                    damageRow.appendChild(scoreCell);
                }

                // Добавляем строку повреждения в таблицу
                tbody.appendChild(damageRow);
                damageIndex++;
            });
        };
        
        reader.readAsText(file);
    }
});

