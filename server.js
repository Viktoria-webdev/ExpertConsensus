
const express = require('express');
const fs = require('fs').promises; 
const path = require('path');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); 
app.use(express.json()); 
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use(express.static(path.join(__dirname, 'public')));

// Функція для збереження даних у data.json
app.post('/save-data', async (req, res) => {
    const { data } = req.body; 

    const payload = { data }; 

    try {
        await fs.writeFile(
            path.join(__dirname, 'data.json'),
            JSON.stringify(payload, null, 2)
        ); 
        res.status(200).json({ message: 'Дані успішно збережено' }); 
    } catch (err) {
        console.error('Помилка при записі:', err);
        res.status(500).json({ message: 'Помилка при збереженні даних' });
    }
});

app.post('/iteration-data', async (req, res) => {
    const { newNormalizedData, damageScores, damageIte } = req.body; 
    const save = { newNormalizedData, damageScores, damageIte }; 

    try {
        await fs.writeFile(
            path.join(__dirname, 'data3.json'),
            JSON.stringify(save, null, 2)
        ); 
        res.status(200).json({ message: 'Дані успішно збережено' });
    } catch (err) {
        console.error('Помилка при записі:', err);
        res.status(500).json({ message: 'Помилка при збереженні даних' });
    }
});

async function getData() {
    try {
        const data = await fs.readFile(
            path.join(__dirname, 'data.json'),
            'utf-8'
        ); 
        return JSON.parse(data); 
    } catch (err) {
        console.error('Помилка при читанні файлу:', err);
        return null; 
    }
}

async function getAgreementData2() {
    try {
        const data = await fs.readFile(
            path.join(__dirname, 'data3.json'),
            'utf-8'
        ); 
        return JSON.parse(data); 
    } catch (err) {
        console.error('Помилка при читанні файлу data3.json:', err);
        return null;
    }
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Маршрут для відображення результату
app.get('/result', async (req, res) => {
    const data = await getData(); 
    const resultData = await getAgreementData2();

    if (data && resultData) {
        res.render('result', {
            data: data.data, // Дані для таблиці
            damageScores: resultData.damageScores,
            damageIte: resultData.damageIte,
            newNormalizedData: resultData.newNormalizedData
        });
    } else {
        res.status(500).send('Не вдалося отримати дані');
    }
});

app.get('/download', (req, res) => {
    const filePath = path.join(__dirname, 'data3.json'); 

    res.download(filePath, 'data3.json', (err) => {
        if (err) {
            console.error('Error downloading the file:', err);
            res.status(500).send('Error downloading the file');
        }
    });
});

app.listen(PORT, () => {
    console.log(`Сервер працює на http://localhost:${PORT}`);
});
