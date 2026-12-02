import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";


const Home = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const user_id = searchParams.get("user");
  
  const [user, setUser] = useState<any>(null);

  useEffect(() => {

    if (!user_id) {
      navigate("/login");
      return;
    }

    const fetchUser = async () => {
      try {

        const response = await fetch(`http://localhost:5000/user/${user_id}`);
        const data = await response.json();

        if (!data.success || !response.ok) {
          navigate("/login");
          return; 
        }

        setUser(data.user);
      } catch (err) {
        console.error("Failed to fetch user:", err);
        navigate("/login");
      }
    };

    fetchUser();
  }, [user_id, navigate]);

  if (!user) {
    return <div>Loading...</div>;
  }

  return <div>
   <p> Welcome Back, {user.username}!</p>
   <a href="/login">Logout</a>
  </div>;
};

export default Home;
