import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { foodAPI } from '../data/spaceFood/foodData';

const SpaceFoodList = () => {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadFoodItems();
  }, []);

  const loadFoodItems = async () => {
    try {
      const data = await foodAPI.getAll();
      setFoodItems(data);
    } catch (err) {
      console.error('Error loading food items:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Удалить этот продукт?')) {
      try {
        await foodAPI.delete(id);
        setFoodItems(foodItems.filter(item => item.id !== id));
      } catch (err) {
        alert('Ошибка при удалении: ' + err.message);
      }
    }
  };

  if (loading) return <div style={{textAlign: 'center', padding: '3rem', color: '#00d2ff'}}>Загрузка...</div>;

  return (
    <div style={{maxWidth: '1400px', margin: '0 auto', padding: '2rem'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1 style={{color: '#00d2ff'}}>🍽️ Космический склад питания</h1>
        <button 
          onClick={() => navigate('/space-food/create')}
          style={{
            background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
            color: 'white',
            border: 'none',
            padding: '0.8rem 1.5rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          + Добавить продукт
        </button>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem'}}>
        {foodItems.map(item => (
          <div key={item.id} style={{
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '15px',
            overflow: 'hidden',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <img 
              src={item.image} 
              alt={item.name}
              style={{width: '100%', height: '200px', objectFit: 'cover'}}
            />
            
            <div style={{padding: '1.5rem'}}>
              <h3 style={{margin: '0 0 0.5rem 0', color: '#fff'}}>{item.name}</h3>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                <span style={{color: '#ccc'}}>{item.category}</span>
                <span style={{color: '#00d2ff', fontWeight: 'bold'}}>{item.calories} ккал</span>
              </div>
              
              <p style={{color: '#ccc', fontSize: '0.9rem', marginBottom: '1rem'}}>
                {item.description}
              </p>
              
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem'}}>
                <div>
                  <div style={{color: '#888', fontSize: '0.8rem'}}>Вес</div>
                  <div style={{color: '#fff'}}>{item.weight} г</div>
                </div>
                <div>
                  <div style={{color: '#888', fontSize: '0.8rem'}}>Количество</div>
                  <div style={{color: '#fff', fontWeight: 'bold'}}>{item.quantity} шт</div>
                </div>
              </div>
              
              <div style={{display: 'flex', gap: '0.5rem'}}>
                <button 
                  onClick={() => navigate(`/space-food/${item.id}`)}
                  style={buttonStyle('#10b981')}
                >
                  👁️ Просмотр
                </button>
                <button 
                  onClick={() => navigate(`/space-food/edit/${item.id}`)}
                  style={buttonStyle('#3b82f6')}
                >
                  ✏️ Редактировать
                </button>
                <button 
                  onClick={() => handleDelete(item.id)}
                  style={buttonStyle('#ef4444')}
                >
                  🗑️ Удалить
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const buttonStyle = (color) => ({
  flex: 1,
  background: color,
  color: 'white',
  border: 'none',
  padding: '0.5rem',
  borderRadius: '5px',
  cursor: 'pointer',
  fontSize: '0.8rem'
});

export default SpaceFoodList;