// Mock data storage
let events = [
  {
    id: 1,
    title: 'React Workshop',
    description: 'Learn React basics',
    date: '2026-03-15',
    time: '10:00',
    location: 'Tech Hub',
    capacity: 30,
    image_url: 'https://via.placeholder.com/300'
  }
];

let users = {};
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

export const authAPI = {
  register: (data) => {
    return new Promise((resolve) => {
      users[data.email] = data;
      localStorage.setItem('user', JSON.stringify({ email: data.email, name: data.name }));
      currentUser = { email: data.email, name: data.name };
      resolve({ data: { token: 'mock-token-' + Date.now() } });
    });
  },
  login: (data) => {
    return new Promise((resolve, reject) => {
      if (users[data.email]) {
        currentUser = { email: data.email, name: users[data.email].name };
        localStorage.setItem('user', JSON.stringify(currentUser));
        resolve({ data: { token: 'mock-token-' + Date.now() } });
      } else {
        reject({ response: { status: 401, data: { message: 'Invalid credentials' } } });
      }
    });
  }
};

export const eventsAPI = {
  getAll: () => {
    return new Promise((resolve) => {
      resolve({ data: events });
    });
  },
  getById: (id) => {
    return new Promise((resolve) => {
      resolve({ data: events.find(e => e.id === id) });
    });
  },
  create: (data) => {
    return new Promise((resolve) => {
      const newEvent = {
        id: Math.max(...events.map(e => e.id), 0) + 1,
        ...data,
        organizer: currentUser?.email
      };
      events.push(newEvent);
      resolve({ data: newEvent });
    });
  },
  update: (id, data) => {
    return new Promise((resolve) => {
      const index = events.findIndex(e => e.id === id);
      if (index !== -1) {
        events[index] = { ...events[index], ...data };
        resolve({ data: events[index] });
      }
    });
  },
  delete: (id) => {
    return new Promise((resolve) => {
      events = events.filter(e => e.id !== id);
      resolve({ data: { success: true } });
    });
  },
  register: (id) => {
    return new Promise((resolve) => {
      resolve({ data: { success: true } });
    });
  },
  unregister: (id) => {
    return new Promise((resolve) => {
      resolve({ data: { success: true } });
    });
  },
  getMyEvents: () => {
    return new Promise((resolve) => {
      resolve({ data: [] });
    });
  },
  getMyOrganizedEvents: () => {
    return new Promise((resolve) => {
      const organized = events.filter(e => e.organizer === currentUser?.email);
      resolve({ data: organized });
    });
  },
  getRegistrations: (id) => {
    return new Promise((resolve) => {
      resolve({ data: [] });
    });
  }
};

export default { authAPI, eventsAPI };
