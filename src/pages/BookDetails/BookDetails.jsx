import React from 'react';
import { useParams } from 'react-router';
import { useLoaderData } from 'react-router';

const BookDetails = () => {
    const { id } = useParams();
    const bookId = parseInt(id);
    const data = useLoaderData();
    console.log(data);
    const singleBook = data.find(book => book.bookId === bookId);
    console.log(singleBook);
    const { bookName, category, image, author, rating, tags, totalPages, publisher, review } = singleBook;
    // console.log(id);
    return (
        <div className='flex gap-30 my-20'>
            <div className='w-1/2 bg-gray-100 p-35 unded-xl'>
                <img src={image} alt="" />
            </div>
            <div className='w-1/2'>
                <h1 className='text-4xl font-bold'>{bookName}</h1>
                <p className='my-5 font-semibold'>Published by: {publisher}</p>
                <hr className='my-3  border-gray-200' />
                <p>{author}</p>
                <hr className='my-3  border-gray-200' />
                <p><span className='font-semibold'>Review:</span>{review}</p>
                <div className='flex items-center '>
                    <h4 className='text-md font-bold my-5'>Tags:</h4>
                    <div className='flex justify-center items-center mx-2'>
                        {
                            tags.map(tag => <div className="bg-green-100 text-green-600 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">{tag}</div>)
                        }
                    </div>
                </div>
                <hr className='my-3  border-gray-200' />
                <p>Number of Pages: <span className='font-semibold ml-6'>{totalPages}</span></p>
                <p>Publisher: <span className='font-semibold ml-6'>{publisher}</span></p>
                <p>Rating: <span className='font-semibold ml-6'>{rating}</span></p>
                <div className='my-2'>
                    <button className="btn btn-neutral btn-outline ">Read</button>
                    <button className="btn btn-active btn-accent mx-2">Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;

