
import { logger } from "../../services/logger.service.js";
import { reviewService } from "./review.service.js";

export async function getReviews(req, res) {
    try {
        const filterBy = {
            toyId: req.query.toyId,
            userId: req.query.userId
        }
        const reviews = await reviewService.query(filterBy)
        res.json(reviews)

    } catch (err) {
        logger.error('Cant load reviews')
        res.status(500).send('cant load reviews')
    }
}

export async function addReview(req, res) {
    try {
        const loggedinUser = req.loggedinUser
        const { toyId } = req.params
        const { txt } = req.body
        if (!txt?.trim()) {
            res.status(400).send('Invalid Review')
            return
        }
        const review = {
            txt,
            userId: loggedinUser._id,
            toyId: toyId
        }
        const reviewToAdd = await reviewService.addReview(review)
        res.json(reviewToAdd)
    } catch (err) {
        logger.error('Cant add review')
        res.status(500).send('cant add review')
    }
}