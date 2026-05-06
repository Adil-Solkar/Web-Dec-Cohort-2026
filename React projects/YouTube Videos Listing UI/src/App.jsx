import { useEffect, useState } from "react"
import VideoCard from "./VideoCard"

const App = () => {
  const [videosData, setVideosData] = useState(null)

  useEffect(() => {
    async function getVideosData() {
      const response = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos?page=1&limit=10&query=javascript&sortBy=keep%2520one%253A%2520mostLiked%2520%257C%2520mostViewed%2520%257C%2520latest%2520%257C%2520oldest');
      const data = await response.json();
      setVideosData(data?.data?.data)
    }

    getVideosData()
  }, [])

  if(!videosData){
    return <h1>Loading.....</h1>
  }
  
  const videoCards = videosData.map(videoData => <VideoCard videoData={videoData}/>)

  return (
    <div className="container">
      {videoCards}
      {/* <VideoCard videoData={videosData[0]}/> */}
    </div>
  )
}

export default App