import { useState } from 'react'
import Preview from './components/Preview/Preview'
import Search from './components/Search/Search'
//  

function App() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null); // ✅
  const [isLoading, setisLoading] = useState(false); // was useState(true)


  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0f172a] p-6 gap-6">
      <div>
        <Search setisLoading={setisLoading} setData={setData} />
      </div>
      <div>
        <Preview
          avatarUrl={data?.avatar_url}
          name={data?.name}
          login={data?.login}
          bio={data?.bio}
          public_repos={data?.public_repos}
          followers={data?.followers}
          following={data?.following}
          location={data?.location}
          twitter={data?.twitter_username}
          blog={data?.blog}
          email={data?.email}
          html_url={data?.html_url}
          isLoading={isLoading}
          date={data?.created_at?.split("T")[0]}
          
        />
      </div>

    </div>
  )
}

export default App