import { dbService } from "../../services/db.service.js";
import { logger } from "../../services/logger.service.js";
import { ObjectId } from 'mongodb'


export const reviewService =
{
    query,
    addReview
}

async function query(filterBy = {}) {
    try {
        const criteria = {}
        if (filterBy.toyId) {
            criteria.toyId = ObjectId.createFromHexString(filterBy.toyId)
        }
        if (filterBy.userId) {
            criteria.userId = ObjectId.createFromHexString(filterBy.userId)
        }
        const collection = await dbService.getCollection('review')
        const reviews = await collection.aggregate([
            { $match: criteria },
            {
                $lookup: {
                    localField: 'userId',
                    from: 'user',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            { $unwind: '$user' },
            {
                $lookup: {
                    localField: 'toyId',
                    from: 'toy',
                    foreignField: '_id',
                    as: 'toy'
                }
            },
            { $unwind: '$toy' },
            {
                $project: {
                    txt: 1,
                    'user._id': 1,
                    'user.fullname': 1,
                    'toy._id': 1,
                    'toy.name': 1,
                    'toy.price': 1
                }
            }
        ])
            .toArray()
        return reviews

    } catch (err) {
        logger.error('cannot get review')
        throw err
    }

}

async function addReview(review) {
    try {
        const reviewToAdd = {
            txt: review.txt,
            userId: ObjectId.createFromHexString(review.userId),
            toyId: ObjectId.createFromHexString(review.toyId)
        }

        const collection = await dbService.getCollection('review')
        await collection.insertOne(reviewToAdd)
        return reviewToAdd
    } catch (err) {
        logger.error('cannot add review')
        throw err
    }
}

