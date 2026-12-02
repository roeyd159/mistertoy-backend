
import { toyService } from './toy.service.js'
import { logger } from '../../services/logger.service.js'

export async function getToys(req, res) {
    try {
        const filterBy = {
            name: req.query.name,
            inStock: req.query.inStock,
            'labels[]': req.query['labels[]'],
            sortBy: req.query.sortBy
        }
        const toys = await toyService.query(filterBy)
        res.json(toys)

    } catch (err) {
        logger.error('cant get Toys', err)
        res.status(500).send('Cant load toys')
    }
}

export async function getToy(req, res) {
    try {
        const { toyId } = req.params
        const toy = await toyService.getById(toyId)
        res.json(toy)

    } catch (err) {
        logger.error('cant get toy', err)
        res.status(500).send('Cant get toy')
    }
}


export async function removeToy(req, res) {
    try {
        const { toyId } = req.params
        const deletedCount = await toyService.remove(toyId)
        if (deletedCount === 0) return res.status(404).send('toy not found')
        res.json(deletedCount)
    } catch (err) {
        logger.error('cant delete toy', err)
        res.status(500).send('Cant delete toy')
    }
}

export async function addToy(req, res) {
    try {
        const toyToSave = {
            name: req.body.name,
            price: req.body.price,
            inStock: req.body.inStock,
            labels: req.body.labels,
            imgUrl: req.body.imgUrl,
        }
        const toy = await toyService.add(toyToSave)
        res.json(toy)

    } catch (err) {
        logger.error('cant add toy', err)
        res.status(500).send('Cant add toy')
    }
}

export async function updateToy(req, res) {
    try {
        const { toyId } = req.params
        const toyToUpdate =
        {
            _id: toyId,
            name: req.body.name,
            price: req.body.price,
            inStock: req.body.inStock,
            labels: req.body.labels,
            imgUrl: req.body.imgUrl,
        }
        const toy = await toyService.update(toyToUpdate)
        res.json(toy)

    } catch (err) {
        logger.error('cant update toy', err)
        res.status(500).send('Cant update toy')
    }
}

export async function onAddToyMsg(req, res) {
    try {
        const { toyId } = req.params
        const msg = req.body
        if (!msg.txt?.trim()) {
            res.status(400).send('Invalid Msg')
            return
        }
        const user = req.loggedinUser
        const msgToAdd = await toyService.addToyMsg(toyId, msg, user)
        res.json(msgToAdd)
    } catch (err) {
        logger.error('cant add msg', err)
        res.status(500).send('Cant add msg')
    }
}