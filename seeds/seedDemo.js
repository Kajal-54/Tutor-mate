const User=require('../models/user')
const Tutor=require('../models/tutor')
const Review=require('../models/review')
const {password,students,tutors}=require('./demoData')

// Adds any demo accounts and posts that are missing. Never deletes existing data.
module.exports = async () => {
    const users={}
    const usernames=[...students, ...tutors.map(t => t.username)]
    for(const [i,username] of usernames.entries()){
        users[username]=await User.findOne({username}) || await User.register(new User({
            username,
            email: `${username}@example.com`,
            phone: String(i+1).padStart(10,'0')
        }), password)
    }

    for(const {username, reviews, ...details} of tutors){
        const author=users[username]
        if(await Tutor.exists({author: author._id}))    continue
        const saved=await Review.insertMany(reviews.map(([student,rating,body]) => ({
            author: users[student]._id, rating, body
        })))
        await Tutor.create({...details, country: 'India', author: author._id, reviews: saved.map(r => r._id)})
    }
}
