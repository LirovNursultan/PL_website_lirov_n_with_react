import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { foodAPI } from '../data/spaceFood/foodData';

const CreateFoodItem = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: 'Breakfast',
    calories: '',
    weight: '',
    quantity: '',
    expirationDate: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await foodAPI.create(formData);
      navigate('/space-food');
    } catch (err) {
      alert('Ошибка при создании: ' + err.message);
    }
  };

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
        <h1 style={{color: '#00d2ff', marginBottom: '1.5rem'}}>➕ Добавить новый продукт</h1>
        
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: '1rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Название</label>
            <input 
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
            />
          </div>
          
          <div style={{marginBottom: '1rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Категория</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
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
          
          <div style={{marginBottom: '1.5rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', color: '#00d2ff'}}>Описание</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="3"
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white'
              }}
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
            Создать продукт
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

export default CreateFoodItem;