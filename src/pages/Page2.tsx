import { useNavigate } from 'react-router-dom';

function Page2() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Page 2</h1>
      <p>This is the second page of our SPA.</p>
      <div className="navigation">
        <button onClick={() => navigate('/page1')} className="nav-button">
          ← Previous Page
        </button>
        <button onClick={() => navigate('/page3')} className="nav-button">
          Next Page →
        </button>
      </div>
    </div>
  );
}

export default Page2;
