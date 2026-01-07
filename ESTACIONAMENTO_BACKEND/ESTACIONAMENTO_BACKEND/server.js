import 'dotenv/config';
import { sequelize } from './config/database.js';
import app from './app.js';

await sequelize.sync()
// await sequelize.sync({ alter: true });
// sequelize.sync({ force: true });

app.listen(3000, () => console.log('Servidor rodando'))