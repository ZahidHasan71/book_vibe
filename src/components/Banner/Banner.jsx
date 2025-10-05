import React from 'react';
import BookImg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='flex justify-between items-center gap-10 p-15 bg-gray-100 rounded-xl'>
            <div>
                <h1 className='text-6xl font-bold'>Books to freshen up your bookshelf</h1>
                <button className='btn btn-primary mt-7'>View The List</button>
            </div>
            <div>
                <img src={BookImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;