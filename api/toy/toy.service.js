
import { ObjectId } from 'mongodb'

import { dbService } from '../../services/db.service.js'
import { logger } from '../../services/logger.service.js'
import { utilService } from '../../services/util.service.js'
import { error } from 'console'

export const toyService = {
    query,
    getById,
    remove,
    add,
    update,
    addToyMsg,
}

async function query(filterBy = {}) {
    const criteria = {}
    const sortBy = {}
    try {
        if (filterBy.name) {
            criteria.name = { $regex: filterBy.name, $options: 'i' }
        }
        if (filterBy.inStock === 'true') {
            criteria.inStock = true
        }
        if (filterBy.inStock === 'false') {
            criteria.inStock = false
        }
        const rawLabels = filterBy['labels[]']
        let labels = []

        if (rawLabels) {
            labels = Array.isArray(rawLabels) ? rawLabels : [rawLabels]
        }
        if (labels.length) {
            criteria.labels = { $in: labels }
        }
        if (filterBy.sortBy === 'name') {
            sortBy.name = 1
        }
        if (filterBy.sortBy === 'price') {
            sortBy.price = 1
        }
        if (filterBy.sortBy === 'createdAt') {
            sortBy.createdAt = -1
        }
        const collection = await dbService.getCollection('toy')
        var toys = await collection.find(criteria).sort(sortBy).toArray()
        return toys
    } catch (err) {
        logger.error('cannot find toys', err)
        throw err
    }
}

async function getById(toyId) {
    try {
        const collection = await dbService.getCollection('toy')
        const toy = await collection.findOne({ _id: ObjectId.createFromHexString(toyId) })
        if (!toy) throw new Error(`Cannot find toy ${toyId}`)
        return toy

    } catch (err) {
        logger.error('cannot find toy ', toyId, err)
        throw err
    }
}

async function remove(toyId) {
    try {
        const collection = await dbService.getCollection('toy')
        const { deletedCount } = await collection.deleteOne({ _id: ObjectId.createFromHexString(toyId) })
        return deletedCount

    } catch (err) {
        logger.error('cannot remove  ', toyId, err)
        throw err
    }
}

async function add(toy) {
    try {
        const collection = await dbService.getCollection('toy')
        toy.createdAt = Date.now()
        await collection.insertOne(toy)
        return toy
    }
    catch (err) {
        logger.error('cannot add toy', err)
        throw err
    }
}


async function update(toy) {
    try {
        const collection = await dbService.getCollection('toy')
        const toyToSave = {
            name: toy.name,
            price: toy.price,
            labels: toy.labels,
            inStock: toy.inStock,
            imgUrl: toy.imgUrl,
        }
        await collection.updateOne({ _id: ObjectId.createFromHexString(toy._id) }, { $set: toyToSave })
        return toy
    } catch (err) {
        logger.error('cannot update toy', err)
        throw err
    }
}

async function addToyMsg(toyId, msg, user) {
    try {
        const collection = await dbService.getCollection('toy')
        const msgToAdd = {
            id: utilService.makeId(),
            txt: msg.txt,
            by: {
                _id: user._id,
                fullname: user.fullname
            }
        }
        const { modifiedCount } = await collection.updateOne({ _id: ObjectId.createFromHexString(toyId) }, { $push: { msgs: msgToAdd } })
        if (modifiedCount === 0) {
            throw new Error(`Cannot add msg`)
        }
        return msgToAdd

    } catch (err) {
        logger.error('cant add msg')
        throw err
    }
}

// function makeId(length = 6) {
//     var txt = ''
//     var possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

//     for (var i = 0; i < length; i++) {
//         txt += possible.charAt(Math.floor(Math.random() * possible.length))
//     }

//     return txt
// }