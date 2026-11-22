import express from 'express'
import cors from 'cors'
import { toyService } from './services/toys.service.js'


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
// app.use(cookieParser())
app.use(express.json())


app.get('/api/toy/', (req, res) => {
    toyService.query(req.query)
        .then(toys => {
            res.send(toys)
        })
        .catch(err => {
            res.status(500).send('cant load toys')
        })

})


app.get('/api/toy/:id', (req, res) => {
    toyService.getById(req.params.id)
        .then(toy => {
            res.send(toy)
        })
        .catch(err => {
            res.status(404).send('cant load toy')
        })
})


app.delete('/api/toy/:id', (req, res) => {
    toyService.remove(req.params.id)
        .then(() => {
            res.send('Toy removed')
        })
        .catch(err => {
            res.status(404).send('cant delete toy')
        })
})

app.post('/api/toy/', (req, res) => {

    const newToy =
    {
        name: req.body.name,
        price: +req.body.price,
        labels: req.body.labels,
        inStock: req.body.inStock,
        imgUrl: req.body.imgUrl
    }
    toyService.save(newToy)
        .then(toy => {
            res.status(201).send(toy)
        })
        .catch(err => {
            res.status(500).send('cant add toy')
        })
})

app.put('/api/toy/', (req, res) => {

    const newToy =
    {
        _id: req.body._id,
        name: req.body.name,
        price: +req.body.price,
        labels: req.body.labels,
        inStock: req.body.inStock,
        imgUrl: req.body.imgUrl
    }
    toyService.save(newToy)
        .then(toy => {
            res.status(200).send(toy)
        })
        .catch(err => {
            res.status(500).send('cant updated toy')
        })
})




const PORT = process.env.PORT || 3030

app.listen(PORT, () => console.log(`Server ready at port ${PORT}`))