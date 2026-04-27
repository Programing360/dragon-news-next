import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideLayout = () => {
    return (
        <div className='space-y-3'>
            <button className='btn border-blue-300 text-blue-500'><FaGoogle></FaGoogle>Login with Google</button>
            <button className='btn'><FaGithub></FaGithub> Login with Github</button>
        </div>
    );
};

export default RightSideLayout;