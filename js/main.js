
let saveBtn=document.querySelector(".done-button");

async function saveData(event) {
    event.preventDefault(); 

    const experts = document.querySelectorAll(".expert");
    const damages = document.querySelectorAll(".damage");
    let data = [];

    // Проходимо по кожному експерту
    for (let i = 0; i < experts.length; i++) {
        let expertId = experts[i].id.split('-')[1]; // Витягуємо номер експерта з ID

        let expertData = {
            id: experts[i].id,
            name: experts[i].value,  // Ім'я експерта
            damages: []              // Масив пошкоджень для цього експерта
        };

        // Проходимо по кожному пошкодженню
        for (let j = 0; j < damages.length; j++) {
            let scoreInput = document.querySelector(
                `#score-expert-${expertId}-damage-${j + 1}` // Знаходимо відповідний input оцінки
            );

            if (!scoreInput) {
                throw new Error(`Не знайдено поле оцінки для експерта ${expertId}`);
            }

            let scoreValue = scoreInput.value.replace(",", '.');

            if (scoreValue.trim() === "" || !Number.isFinite(Number(scoreValue))) {
                alert("Перевірте, чи всі оцінки введені правильно.");
                return;
            }

            expertData.damages.push({
                id: damages[j].id,
                name: damages[j].value,  // Ім'я пошкодження
                score: scoreValue || "0"  // Оцінка або значення за замовчуванням
            });
        }

        data.push(expertData); // Додаємо дані експерта до масиву
    }

    const damageScores=mathData(data);
    const payload = {
        data: data, 
        damageScores: damageScores 
    };

    try {
        await server('/save-data', payload);
        await iteration(data);

        window.location.href = '/result';
    } catch (error) {
        console.error('Помилка збереження:', error);
        alert('Не вдалося зберегти дані. Спробуйте ще раз.');
    }

    return data; 
}

function server(url, payload) {
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Сервер повернув помилку');
        }

        return response.json();
    });
}

function MathResult(damageScores) {
    let SumAll = 0;

    for (let damageId in damageScores) {
        // Перевіряємо по властивість є власною властивістю об'єкта
        if (damageScores.hasOwnProperty(damageId)) {
            SumAll += parseFloat(damageScores[damageId].sum); // Додаємо суму для кожного damageId
        }
    }

    let damageKeys = Object.keys(damageScores).filter(key => key !== 'SumAll' && key !== 'sumQuardVidhulennya'); 
    let AveSumAll = SumAll / damageKeys.length; 

    damageScores.SumAll = SumAll.toFixed(2); 
    let sumQuardVidhulennya=0;

    for (let damageId of damageKeys) {
        let sum = parseFloat(damageScores[damageId].sum); // Отримуємо суму для кожного пошкодження
        
        let vaga = sum / SumAll; // Обчислюємо вагу
        damageScores[damageId].vaga = vaga.toFixed(3); // Записуємо вагу

        let vidhulennya = sum - AveSumAll; // Обчислюємо відхилення від середньої суми
        damageScores[damageId].vidhulennya = vidhulennya.toFixed(3); // Записуємо відхилення
        let quardVidhulennya = vidhulennya*vidhulennya;
        damageScores[damageId].quardVidhulennya = quardVidhulennya.toFixed(3); // Записуємо квадрат відхилення
        sumQuardVidhulennya += quardVidhulennya;
    }

    damageScores.sumQuardVidhulennya=sumQuardVidhulennya.toFixed(3);
}

function Agreement(normalizedData, damageScores) {
    let countExp = normalizedData.length; // Кількість експертів
    let countDamage = normalizedData[0].damages.length; // Кількість пошкоджень
    console.log("countExp",countExp,"countDamage",countDamage)

    // Формула для обчислення показника узгодженості
    let agree = (12 * damageScores.sumQuardVidhulennya) / 
                ((countExp * countExp) * (countDamage * countDamage * countDamage - countDamage));

    normalizedData.push({agreement: agree.toFixed(3)})
    return agree.toFixed(3);                                                          
}

