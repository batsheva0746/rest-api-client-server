const mongoose = require('mongoose');
const usersSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    username: {
        type: String,
        unique: true
    },
    email: {
        type: String
    },
    phone: {
        type: String
    },
    address: {
        street: {
            type: String
        },
        num: {
            type: Number
        },
        neighborhood: {
            type: String
        },
        city: {
            type: String
        }
    },
}, {
    timestamps: true
})

module.exports = mongoose.model('User', usersSchema)