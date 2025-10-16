import { useNavigate } from 'react-router-dom';

function Page3() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Page 3</h1>
      <p>This is the third page of our SPA.</p>
      <div className="navigation">
        <button onClick={() => navigate('/page2')} className="nav-button">
          ← Previous Page
        </button>
      </div>
    </div>
  );
}

export default Page3;