function iteration(data){

    let newNormalizedData = JSON.parse(JSON.stringify(data));
    let normalizedData = [...newNormalizedData]; // Копіюємо дані
    const newMax = normalizedData[0].damages.length; 
    

    let scores = [];
    normalizedData.forEach(expert => {
        expert.damages.forEach(damage => {
            scores.push(parseFloat(damage.score)); // Конвертуємо оцінку в число
        });
    });
    

    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);
    

    function normalizeScore(score, minScore, maxScore, newMax) {
        if (maxScore === minScore) {
            return 1;
        }

        return Math.round(1 + ((score - minScore) * (newMax - 1)) / (maxScore - minScore));
    }
    

    let damageScores = {}; 
    normalizedData.forEach(expert => {
        expert.damages.forEach(damage => {
            const originalScore = parseFloat(damage.score);
            const normalizedScore = normalizeScore(originalScore, minScore, maxScore, newMax);
            damage.score = normalizedScore.toString(); // Записуємо нову нормалізовану оцінку
            let score = parseFloat(damage.score); // Конвертуємо оцінку в число


            if (!damageScores[damage.id]) {
                damageScores[damage.id] = {
                    name: damage.name,
                    scores: [], // Масив оцінок
                    sum: 0      
                };
            }

            // Додаємо нову оцінку до відповідного масиву оцінок
            damageScores[damage.id].scores.push(score);
        });

        // Видаляємо непотрібні поля з expert
        delete expert.averageDelta;
        expert.damages.forEach(damage => {
            delete damage.delta;
        });
    });
    
    // Розраховуємо суму для кожного пошкодження і додаємо до damageScores
    for (let damageId in damageScores) {
        let scores = damageScores[damageId].scores;
        let sum = scores.reduce((total, score) => total + score, 0); // Сума всіх оцінок
        damageScores[damageId].sum = sum.toFixed(); // Записуємо суму
    }

    MathResult(damageScores);

    let countExp = normalizedData.length; // Кількість експертів
    let countDamage = normalizedData[0].damages.length; // Кількість пошкоджень
    console.log("countExp",countExp,"countDamage",countDamage)

    // Формула для обчислення показника узгодженості
    let agree = (12 * damageScores.sumQuardVidhulennya) / 
                ((countExp * countExp) * (countDamage * countDamage * countDamage - countDamage));

    newNormalizedData.push({agreement: agree.toFixed(3)})

    let damageIte=[];

    if(parseFloat(agree)<0.5){
        let ranks = newNormalizedData.map(item => item.rank).filter(rank => rank !== undefined);
        let maxRank = Math.max(...ranks);

        let newIteration = newNormalizedData
        .filter(item => item.rank !== maxRank)
        .map(item => {
            const { agreement, ...itemWithoutAgreement } = item; // Видаляємо agreement
            return itemWithoutAgreement; // Повертаємо новий об'єкт без поля `agreement`
        })
        .filter(item => Object.keys(item).length > 0);

        if (newIteration.length < 2) {
            const save = {
                newNormalizedData: newNormalizedData,
                damageScores: damageScores,
                damageIte: damageIte
            };
            return server('/iteration-data', save);
        }

        k(newIteration, damageIte);

        newNormalizedData.push({
            data: newIteration
        });

        let iterationCounter = 0;
        let lastAgreement=Agreement(newIteration, damageIte[iterationCounter]);

        while(parseFloat(lastAgreement)<0.5){
            iterationCounter++;

            let ranks = newNormalizedData[newNormalizedData.length-1].data.map(item => item.rank).filter(rank => rank !== undefined);
            let maxRank = Math.max(...ranks);

            let newIteration = newNormalizedData[newNormalizedData.length-1].data
            .filter(item => item.rank !== maxRank)
            .map(item => {
                const { agreement, ...itemWithoutAgreement } = item; // Видаляємо agreement
                return itemWithoutAgreement; // Повертаємо новий об'єкт без поля `agreement`
            })
            .filter(item => Object.keys(item).length > 0);

            if (newIteration.length < 2) {
                break;
            }

            k(newIteration, damageIte);
            lastAgreement=Agreement(newIteration, damageIte[iterationCounter]);

            // Додаємо нову ітерацію в масив `newNormalizedData`
            newNormalizedData.push({
                data: newIteration
            });

            if(newIteration.length-1===0){
                break;
            }
        }
    }

    const save = {
        newNormalizedData: newNormalizedData,
        damageScores:damageScores,
        damageIte:damageIte
    };

    // Відправка даних на сервер
    return server('/iteration-data', save);
}

