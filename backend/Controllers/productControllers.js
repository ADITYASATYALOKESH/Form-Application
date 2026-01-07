const data = [
    {
        id: 1,
        name: 'aditya'
    }
];

//Getting a product using it's Product ID
const getDataById = (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = data.find(ele => ele.id === id);
        if (!result) {
            return res.status(404).json("Product doesn't exist");
        }
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json("Server crashed");
    }
};

//Getting all products existing in the application
const getProducts = (req, res) => {
    try {
        res.status(200).json(data);
    }
    catch (error) {
        res.status(500).json(error);
    }
}

//Adding a new product to the application
const addData = (req, res) => {
    try {
        const proData = req.body;
        if (!proData) {
            res.status(200).json('Please Enter data');
        }
        data.push(proData);
        res.status(200).json('Data was inserted');
    }
    catch (error) {
        res.json(error);
    }
    console.log(data);
}

//updating a existing product in the application
const updateProduct = (req, res) => {
    try {
        const proData = req.body;
        if (!proData) {
            res.status(200).json('please enter data');
        }
        data.map((ele, ind) => {
            if (ele.id == proData.id) {
                data[ind] = proData;
            }
        });
        console.log(data);
        res.status(200).json('Succesfully Updated');
    } catch (err) {
        res.status(500).json(err);
    }
}

//Deleting a existing product in the application
const deleteProduct = (req, res) => {
    try {
        const proId = req.params.id;
        let found = 0;
        data.map((ele, ind) => {
            if (ele.id == proId) {
                data.splice(ind, 1);
                found = 1;
            }
        });
        if (found == 1) {
            res.status(200).json('Successfully Deleted the Product');
        }
        else {
            res.status(404).json(`Product not found with the ${proId}`);
        }
    }
    catch (err) {
        res.status(500).json(err);
    }
}
exports.addData = addData;
exports.getDataById = getDataById;
exports.getProducts = getProducts;
exports.updateProduct = updateProduct;
exports.deleteProduct = deleteProduct;