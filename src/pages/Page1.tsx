import { useNavigate } from 'react-router-dom';

function Page1() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Page 1</h1>
      <p>This is the first page of our SPA.</p>
      <div className="navigation">
        <button onClick={() => navigate('/page2')} className="nav-button">
          Next Page →
        </button>
      </div>
    </div>
  );
}

export default Page1;
