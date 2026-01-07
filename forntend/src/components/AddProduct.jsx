import React, { useState } from "react";
import '../components/AddForm.css';
import axios from "axios";

const AddProduct = () => {
    const [product, setProduct] = useState({
        id: "",
        name: "",
        price: "",
        description: ""
    });

    const getField = (event) => {
        const { name, value } = event.target;
        setProduct(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(
                'http://localhost:2002/add-product',
                product
            );
            setProduct(
                {
                    id: "",
                    name: "",
                    price: ""
                });
            console.log(res.data);
            alert("Product Added Successfully");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <form onSubmit={handSubmit}>
                <div>
                    <label>Product ID:</label>
                    <input
                        type="text"
                        name="id"
                        placeholder="Enter product ID"
                        required
                        onChange={getField}
                    />
                </div>

                <div>
                    <label>Product Name:</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter product Name"
                        required
                        onChange={getField}
                    />
                </div>

                <div>
                    <label>Price:</label>
                    <input
                        type="text"
                        name="price"
                        placeholder="Enter product price"
                        required
                        onChange={getField}
                    />
                </div>
                <div>
                    <label>
                        Description :
                    </label>
                    <textarea name="description" id="desc"
                        placeholder="Describe the product...."
                        onChange={getField}
                    ></textarea>
                </div>

                <button type="submit">Submit</button>
            </form>
        </>
    );
};

export default AddProduct;
