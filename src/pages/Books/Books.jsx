// import React, { useEffect } from 'react';

import { Suspense } from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
    // const [allBooks, setAllBooks] = useEffect([]);
    // useEffect(() => {
    //     fetch("booksData.json")
    //         .then(res => res.json())
    //         .then(data => {
    //             setAllBooks(data)
    //         })
    // })
    // const booksPromise = fetch('./public/booksData.json')
    //     .then(res => res.json())


    return (
        <div>
            <h1 className='text-3xl font-bold text-center p-6'>Books</h1>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 my-5 mx-auto w-full max-w-screen-xl justify-items-center'>
                <Suspense fallback={<span>Loading...</span>}>
                    {
                        data.map(singleBook => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                    }
                </Suspense>
            </div>
        </div>
    );
};

export default Books;