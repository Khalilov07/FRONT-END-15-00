import React from 'react';
import { useParams } from 'react-router-dom';

const SingelPage = () => {

    const params = useParams()

    console.log(params)

    return (
        <div>
            id Course: {params.id}
        </div>
    );
};

export default SingelPage;