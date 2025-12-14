// КОПИРУЙ ЭТОТ КОД В foodData.js
export let spaceFoodItems = [
  {
    id: 1,
    name: "Freeze-dried Ice Cream",
    category: "Dessert",
    calories: 150,
    weight: 50,
    quantity: 25,
    expirationDate: "2025-12-31",
    description: "Сублимированное мороженое для космонавтов",
    status: "available",
    image: "https://static.insales-cdn.com/images/products/1/5437/451114301/large_Salutem-Ice-cream-2.jpg"
  },
  {
    id: 2,
    name: "Thermostabilized Beef Stew",
    category: "Main Course",
    calories: 320,
    weight: 120,
    quantity: 15,
    expirationDate: "2026-03-15",
    description: "Термостабилизированное тушеное мясо в вакуумной упаковке",
    status: "available",
    image: "https://bpldcassets.blob.core.windows.net/derivatives/images/commonwealth:zk51wt97b/image_access_800.jpg"
  },
  {
    id: 3,
    name: "Space Coffee",
    category: "Beverage",
    calories: 5,
    weight: 30,
    quantity: 3,
    expirationDate: "2025-10-20",
    description: "Специальный кофе в порошке для невесомости",
    status: "low",
    image: "https://www.cnet.com/a/img/resize/832333d1fbf93c247e425f7dd6170b476a27cb2b/hub/2014/06/15/02dcaa5c-37fa-40bb-af84-345a08b84051/isspresso.jpg?auto=webp&fit=crop&height=900&width=1200"
  },
  {
    id: 4,
    name: "Rehydratable Scrambled Eggs",
    category: "Breakfast",
    calories: 180,
    weight: 80,
    quantity: 0,
    expirationDate: "2025-09-10",
    description: "Яичница-болтунья для восстановления водой",
    status: "out-of-stock",
    image: "https://www.beprepared.com/cdn/shop/products/scrambled-eggs_85c73174-675c-41fa-b8d7-71c9acc90464.jpg?v=1616704525&width=1920"
  }
];

export const foodAPI = {
  getAll: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...spaceFoodItems]), 500);
    });
  },
  
  getById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const item = spaceFoodItems.find(food => food.id === parseInt(id));
        if (item) {
          resolve({...item});
        } else {
          reject(new Error("Food item not found"));
        }
      }, 300);
    });
  },
  
  create: (newItem) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const id = Math.max(...spaceFoodItems.map(f => f.id)) + 1;
        const itemWithId = { 
          ...newItem, 
          id, 
          status: newItem.quantity > 10 ? "available" : newItem.quantity > 0 ? "low" : "out-of-stock" 
        };
        spaceFoodItems.push(itemWithId);
        resolve(itemWithId);
      }, 400);
    });
  },
  
  update: (id, updatedItem) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = spaceFoodItems.findIndex(food => food.id === parseInt(id));
        if (index !== -1) {
          const status = updatedItem.quantity > 10 ? "available" : updatedItem.quantity > 0 ? "low" : "out-of-stock";
          spaceFoodItems[index] = { ...updatedItem, id: parseInt(id), status };
          resolve(spaceFoodItems[index]);
        } else {
          reject(new Error("Food item not found"));
        }
      }, 400);
    });
  },
  
  delete: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const initialLength = spaceFoodItems.length;
        spaceFoodItems = spaceFoodItems.filter(food => food.id !== parseInt(id));
        if (spaceFoodItems.length < initialLength) {
          resolve({ success: true });
        } else {
          reject(new Error("Food item not found"));
        }
      }, 300);
    });
  }
};