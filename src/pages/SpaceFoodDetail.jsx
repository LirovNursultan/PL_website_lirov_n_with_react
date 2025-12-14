import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { foodAPI } from '../data/spaceFood/foodData';

const SpaceFoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [foodItem, setFoodItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFoodItem();
  }, [id]);

  const loadFoodItem = async () => {
    try {
      const data = await foodAPI.getById(id);
      setFoodItem(data);
    } catch (err) {
      console.error('Error loading food item:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Удалить этот продукт?')) {
      try {
        await foodAPI.delete(id);
        navigate('/space-food');
      } catch (err) {
        alert('Ошибка: ' + err.message);
      }
    }
  };

  if (loading) return <div style={{textAlign: 'center', padding: '3rem', color: '#00d2ff'}}>Загрузка...</div>;
  if (!foodItem) return <div>Продукт не найден</div>;

  return (
    <div style={{maxWidth: '1000px', margin: '2rem auto', padding: '0 2rem'}}>
      <button 
        onClick={() => navigate('/space-food')}
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          color: 'white',
          border: 'none',
          padding: '0.8rem 1.5rem',
          borderRadius: '10px',
          cursor: 'pointer',
          marginBottom: '2rem'
        }}
      >
        ← Назад
      </button>
      
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '2rem',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem'}}>
          <div>
            <img 
              src={foodItem.image} 
              alt={foodItem.name}
              style={{width: '100%', height: '300px', objectFit: 'cover', borderRadius: '15px'}}
            />
          </div>
          
          <div>
            <h1 style={{color: '#00d2ff', marginBottom: '1.5rem'}}>{foodItem.name}</h1>
            
            <p style={{color: '#ccc', lineHeight: '1.6', marginBottom: '2rem'}}>
              {foodItem.description}
            </p>
            
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem'}}>
              <div style={{background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px'}}>
                <div style={{color: '#888'}}>Категория</div>
                <div style={{color: '#fff'}}>{foodItem.category}</div>
              </div>
              
              <div style={{background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px'}}>
                <div style={{color: '#888'}}>Калории</div>
                <div style={{color: '#fff'}}>{foodItem.calories} ккал</div>
              </div>
              
              <div style={{background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px'}}>
                <div style={{color: '#888'}}>Вес</div>
                <div style={{color: '#fff'}}>{foodItem.weight} г</div>
              </div>
              
              <div style={{background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px'}}>
                <div style={{color: '#888'}}>Количество</div>
                <div style={{color: '#fff'}}>{foodItem.quantity} шт</div>
              </div>
            </div>
            
            <div style={{display: 'flex', gap: '1rem'}}>
              <button 
                onClick={() => navigate(`/space-food/edit/${id}`)}
                style={{
                  flex: 1,
                  background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
                  color: 'white',
                  border: 'none',
                  padding: '0.8rem',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                ✏️ Редактировать
              </button>
              <button 
                onClick={handleDelete}
                style={{
                  flex: 1,
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '0.8rem',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                🗑️ Удалить
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpaceFoodDetail;