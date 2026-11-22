import fs from 'fs'

import { utillsBackService } from './utills-back-service.js'
export const toyService = {
    query,
    getById,
    remove,
    save,
}


const toys = utillsBackService.readJsonFile('data/toys.json')

function query(filterBy = {}) {
    console.log(filterBy)
    let newToys = [...toys]
    if (filterBy.name) {
        newToys = newToys.filter(toy => {
            return toy.name.toLowerCase().includes(filterBy.name.toLowerCase())
        })
    }
    if (filterBy.inStock === 'true') {
        newToys = newToys.filter(toy => toy.inStock)
    }
    else if (filterBy.inStock === 'false') {
        newToys = newToys.filter(toy => !toy.inStock)
    }
    const rawLabels = filterBy['labels[]']
    let labels = []

    if (rawLabels) {
        labels = Array.isArray(rawLabels) ? rawLabels : [rawLabels]
    }
    if (labels.length) {
        newToys = newToys.filter(toy => {
            return labels.some(label => toy.labels.includes(label))
        })
    }
    if (filterBy.sortBy === 'name') {
        newToys = newToys.sort((toy1, toy2) => {
            return toy1.name.localeCompare(toy2.name)
        })
    }
    if (filterBy.sortBy === 'price') {
        newToys = newToys.sort((toy1, toy2) => toy1.price - toy2.price)
    }
    if (filterBy.sortBy === 'createdAt') {
        newToys = newToys.sort((toy1, toy2) => toy2.createdAt - toy1.createdAt)
    }

    return Promise.resolve(newToys)
}

function getById(toyId) {
    const msgs = ['Hello, I need help'
        , 'Can i get a discount???',
        'What a great service!'
    ]
    const toy = toys.find(toy => toy._id === toyId)
    if (!toy) return Promise.reject('Cant find toy' + toyId)
    const newToy = { ...toy, msgs }
    return Promise.resolve(newToy)
}


function save(toy) {
    let savedToy = toy
    if (!toy._id) {
        toy._id = makeId()
        toy.createdAt = Date.now()
        toys.push(toy)
    }
    else {
        const toyIdx = toys.findIndex(currtoy => currtoy._id === toy._id)
        if (toyIdx === -1) return Promise.reject('Cannot save toy')
        toys[toyIdx] = { ...toys[toyIdx], ...toy }
        savedToy = toys[toyIdx]

    }
    return _savetoysToFile()
        .then(() => savedToy)
}

function remove(toyId) {
    const toyIdx = toys.findIndex(toy => toy._id === toyId)
    if (toyIdx === -1) return Promise.reject('Cannot remove toy' + toyId)
    toys.splice(toyIdx, 1)
    return _savetoysToFile()
}


function _savetoysToFile() {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(toys, null, 4)

        fs.writeFile('data/toys.json', data, (err) => {
            if (err) return reject(err)
            resolve()
        })
    })
}

function makeId(length = 6) {
    var txt = ''
    var possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

    for (var i = 0; i < length; i++) {
        txt += possible.charAt(Math.floor(Math.random() * possible.length))
    }

    return txt
}