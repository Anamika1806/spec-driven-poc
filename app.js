const express = require('express');
const { v4: uuidv4 } = require('uuid');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
app.use(express.json());

const swaggerDoc = YAML.load('./spec/openapi.yaml');
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

let db = {};

app.post('/payments', (req, res) => {
    const { payerVpa, payeeVpa, amount } = req.body;

    if (!payerVpa || !payeeVpa || !amount) {
        return res.status(400).json({ error: "Invalid request" });
    }

    const id = uuidv4();
    db[id] = "SUCCESS";

    res.json({
        transactionId: id,
        status: "INITIATED"
    });
});

app.get('/payments/:id', (req, res) => {
    const id = req.params.id;

    if (!db[id]) {
        return res.status(404).json({ error: "Not found" });
    }

    res.json({
        transactionId: id,
        status: db[id]
    });
});

app.listen(3000, () => console.log("Running on http://localhost:3000"));
