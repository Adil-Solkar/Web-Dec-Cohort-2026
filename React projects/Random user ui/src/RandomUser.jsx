const RandomUser = ({ userData }) => {
  const { dob, email, gender, name, phone, picture } = userData;
  return (
    <div className="card-container">
        <div className="pic-container">
            <img src={picture.large} alt="" />
        </div>
        <div className="details">
            <p>Name: {name.title} {name.first} {name.last}</p>
            <p>Gender: {gender}</p>
            <p>DOB: {dob.date}</p>
            <p>phone: {phone}</p>
            <p>email: {email}</p>
        </div>
    </div>
  );
};

export default RandomUser;
