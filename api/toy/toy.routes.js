import express from 'express'
import { addToy, getToy, getToys, removeToy, updateToy } from './toy.controller.js'


export const toyRoutes = express.Router()

toyRoutes.get('/', getToys)
toyRoutes.get('/:toyId', getToy)
toyRoutes.delete('/:toyId', removeToy)
toyRoutes.post('/', addToy)
toyRoutes.put('/:toyId', updateToy)
