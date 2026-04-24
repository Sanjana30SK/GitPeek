import React, { useState } from "react"
function Search({ setData, setisLoading }) {
    const [user, setUser] = useState("Sanjana")
    const handleClick = async () => {
        setisLoading(true);
        const data = await fetch(`https://api.github.com/users/${user}`);
        const userData = await data.json();
        setData(userData);
        setisLoading(false);
    }
    // useEffect(() => {
    //     handleClick();
    // }, [])
    return (
        <div className="flex bg-gray-700 p-3 gap-3 rounded-md shadow-lg w-full">

            <div className="flex items-center gap-3">
                <span className="text-white">
                    <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" />
                    </svg>
                </span>



                <input
                    value={user} onChange={(e) => setUser(e.target.value)}
                    className="bg-transparent outline-none text-white"
                    type="text"
                    placeholder="Search GitHub user..."
                />
            </div>

            <div>
                <button
                    onClick={handleClick}
                    className="bg-blue-600 text-white px-3 py-2 rounded-lg shadow-md">
                    Search
                </button>
            </div>

        </div>
    )
}
export default Search