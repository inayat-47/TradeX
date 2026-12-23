import React from 'react'

function UniverseComponent({ imgURL, imgDescription, imgContent }) {
    return (
        <div className='col-12 sm:col-6 lg:col-4 p-12'>
            <div className='d-flex justify-content-center my-6'>
                <img src={imgURL} alt={imgDescription} width="75%" />
            </div>
            <p className='fs-xs text-bottom'>{imgContent}</p>
        </div>
    );
}

export default UniverseComponent;