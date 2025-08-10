import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

app.use(helmet());
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Enterprise Application API');
});

export default app;
