import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Змінюємо імпорт: витягуємо конкретні функції
import { getAuthors, getPostsByAuthorId } from '../../services/blogService';

export const AuthorsComponent = () => {
  const [authors, setAuthors] = useState([]);
  const [selectedAuthorPosts, setSelectedAuthorPosts] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        // Викликаємо функцію напряму, без blogService.
        const data = await getAuthors();
        setAuthors(data);
      } catch (error) {
        console.error("Помилка завантаження авторів:", error);
      }
    };
    fetchAuthors();
  }, []);

  const handleShowPosts = async (authorId) => {
    try {
      // Викликаємо функцію напряму
      const posts = await getPostsByAuthorId(authorId);
      setSelectedAuthorPosts(prev => ({ ...prev, [authorId]: posts }));
    } catch (error) {
      console.error("Помилка завантаження статей:", error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Автори</h1>
      {authors.map(author => (
        <div key={author.id} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <h3>{author.name}</h3>
          <button onClick={() => handleShowPosts(author.id)}>Показати статті</button>
          
          {selectedAuthorPosts[author.id] && (
            <ul style={{ marginTop: '10px' }}>
              {selectedAuthorPosts[author.id].map(post => (
                <li key={post.id} style={{ marginBottom: '5px' }}>
                  {post.title} 
                  <button onClick={() => navigate(`/posts/${post.id}`)} style={{ marginLeft: '10px' }}>
                    Open
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};