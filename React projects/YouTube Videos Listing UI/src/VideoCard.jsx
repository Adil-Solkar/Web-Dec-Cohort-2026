const VideoCard = (props) => {
  const { channelTitle, thumbnails, publishedAt, title } = props.videoData.items.snippet;
  const { viewCount } = props.videoData.items.statistics;

  const videoUploadDate = new Date(publishedAt);
  const currentDate = new Date();
  let finalDate

  const diffInMs = videoUploadDate - currentDate;
  const diffInDays = Math.round(diffInMs / (1000 * 60 * 60 * 24));

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (Math.abs(diffInDays) > 365) {
    const diffInYears = Math.round(diffInDays / 365);
    finalDate = rtf.format(diffInYears, "year");
  } else {
    finalDate = rtf.format(diffInDays, "day");
  }

  return (
    <div className="video-card-container">
      <img className="thumbnail" src={thumbnails.high.url} />

      <div className="video-details">
        <div>
          <img
            className="profile-img"
            src="https://yt3.googleusercontent.com/arHIKjc6JTqF_b4QJKPHhQC_Jr8q0XfI7LEpJ0-VuiI0ZRz9xFNz94TWl4CLOcozLx-iAhV_=s160-c-k-c0x00ffffff-no-rj"
          />
        </div>

        <div>
          <h2>{title}</h2>
          <h3>{channelTitle}</h3>
          <p>{finalDate}</p>
          <span>Views - {viewCount}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
