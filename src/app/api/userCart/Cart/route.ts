// import axios from "axios";
import Product from "@/app/models/product";
import { NextRequest,NextResponse } from "next/server";
import {connect} from "@/app/dbConfig/dbconfig"

export async function POST(request:NextRequest) {
    try {
        await connect();
        const reqBody = await request.json()
        console.log(reqBody);

        const {description,img,name,price} = reqBody;

        const product = await Product.findById(reqBody.name);
        // const user = await User.findById(reqBody.userId);

        // if(!product){
        //     return NextResponse.json(
        //         {message: "Product not found"},
        //         {status:404}
        //         );
        // }
        // if(!user){
        //     return NextResponse.json(
        //         {message: "User not found"},
        //         {status:404}
        //         );
        // }
        product.cart.push(
            {
                // product: product._id, 
                // quantity: 1, 
                description:product.description, 
                img:product.image, 
                name:product.name, 
                price:product.price 
            });
        // await user.save();
        return NextResponse.json(
            {message: "Product added to cart successfully", cart: product.cart},
            {status:200}
            );
        
    } catch (error:any) {
        console.log("Failed to POST /api/userCart/Cart : ",error.message);
        return NextResponse.json(
            {error: "Internal Server Error"},
            {status:500}
            );
    }
    
}