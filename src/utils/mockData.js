export const mockUser = {
    id: "DXB-CYC-001",
    name: "John Doe",
    email: "user@example.com",
    points: 2450,
    co2Saved: 125.5,
    level: "Eco Warrior",
    joinedDate: "2024-01-15",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&search_term=person,portrait,professional,neutral"
  };
  
  export const activityTypes = [
    { id: "bus", name: "Bus", icon: "Bus", points: 50, co2: 2.5 },
    { id: "metro", name: "Metro", icon: "Train", points: 40, co2: 2.0 },
    { id: "bike", name: "Bicycle", icon: "Bike", points: 60, co2: 3.0 },
    { id: "bags", name: "Reusable Bags", icon: "ShoppingBag", points: 30, co2: 1.5 },
    { id: "cleanup", name: "Neighborhood Cleanup", icon: "Sparkles", points: 100, co2: 5.0 }
  ];
  
  export const recentActivities = [
    { id: 1, type: "bike", date: "2024-01-20T10:30:00", points: 60, co2: 3.0 },
    { id: 2, type: "bags", date: "2024-01-19T14:15:00", points: 30, co2: 1.5 },
    { id: 3, type: "metro", date: "2024-01-19T08:00:00", points: 40, co2: 2.0 },
    { id: 4, type: "cleanup", date: "2024-01-18T16:45:00", points: 100, co2: 5.0 },
    { id: 5, type: "bus", date: "2024-01-17T09:20:00", points: 50, co2: 2.5 },
    { id: 6, type: "bike", date: "2024-01-16T12:00:00", points: 60, co2: 3.0 }
  ];
  
  export const rewards = [
    {
      id: 1,
      name: "Eco Water Bottle",
      description: "Stainless steel reusable water bottle",
      points: 500,
      stock: 25,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop&search_term=water,bottle,stainless,steel"
    },
    {
      id: 2,
      name: "Bamboo Utensil Set",
      description: "Portable bamboo cutlery for on-the-go meals",
      points: 300,
      stock: 40,
      image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop&search_term=bamboo,utensils,cutlery,eco"
    },
    {
      id: 3,
      name: "Plant a Tree Certificate",
      description: "We will plant a tree in your name",
      points: 1000,
      stock: 100,
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=400&fit=crop&search_term=tree,planting,nature,green"
    },
    {
      id: 4,
      name: "Tote Bag Bundle",
      description: "Set of 3 organic cotton tote bags",
      points: 400,
      stock: 30,
      image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop&search_term=tote,bag,cotton,eco"
    },
    {
      id: 5,
      name: "Solar Power Bank",
      description: "Portable solar-powered phone charger",
      points: 800,
      stock: 15,
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop&search_term=solar,power,bank,technology"
    },
    {
      id: 6,
      name: "Reusable Coffee Cup",
      description: "Insulated bamboo fiber coffee cup",
      points: 350,
      stock: 50,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop&search_term=coffee,cup,reusable,bamboo"
    }
  ];
  
  export const leaderboard = [
    { rank: 1, name: "User 1", points: 5200, co2: 260 },
    { rank: 2, name: "John Doe", points: 2450, co2: 125.5 },
    { rank: 3, name: "User 3", points: 2100, co2: 105 },
    { rank: 4, name: "Jane Smith", points: 1950, co2: 97.5 },
    { rank: 5, name: "User 5", points: 1800, co2: 90 },
    { rank: 6, name: "User 6", points: 1650, co2: 82.5 },
    { rank: 7, name: "User 7", points: 1500, co2: 75 },
    { rank: 8, name: "User 8", points: 1350, co2: 67.5 },
    { rank: 9, name: "User 9", points: 1200, co2: 60 },
    { rank: 10, name: "User 10", points: 1100, co2: 55 }
  ];
  
  export const recyclingItems = [
    { id: 1, name: "Plastic Bottle (PET)", points: 10, category: "plastic" },
    { id: 2, name: "Aluminum Can", points: 15, category: "metal" },
    { id: 3, name: "Glass Bottle", points: 12, category: "glass" },
    { id: 4, name: "Cardboard Box", points: 8, category: "paper" },
    { id: 5, name: "Newspaper", points: 5, category: "paper" },
    { id: 6, name: "Plastic Bag", points: 3, category: "plastic" },
    { id: 7, name: "Steel Can", points: 18, category: "metal" },
    { id: 8, name: "Magazine", points: 6, category: "paper" }
  ];
  
  export const binLocations = [
    { id: 1, name: "Dubai Marina Walk", type: "Mixed", status: "online", items: 1250 },
    { id: 2, name: "Burj Khalifa Boulevard", type: "Plastic", status: "online", items: 890 },
    { id: 3, name: "Dubai Mall Metro Station", type: "Mixed", status: "online", items: 2100 },
    { id: 4, name: "JBR Beach Promenade", type: "Glass", status: "maintenance", items: 450 },
    { id: 5, name: "Dubai Knowledge Park", type: "Mixed", status: "online", items: 1680 },
    { id: 6, name: "Al Qudra Cycling Track", type: "Mixed", status: "online", items: 2340 },
    { id: 7, name: "Dubai Creek Harbour", type: "Plastic", status: "online", items: 980 }
  ];
  
  export const announcements = [
    {
      id: 1,
      title: "Dubai Green Marathon 2024",
      description: "Join us for the annual Dubai Green Marathon on March 15th! Participate to earn 500 bonus points and help raise awareness for sustainable mobility.",
      date: "2024-03-15",
      type: "event",
      image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=600&h=400&fit=crop&search_term=marathon,running,dubai,event"
    },
    {
      id: 2,
      title: "New Smart Bin Locations",
      description: "We've added 5 new smart recycling bins across Dubai Marina and JBR. Check the Admin panel for exact locations!",
      date: "2024-01-25",
      type: "news",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&h=400&fit=crop&search_term=recycling,bin,technology,smart"
    },
    {
      id: 3,
      title: "Cycle to Work Week",
      description: "Double points for all cycling activities during Feb 1-7! Encourage your colleagues to join and make a difference.",
      date: "2024-02-01",
      type: "challenge",
      image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&h=400&fit=crop&search_term=bicycle,commute,city,cycle"
    },
    {
      id: 4,
      title: "Partnership with Dubai Metro",
      description: "DUCYCLE partners with Dubai Metro for integrated rewards! Scan your card at metro stations for bonus points.",
      date: "2024-01-20",
      type: "news",
      image: "https://images.unsplash.com/photo-1554072675-66db59dba46f?w=600&h=400&fit=crop&search_term=metro,train,dubai,transportation"
    }
  ];
  
  export const challenges = [
    {
      id: "jan-2024",
      title: "January Eco Warrior Challenge",
      description: "Complete 20 cycling trips and recycle 50 items to become this month's Eco Warrior!",
      startDate: "2024-01-01",
      endDate: "2024-01-31",
      targets: [
        { id: "cycling", name: "Cycling Trips", target: 20, current: 12, unit: "trips", points: 500 },
        { id: "recycling", name: "Items Recycled", target: 50, current: 28, unit: "items", points: 300 }
      ],
      reward: {
        points: 1000,
        badge: "Eco Warrior",
        description: "Exclusive Eco Warrior badge + 1000 bonus points"
      }
    },
    {
      id: "feb-2024",
      title: "February Carbon Crusher",
      description: "Save 100kg of CO₂ this month through sustainable transport choices!",
      startDate: "2024-02-01",
      endDate: "2024-02-29",
      targets: [
        { id: "co2", name: "CO₂ Saved", target: 100, current: 0, unit: "kg", points: 800 }
      ],
      reward: {
        points: 1500,
        badge: "Carbon Crusher",
        description: "Carbon Crusher badge + Tree planting certificate"
      }
    }
  ];