import express from 'express'
import dotenv from 'dotenv'
import connect from './DATABASE';

dotenv.config();

connect();

const PORT = process.env.PORT || 3000

const app = express();

app.use(express.json());


app.listen(PORT, () => {
    console.log(`server running on port: ${PORT}`)
})
