import React from 'react';
import { IoIosStarHalf } from "react-icons/io";


const Book = ({ singleBook }) => {

    // const data = use(booksPromise)
    // console.log(data)
    const { bookName, category, image, author, rating } = singleBook;
    console.log(singleBook)
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-5 py-10 bg-gray-100">
                    <img className='h-62 w-52 '
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{bookName}</h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <hr className='my-3 border-dashed border-gray-300' />
                    <div className="card-actions justify-between">
                        <h5 className="">{category}</h5>
                        <h5 className=" flex items-center">{rating}<IoIosStarHalf /></h5>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Book;