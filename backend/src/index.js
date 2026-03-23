import express from 'express'
import router from './routes/postRoutes.js';
import { dbFunction } from './db.js';


const app = express();
const PORT = 5000;

app.use(express.json());
app.use('/',router)


dbFunction();
app.listen(PORT, () => {
    console.log(`app is listening at port: ${PORT}`);
    
})