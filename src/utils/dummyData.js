const restaurantCatalog = [
  {
    name: 'Napoli Stone Oven',
    category: 'Pizza',
    cuisine: 'Italian, Fast Food',
    rating: 4.8,
    deliveryTime: '22-30 min',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&auto=format&fit=crop',
    isPopular: true,
    items: [
      { name: 'Garlic Breadsticks', course: 'Starters', isVeg: true, price: 5.49, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop' },
      { name: 'Cheesy Jalapeno Bites', course: 'Starters', isVeg: true, price: 6.29, image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a7f?w=500&auto=format&fit=crop' },
      { name: 'Margherita Pizza', course: 'Main Course', isVeg: true, price: 12.99, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop' },
      { name: 'Farmhouse Pizza', course: 'Main Course', isVeg: true, price: 14.49, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop' },
      { name: 'Chicken Pepperoni Pizza', course: 'Main Course', isVeg: false, price: 15.99, image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=500&auto=format&fit=crop' },
      { name: 'Tiramisu Cup', course: 'Desserts', isVeg: true, price: 4.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop' },
      { name: 'Hazelnut Cold Coffee', course: 'Beverages', isVeg: true, price: 3.99, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop' },
      { name: 'Lemon Iced Tea', course: 'Beverages', isVeg: true, price: 2.99, image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Burger Barn',
    category: 'Burgers',
    cuisine: 'American, Street Food',
    rating: 4.5,
    deliveryTime: '18-26 min',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop',
    isPopular: true,
    items: [
      { name: 'Loaded Fries', course: 'Starters', isVeg: true, price: 5.79, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&auto=format&fit=crop' },
      { name: 'Onion Rings', course: 'Starters', isVeg: true, price: 4.99, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&auto=format&fit=crop' },
      { name: 'Classic Veg Burger', course: 'Main Course', isVeg: true, price: 7.99, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&auto=format&fit=crop' },
      { name: 'Zinger Chicken Burger', course: 'Main Course', isVeg: false, price: 9.79, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop' },
      { name: 'Smoky BBQ Burger', course: 'Main Course', isVeg: false, price: 10.49, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop' },
      { name: 'Choco Lava Slice', course: 'Desserts', isVeg: true, price: 4.49, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop' },
      { name: 'Virgin Mojito', course: 'Beverages', isVeg: true, price: 3.29, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop' },
      { name: 'Caramel Shake', course: 'Beverages', isVeg: true, price: 4.79, image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Royal Spice Biryani',
    category: 'Biryani',
    cuisine: 'Indian, Mughlai',
    rating: 4.9,
    deliveryTime: '30-38 min',
    image: 'https://images.unsplash.com/photo-1617692855027-33b14f061079?w=900&auto=format&fit=crop',
    isPopular: true,
    items: [
      { name: 'Chicken 65', course: 'Starters', isVeg: false, price: 8.99, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&auto=format&fit=crop' },
      { name: 'Paneer Tikka', course: 'Starters', isVeg: true, price: 7.99, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&auto=format&fit=crop' },
      { name: 'Hyderabadi Chicken Biryani', course: 'Main Course', isVeg: false, price: 15.99, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&auto=format&fit=crop' },
      { name: 'Mutton Dum Biryani', course: 'Main Course', isVeg: false, price: 17.99, image: 'https://images.unsplash.com/photo-1701579231373-0e6c2a0f8cb3?w=500&auto=format&fit=crop' },
      { name: 'Veg Handi Biryani', course: 'Main Course', isVeg: true, price: 13.49, image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500&auto=format&fit=crop' },
      { name: 'Gulab Jamun', course: 'Desserts', isVeg: true, price: 3.99, image: 'https://images.unsplash.com/photo-1611293388250-580b08c4a145?w=500&auto=format&fit=crop' },
      { name: 'Masala Chaas', course: 'Beverages', isVeg: true, price: 2.49, image: 'https://images.unsplash.com/photo-1619994403073-2cec5e1a04a7?w=500&auto=format&fit=crop' },
      { name: 'Fresh Lime Soda', course: 'Beverages', isVeg: true, price: 2.99, image: 'https://images.unsplash.com/photo-1523371054106-bbf80586c38c?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Sweet Spoon Cafe',
    category: 'Desserts',
    cuisine: 'Desserts, Bakery',
    rating: 4.9,
    deliveryTime: '19-27 min',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&auto=format&fit=crop',
    isPopular: true,
    items: [
      { name: 'Choco Chip Pancakes', course: 'Starters', isVeg: true, price: 6.99, image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500&auto=format&fit=crop' },
      { name: 'Mini Donut Box', course: 'Starters', isVeg: true, price: 5.99, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop' },
      { name: 'Belgian Waffle', course: 'Main Course', isVeg: true, price: 8.49, image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=500&auto=format&fit=crop' },
      { name: 'Nutella Crepe', course: 'Main Course', isVeg: true, price: 7.99, image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&auto=format&fit=crop' },
      { name: 'Blueberry Cheesecake', course: 'Desserts', isVeg: true, price: 7.29, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop' },
      { name: 'Chocolate Brownie Sundae', course: 'Desserts', isVeg: true, price: 7.49, image: 'https://images.unsplash.com/photo-1617305855058-336d24456869?w=500&auto=format&fit=crop' },
      { name: 'Strawberry Smoothie', course: 'Beverages', isVeg: true, price: 4.29, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&auto=format&fit=crop' },
      { name: 'Cold Brew Latte', course: 'Beverages', isVeg: true, price: 3.99, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Pasta Piazza',
    category: 'Pasta',
    cuisine: 'Italian, Continental',
    rating: 4.6,
    deliveryTime: '26-34 min',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop',
    isPopular: false,
    items: [
      { name: 'Bruschetta', course: 'Starters', isVeg: true, price: 6.49, image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&auto=format&fit=crop' },
      { name: 'Cheese Stuffed Mushrooms', course: 'Starters', isVeg: true, price: 7.29, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&auto=format&fit=crop' },
      { name: 'Creamy Alfredo Pasta', course: 'Main Course', isVeg: true, price: 10.99, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&auto=format&fit=crop' },
      { name: 'Spaghetti Bolognese', course: 'Main Course', isVeg: false, price: 12.49, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&auto=format&fit=crop' },
      { name: 'Pesto Penne', course: 'Main Course', isVeg: true, price: 11.29, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop' },
      { name: 'Tiramisu', course: 'Desserts', isVeg: true, price: 5.79, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop' },
      { name: 'Sparkling Orange', course: 'Beverages', isVeg: true, price: 2.99, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&auto=format&fit=crop' },
      { name: 'Classic Lemonade', course: 'Beverages', isVeg: true, price: 2.69, image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Toast and Layers',
    category: 'Sandwiches',
    cuisine: 'Cafe, Quick Bites',
    rating: 4.3,
    deliveryTime: '18-25 min',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&auto=format&fit=crop',
    isPopular: false,
    items: [
      { name: 'Nacho Corn Cups', course: 'Starters', isVeg: true, price: 4.49, image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500&auto=format&fit=crop' },
      { name: 'Chicken Popcorn', course: 'Starters', isVeg: false, price: 5.99, image: 'https://images.unsplash.com/photo-1562967914-01efa7f5e878?w=500&auto=format&fit=crop' },
      { name: 'Club Sandwich', course: 'Main Course', isVeg: false, price: 6.99, image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&auto=format&fit=crop' },
      { name: 'Paneer Panini', course: 'Main Course', isVeg: true, price: 7.49, image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=500&auto=format&fit=crop' },
      { name: 'Chicken Panini', course: 'Main Course', isVeg: false, price: 8.49, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop' },
      { name: 'Choco Muffin', course: 'Desserts', isVeg: true, price: 3.49, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&auto=format&fit=crop' },
      { name: 'Iced Americano', course: 'Beverages', isVeg: true, price: 3.19, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop' },
      { name: 'Peach Iced Tea', course: 'Beverages', isVeg: true, price: 3.29, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Fire Grill Kitchen',
    category: 'Chicken',
    cuisine: 'BBQ, Grill',
    rating: 4.7,
    deliveryTime: '22-30 min',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=900&auto=format&fit=crop',
    isPopular: true,
    items: [
      { name: 'Chicken Wings', course: 'Starters', isVeg: false, price: 7.99, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&auto=format&fit=crop' },
      { name: 'BBQ Chicken Skewers', course: 'Starters', isVeg: false, price: 8.29, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500&auto=format&fit=crop' },
      { name: 'Grilled Lemon Chicken', course: 'Main Course', isVeg: false, price: 13.99, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500&auto=format&fit=crop' },
      { name: 'Peri Peri Half Chicken', course: 'Main Course', isVeg: false, price: 12.99, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&auto=format&fit=crop' },
      { name: 'Charcoal Chicken Platter', course: 'Main Course', isVeg: false, price: 11.99, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&auto=format&fit=crop' },
      { name: 'Caramel Custard', course: 'Desserts', isVeg: true, price: 4.79, image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop' },
      { name: 'Mint Cooler', course: 'Beverages', isVeg: true, price: 2.99, image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&auto=format&fit=crop' },
      { name: 'Sweet Lime Soda', course: 'Beverages', isVeg: true, price: 2.89, image: 'https://images.unsplash.com/photo-1551024709-8f23befc6cf7?w=500&auto=format&fit=crop' }
    ]
  },
  {
    name: 'Milkbar Corner',
    category: 'Shakes',
    cuisine: 'Beverages, Desserts',
    rating: 4.4,
    deliveryTime: '15-22 min',
    image: 'https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?w=900&auto=format&fit=crop',
    isPopular: false,
    items: [
      { name: 'Cheese Nachos', course: 'Starters', isVeg: true, price: 4.99, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop' },
      { name: 'Chilli Garlic Fries', course: 'Starters', isVeg: true, price: 5.29, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop' },
      { name: 'Strawberry Thick Shake', course: 'Main Course', isVeg: true, price: 7.99, image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500&auto=format&fit=crop' },
      { name: 'Mango Milkshake', course: 'Main Course', isVeg: true, price: 6.99, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop' },
      { name: 'Chocolate Peanut Shake', course: 'Main Course', isVeg: true, price: 7.49, image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=500&auto=format&fit=crop' },
      { name: 'Banana Split Cup', course: 'Desserts', isVeg: true, price: 5.99, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop' },
      { name: 'Kiwi Smoothie', course: 'Beverages', isVeg: true, price: 4.49, image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&auto=format&fit=crop' },
      { name: 'Classic Cold Coffee', course: 'Beverages', isVeg: true, price: 3.99, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop' }
    ]
  }
]

export const restaurantDirectory = restaurantCatalog.map((restaurant) => ({
  name: restaurant.name,
  category: restaurant.category,
  cuisine: restaurant.cuisine,
  rating: restaurant.rating,
  deliveryTime: restaurant.deliveryTime,
  image: restaurant.image,
  isPopular: restaurant.isPopular
}))

let nextId = 1

export const dummyFoods = restaurantCatalog.flatMap((restaurant) =>
  restaurant.items.map((item) => ({
    id: nextId++,
    name: item.name,
    category: restaurant.category,
    restaurant: restaurant.name,
    cuisine: restaurant.cuisine,
    rating: restaurant.rating,
    deliveryTime: restaurant.deliveryTime,
    course: item.course,
    isVeg: item.isVeg,
    price: item.price,
    image: item.image
  }))
)
