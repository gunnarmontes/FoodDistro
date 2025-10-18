const express = require("express")

const router = express.Router()


//Get all food items
router.get("/", (req, res) => {
    res.json( {msg: "Get all food item"})

})

//Get a single food item
router.get('/:id', (req, res) => {
    res.json( {msg: "Get a single food item"})
    
})

//Create a food item
router.post('/', (req, res) => {
    res.json( {msg: "Add a new food item"})
})

//Remove a food item
router.delete('/', (req, res) => {
    req.json( {msg: "Remove a  food item"})
})

//Update a food item
router.patch('/', (req, res) => {
    res.json( {msg: "Update a food item"})
})

module.exports = router