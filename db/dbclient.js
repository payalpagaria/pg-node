import {Pool} from 'pg'
import dotenv from 'dotenv'
dotenv.config()
    const pool = new Pool( {
        connectionString:process.env.DATABASE_URL
    })
    pool.on('connect',()=> console.log("Database connected succesfully"))
  
    const result = await pool.query('SELECT $1::text as name', ['brianc'])
    console.log(result.rows[0].name)
   

    export const query = (text, params) => pool.query(text, params)
