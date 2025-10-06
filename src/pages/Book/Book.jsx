import React from 'react';
import { Link } from 'react-router';
import { IoIosStarHalf } from "react-icons/io";


const Book = ({ singleBook }) => {

    // const data = use(booksPromise)
    // console.log(data)
    const { bookName, category, image, bookId, author, rating, tags, totalPages, publisher
    } = singleBook;
    console.log(singleBook)
    return (
        <div>
            <Link to={`/bookDetails/${bookId}`}>
                <div className="card bg-base-100 w-96 shadow-sm p-4 ">
                    <div className="bg-gray-100 p-3 rounded-lg">
                        <figure className="px-5 py-10 ">
                            <img className='h-62 w-52 '
                                src={image}
                                alt="Shoes" />
                        </figure>
                    </div>
                    <div className="card-body">
                        <div className="flex gap-15 justify-center ">
                            {
                                tags.map(tag => <div className="bg-green-100 text-green-600 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">{tag}</div>)
                            }
                        </div>
                        <h2 className="card-title">{bookName} <button className='badge badge-secondary'>{totalPages}</button></h2>
                        <p>Published by: {publisher}</p>
                        <hr className='my-3 border-dashed border-gray-300' />
                        <div className="card-actions justify-between">
                            <h5 className="">{category}</h5>
                            <h5 className=" flex items-center">{rating}<IoIosStarHalf /></h5>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Book;