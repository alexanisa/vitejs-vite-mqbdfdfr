// Типизировать константы и функцию

const roles = ['admin', 'developer', 'user'];

const formData = {
  id: 1,
  name: 'Андрей',
  email: 'andrew@mail.ru',
  age: 40,
  role: 'developer',
  isActive: true,
};

const formDataSecond = {
  id: 2,
  name: 'Андрей',
  age: null,
  role: 'developer',
  isActive: true,
};

// id передавать нельзя

async function updateUser1(userId, payload) {
  try {
    const response = await fetch(`https://stackblitz.com/user/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data = await response.json();

    return data;
  } catch (e) {
    return null;
  }
}
