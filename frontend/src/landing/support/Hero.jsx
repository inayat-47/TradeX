import React from 'react'
import { useState } from 'react'

function Hero() {
    const [search, setSearch] = useState("");

    function handleSearch(e) {
        if(e.key == "Enter") {
            setSearch("");
            console.log("search");
        }
    }

    return (
        <div style={{ backgroundColor: "#f6f6f6" }}>
            <div className="container pb-8">
                <div className='d-flex justify-content-between align-items-center py-6'>
                    <h1 className='fg-4'>Support Portal</h1>
                    <button className='theme-primary btn-solid btn-styled h-50'>My tickets</button>
                </div>
                <input
                    type="search"
                    placeholder='Eg: How do I open my account, How do i activate F&O...'
                    className='form-ghost bg-white p-4 border rounded border-secondary'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={handleSearch}
                />
            </div>
        </div>
    );
}

export default Hero;