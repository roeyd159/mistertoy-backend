import express from 'express'
import { addToy, getToy, getToys, onAddToyMsg, removeToy, updateToy } from './toy.controller.js'
import { requireAdmin, requireAuth } from '../../middlewares/requireAuth.middleware.js'


export const toyRoutes = express.Router()

toyRoutes.get('/', getToys)
toyRoutes.get('/:toyId', getToy)
toyRoutes.delete('/:toyId', requireAuth, requireAdmin, removeToy)
toyRoutes.post('/', requireAuth, requireAdmin, addToy)
toyRoutes.post('/:toyId/msg', requireAuth, onAddToyMsg)
toyRoutes.put('/:toyId', requireAuth, requireAdmin, updateToy)
