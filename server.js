import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { toyRoutes } from './api/toy/toy.routes.js'
import { authRoutes } from './api/auth/auth.routes.js'


const app = express()

const corsOptions = {
    origin: [
        'http://127.0.0.1:3000',
        'http://127.0.0.1:5173',
        'http://localhost:5173',
        'http://localhost:3000'],
    credentials: true
}
app.use(cors(corsOptions))

app.use(express.static('public'))
app.use(cookieParser())
app.use(express.json())


// routes

app.use('/api/toy', toyRoutes)
app.use('/api/auth', authRoutes)


const PORT = process.env.PORT || 3030

app.listen(PORT, () => console.log(`Server ready at port ${PORT}`))