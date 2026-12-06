// Sestavení Express aplikace (middleware + routy). Odděleno od index.js,
// aby šla aplikace později testovat bez spuštění serveru.
const express = require('express');
const cors = require('cors');

const config = require('./config');
const routes = require('./routes');
const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: config.clientOrigin }));
app.use(express.json());
app.use(requestLogger);

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
