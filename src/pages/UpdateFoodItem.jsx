// Создай файл src/pages/UpdateFoodItem.jsx с этим кодом:
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { foodAPI } from '../data/spaceFood/foodData';

const UpdateFoodItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: 'Breakfast',
    calories: '',
    weight: '',
    quantity: '',
    expirationDate: '',
    description: '',
    image: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFoodItem();
  }, [id]);

  const loadFoodItem = async () => {
    try {
      const data = await foodAPI.getById(id);
      setFormData(data);
    } catch (err) {
      console.error('Error loading food item:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await foodAPI.update(id, formData);
      navigate('/space-food');
    } catch (err) {
      alert('Ошибка при обновлении: ' + err.message);
    }
  };

  if (loading) return <div style={{textAlign: 'center', padding: '3rem', color: '#00d2ff'}}>Загрузка...</div>;

  return (
    <div style={{maxWidth: '600px', margin: '2rem auto', padding: '0 2rem'}}>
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
        <h1 style={{color: '#00d2ff', marginBottom: '1.5rem'}}>✏️ Редактировать продукт</h1>
        
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: '1rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Название</label>
            <input 
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
          
          <div style={{marginBottom: '1rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Категория</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="Breakfast">Завтрак</option>
              <option value="Main Course">Основное блюдо</option>
              <option value="Dessert">Десерт</option>
              <option value="Beverage">Напиток</option>
              <option value="Snack">Закуска</option>
            </select>
          </div>
          
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Калории</label>
              <input 
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Вес (г)</label>
              <input 
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>
          </div>
          
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Количество</label>
              <input 
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Срок годности</label>
              <input 
                type="date"
                name="expirationDate"
                value={formData.expirationDate}
                onChange={handleChange}
                required
                style={inputStyle}
              />
            </div>
          </div>
          
          <div style={{marginBottom: '1rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>URL картинки</label>
            <input 
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
          
          <div style={{marginBottom: '1.5rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Описание</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              style={{...inputStyle, resize: 'vertical'}}
            />
          </div>
          
          <button 
            type="submit"
            style={{
              width: '100%',
              background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)',
              color: 'white',
              border: 'none',
              padding: '1rem',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            Сохранить изменения
          </button>
        </form>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '0.8rem',
  borderRadius: '8px',
  border: '1px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.1)',
  color: 'white'
};

export default UpdateFoodItem;