const STORAGE_KEYS = {
    USER: 'eco_rewards_user',
    ACTIVITIES: 'eco_rewards_activities',
    POINTS: 'eco_rewards_points'
  };
  
  export const storage = {
    getUser: () => {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : null;
    },
    setUser: (user) => {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    },
    getActivities: () => {
      const data = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
      return data ? JSON.parse(data) : [];
    },
    addActivity: (activity) => {
      const activities = storage.getActivities();
      activities.unshift(activity);
      localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
    },
    getPoints: () => {
      const points = localStorage.getItem(STORAGE_KEYS.POINTS);
      return points ? parseInt(points) : 0;
    },
    addPoints: (points) => {
      const current = storage.getPoints();
      localStorage.setItem(STORAGE_KEYS.POINTS, (current + points).toString());
    },
    deductPoints: (points) => {
      const current = storage.getPoints();
      localStorage.setItem(STORAGE_KEYS.POINTS, Math.max(0, current - points).toString());
    }
  };
  