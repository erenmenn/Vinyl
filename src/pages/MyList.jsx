import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { clickService } from '../services/clickService';
import '../styles/pages.css';

function MyList() {
  const [clickHistory, setClickHistory] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [history, recs] = await Promise.all([
          clickService.getClickHistory(20),
          clickService.getClickRecommendations(10)
        ]);

        setClickHistory(history.data.clicks.map(c => c.movie));
        setRecommendations(recs.data.recommendations);
      } catch (error) {
        console.error('Error fetching my list:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="my-list-page">
      <Navbar />
      <div className="my-list-content">
        <h1>My List</h1>
        {clickHistory.length > 0 && (
          <MovieRow title="Recently Clicked" movies={clickHistory} />
        )}
        {recommendations.length > 0 && (
          <MovieRow title="Recommended For You" movies={recommendations} />
        )}
        {clickHistory.length === 0 && recommendations.length === 0 && (
          <div className="empty-list">
            <p>Your list is empty. Start exploring movies!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyList;