let iterationCounter = 0;

function k(newIteration, damageIte) {
    let k={};

    newIteration.forEach(item => {
        if (item.damages) { // Перевіряємо наявність damages
            item.damages.forEach(damage => {
                let score = parseFloat(damage.score);

                if (!k[damage.id]) {
                    k[damage.id] = {
                        name: damage.name, 
                        scores: [], // Масив оцінок
                        sum: 0      // Сума оцінок
                    };
                }

                k[damage.id].scores.push(score);
                k[damage.id].sum += score;
            });
        }
    });

    MathResult(k);
    damageIte.push(k);
}

function mathData(data) {
    let damageScores = {}; // Об'єкт для збереження масивів оцінок для кожного пошкодження

    // Проходимо по кожному експерту
    data.forEach(expert => {
        expert.damages.forEach(damage => {
            let score = parseFloat(damage.score); // Конвертуємо оцінку в число

            // Якщо масиву для цього типу пошкодження ще немає, створюємо його
            if (!damageScores[damage.id]) {
                damageScores[damage.id] = {
                    scores: [], // Масив оцінок
                    average: 0  // Середнє значення (поки що 0)
                };
            }

            // Додаємо оцінку до відповідного масиву
            damageScores[damage.id].scores.push(score);
        });
    });

    // Розраховуємо середнє значення для кожного пошкодження і додаємо до damageScores
    for (let damageId in damageScores) {
        let scores = damageScores[damageId].scores;
        let sum = scores.reduce((total, score) => total + score, 0); // Сума всіх оцінок
        let average = sum / scores.length; // Середнє значення
        damageScores[damageId].average = average.toFixed(3); // Оновлюємо середнє значення
    }

    assignRanksByAverageDelta(data, damageScores);
    return data; // Повертаємо об'єкт для подальшого використання
}

function assignRanksByAverageDelta(data, damageScores) {
    data.forEach(expert => {
        let AVG = 0;

        expert.damages.forEach(damage => {
            const average = parseFloat(damageScores[damage.id].average); // Середнє значення для цього пошкодження
            
            let delta = Math.abs(parseFloat(damage.score) - average); // Обчислюємо різницю між оцінкою і середнім значенням
            damage.delta = delta.toFixed(3); // Записуємо delta безпосередньо в об'єкт пошкодження
            AVG += delta;
        });
        
        AVG = AVG / expert.damages.length; // Обчислюємо середню delta для експерта
        expert.averageDelta = AVG.toFixed(3); // Зберігаємо середню delta
    });

    const sortedExperts = [...data].sort((a, b) => parseFloat(a.averageDelta) - parseFloat(b.averageDelta));
    let rank = 1;

    sortedExperts.forEach((expert, index) => {
        // Присвоюємо ранг. Якщо у попереднього експерта такий же averageDelta, присвоюємо однаковий ранг
        if (index > 0 && parseFloat(expert.averageDelta) === parseFloat(sortedExperts[index - 1].averageDelta)) {
            expert.rank = sortedExperts[index - 1].rank; // Присвоюємо попередній ранг
        } else {
            expert.rank = rank; // Присвоюємо новий ранг
        }

        rank++;
    });

    return sortedExperts;
}

saveBtn.onclick = saveData;
