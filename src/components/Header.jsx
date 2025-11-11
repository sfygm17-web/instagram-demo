import menu from "../assets/menu.svg";
import add from "../assets/add.svg";
import lock from "../assets/lock.svg";

export default function Header() {
  return (
    <>
      <div className="logo">
        <span><img src={lock} alt="l" width="22" height="22" /></span>
        <span>Name</span>
        <div className="logo-div">
          <span><img src={add} alt="Add" width="30" height="30" /></span>
          <span><img src={menu} alt="Add" width="30" height="30" /></span>
        </div>
      </div>

      <div className="profile-section">
        <div className="profile-img"></div>

        <div className="profile-info">
          <p className="profile-name">Name</p>
          <div className="follow-section">
            <div>
              <p className="count">36</p>
              <p className="label">Posts</p>
            </div>
            <div>
              <p className="count">120</p>
              <p className="label">Followers</p>
            </div>
            <div>
              <p className="count">98</p>
              <p className="label">Following</p>
            </div>
          </div>
        </div>
      </div>

      <div className="button-group">
        <button>Edit Profile</button>
        <button>Share Profile</button>
      </div>
    </>
  );
}

