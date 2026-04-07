export interface CoffeeProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  image: string;
  features: string[];
}

export const coffeeProducts: CoffeeProduct[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'A classic Italian coffee drink that consists of equal parts espresso, steamed milk, and milk foam.',
    price: '₹290',
    rating: 4.9,
    image: '/coffee/cappuccino.png',
    features: ['Espresso', 'Steamed Milk', 'Foam']
  },
  {
    id: 'latte',
    name: 'Latte',
    description: 'A creamy and balanced coffee beverage made with a shot of espresso and plenty of steamed milk.',
    price: '₹340',
    rating: 5.0,
    image: '/coffee/latte.png',
    features: ['Espresso', 'Steamed Milk', 'Light Foam']
  },
  {
    id: 'mocha',
    name: 'Mocha',
    description: 'The perfect marriage of rich dark chocolate, bold espresso, and velvety steamed milk.',
    price: '₹390',
    rating: 4.8,
    image: '/coffee/mocha.png',
    features: ['Espresso', 'Chocolate', 'Steamed Milk']
  },
  {
    id: 'americano',
    name: 'Americano',
    description: 'A smooth and robust black coffee made by diluting a double shot of espresso with hot water.',
    price: '₹240',
    rating: 4.7,
    image: '/coffee/americano.png',
    features: ['Double Espresso', 'Hot Water']
  },
  {
    id: 'espresso',
    name: 'Espresso',
    description: 'Our signature bold and concentrated coffee shot, extracted perfectly to showcase the bean profile.',
    price: '₹190',
    rating: 5.0,
    image: '/coffee/espresso.png',
    features: ['Pure Espresso', 'Rich Crema']
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    description: 'Similar to a latte but with a higher proportion of coffee to milk, creating a stronger espresso flavor.',
    price: '₹360',
    rating: 4.9,
    image: '/coffee/flat-white.png',
    features: ['Microfoam', 'Double Ristretto']
  }
];

export interface FeatureHighlight {
  title: string;
  description: string;
  position: 'left' | 'right';
}

export const features: FeatureHighlight[] = [
  {
    title: 'High-Quality Beans',
    description: 'Our beans are ethically sourced and roasted in small batches to preserve their unique terroir and flavor profile.',
    position: 'left'
  },
  {
    title: 'Individual Approach',
    description: 'Every cup is an art piece. Our baristas tailor each extraction to the specific beans we serve today.',
    position: 'right'
  },
  {
    title: 'Atmosphere of Inspiration',
    description: 'A sanctuary designed for creators. Our space combines the warmth of wood with the focus of a modern library.',
    position: 'left'
  },
  {
    title: 'Professional Baristas',
    description: 'Certified masters of the craft who understand the science behind the perfect extraction and latte art.',
    position: 'right'
  }
];
