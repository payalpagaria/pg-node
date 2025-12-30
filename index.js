import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import productRoute from './routes/product.route.js'
const app=express()
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.json({ type: 'application/vnd.api+json' }));
app.use(cors());

app.use('/api', productRoute);

dotenv.config()
app.get('/',(req,res)=>{
    return res.send('hey')
})
app.listen('8000',()=> console.log('server started'))