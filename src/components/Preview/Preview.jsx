function Preview({
  avatarUrl,
  name,
  login,
  public_repos,
  followers,
  following,
  location,
  blog,
  twitter,
  email,
  isLoading,
  date,
  bio,
   html_url
}) {
  if (isLoading) return <div className="text-white">Loading...</div>;
  if (!login || !html_url ) return null;

  return (
    <div className="w-full max-w-3xl bg-gray-800 p-6 rounded-lg text-white mt-6">

      {/* USER TOP */}
      <div className="flex gap-6 items-center">

        {/* AVATAR */}
       <a 
  href={html_url} 
  target="_blank" 
  rel="noopener noreferrer"
>
  <img
    className="w-20 h-20 rounded-full cursor-pointer"
    src={avatarUrl}
    alt="profile"
  />
</a>

        {/* NAME */}
        <div>
          <h1 className="text-lg font-bold">{name || "No Name"}</h1>
        <a 
  href={html_url} 
  target="_blank" 
  rel="noopener noreferrer"
  className="text-blue-400 hover:underline"
>
  {login}
</a>
          <p className="text-sm text-gray-400">Joined at {date}</p>
        </div>

      </div>

      {/* BIO */}
      <p className="mt-6 text-gray-300">{bio || "No bio available"}</p>

      {/* STATS */}
      <div className="mt-6 bg-gray-900 p-4 rounded-md flex justify-between text-center">
        <div>
          <p className="text-gray-400 text-sm">Repos</p>
          <p className="font-bold">{public_repos}</p>
        </div>
        <div>
          <p className="text-gray-400 text-sm">Following</p>
          <p className="font-bold">{following}</p>
        </div>
        <div>
          <p className="text-gray-400 text-sm">Followers</p>
          <p className="font-bold">{followers}</p>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid grid-cols-2 gap-4 mt-6 text-sm text-gray-300">

        {/* LOCATION */}
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-400" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
          </svg>
          <span>{location || "Not found"}</span>
        </div>

        {/* TWITTER */}
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-400" fill="currentColor">
            <path d="M22 5.8c-.8.4-1.6.6-2.5.8.9-.6 1.5-1.4 1.8-2.4-.8.5-1.8.9-2.8 1.1A4.48 4.48 0 0015.5 4c-2.5 0-4.5 2-4.5 4.5 0 .4 0 .7.1 1C7.7 9.3 4.7 7.7 2.7 5.2c-.4.7-.6 1.4-.6 2.2 0 1.6.8 3 2.1 3.8-.7 0-1.3-.2-1.9-.5v.1c0 2.2 1.5 4 3.6 4.4-.4.1-.8.2-1.2.2-.3 0-.6 0-.9-.1.6 1.9 2.4 3.3 4.5 3.3A9 9 0 012 19.5c2 1.3 4.3 2 6.8 2 8.1 0 12.5-6.7 12.5-12.5v-.6c.9-.6 1.6-1.4 2.2-2.2z"/>
          </svg>
          <span>{twitter || "Not found"}</span>
        </div>

        {/* BLOG */}
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-400" fill="currentColor">
            <path d="M3.9 12a5 5 0 017.1 0l1 1a5 5 0 01-7.1 7.1l-1-1a5 5 0 010-7.1zm6.2-6.2a5 5 0 017.1 0l1 1a5 5 0 01-7.1 7.1l-1-1a5 5 0 010-7.1z"/>
          </svg>
          <span>{blog || "Not found"}</span>
        </div>

        {/* EMAIL */}
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-400" fill="currentColor">
            <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          <span>{email || "Not found"}</span>
        </div>

      </div>

    </div>
  );
}

export default Preview;