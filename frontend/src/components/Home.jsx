import { Link } from 'react-router-dom';
import './Home.css';
import Theme from './undraw_tree-swing.svg'

function Home() {
  return (
    <div className='home-container'>
      <div className='home-content'>
        <h1 className='home-title'>
          Discover, Bid and Win.
        </h1>
        <p className='home-subtitle'>
          Your trusted marketplace for unique and rare finds. From vintage
          classics to modern marvels, your next treasure awaits.
        </p>
        <div className='home-buttons'>
          <Link to='/dashboard' className='btn btn-primary'>
            Get Started
          </Link>
          <Link to='/about' className='btn btn-secondary'>
            Learn More
          </Link>
        </div>
      </div>
      <div className='home-illustration'>
        <img src={Theme} alt='Online Auction' />
      </div>
    </div>
  );
}

export default Home;