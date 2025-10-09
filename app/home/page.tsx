"use client"
import { 
  FaHome, 
  FaVideo, 
  FaFilm, 
  FaList, 
  FaTicketAlt, 
  FaUserCircle 
} from 'react-icons/fa';
import './styles.css';

const Sidebar = () => (
  <aside className="sidebar">
    <FaHome className="icon" title="Home" />
    <FaVideo className="icon" title="Videos" />
    <FaFilm className="icon" title="Movies" />
    <FaList className="icon" title="My List" />
    <FaTicketAlt className="icon" title="Latest" />
  </aside>
);

const TopBar = () => (
  <header className="topbar">
    <nav className="nav-links">
      <a href="/">Home</a>
      <a href="/videos">Videos</a>
      <a href="/categories">Categories</a>
      <a href="/new">New Releases</a>
    </nav>
    <div className="nav-actions">
      <button className="subscribe-btn">Subscribe</button>
      <FaUserCircle className="avatar" title="User Profile" />
    </div>
  </header>
);

const VideoCard = ({ title, thumbnail }: {[x: string]:string}) => (
  <div className="video-card">
    <img src={thumbnail} alt={title} />
    <h3>{title}</h3>
  </div>
);

const MainPage = () => {

  const videos = [
    { title: 'Adventure Time', thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Deep Space',   thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Comedy Hour',   thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Horror Nights', thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Adventure Time 2', thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Deep Space 2',   thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Comedy Hour 2',   thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    { title: 'Horror Nights 2', thumbnail: 'https://dbga.riivet.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBGQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--f751af81167659740d44c236dada632f2d3b6022/3d936816ca681ad873c92da1485f6ca1.png?size=1280x720' },
    // add more items or fetch from API
  ];

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <section className="videos-grid" >
          {videos.map((v, i) => (
            <VideoCard key={`v${i}`} {...v} />
          ))}
        </section>
      </div>
    </div>
  );
};

export default MainPage;
