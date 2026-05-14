import { Commodity, Market, PriceRecord, SHAPValue } from '../types';

// Mocked historical data based on the project description
// In a real scenario, this would fetch from a database or processed CSV/Parquet files
export const getHistoricalPrices = (commodity: Commodity, market: Market): PriceRecord[] => {
  const data: PriceRecord[] = [];
  const basePrices: Record<Commodity, number> = {
    rice_nadu: 200,
    wheat_flour: 180,
    dhal_mysore: 350,
    coconut: 100,
    eggs: 45,
    big_onion: 250,
    potato: 220,
    tomato: 150
  };

  const startDate = new Date(2023, 0, 1);
  for (let i = 0; i < 24; i++) {
    const date = new Date(startDate);
    date.setMonth(startDate.getMonth() + i);
    
    const basePrice = basePrices[commodity];
    // Add some seasonality and noise
    const seasonality = Math.sin((i / 12) * Math.PI * 2) * 20;
    const noise = (Math.random() - 0.5) * 10;
    const inflation = i * 2; // Simulated trend
    
    const price = Math.round(basePrice + seasonality + noise + inflation);
    
    data.push({
      date: date.toISOString().split('T')[0],
      commodity,
      market,
      price,
      unit: commodity === 'eggs' || commodity === 'coconut' ? 'each' : 'kg',
      lag_1: i > 0 ? data[i-1].price : undefined,
      usd_lkr: 300 + (i * 0.5) + (Math.random() * 2),
      diesel_lkr: 350 + (Math.random() * 20),
      rainfall_mm: 50 + Math.random() * 200,
      temp_c: 25 + Math.random() * 5,
      prediction: i === 23 ? price + (Math.random() * 10 - 5) : undefined
    });
  }
  return data;
};

export const getSHAPValues = (commodity: Commodity): SHAPValue[] => {
  const features = [
    { feature: 'Lag-1 Price', weight: 0.6 },
    { feature: 'USD/LKR', weight: 0.15 },
    { feature: 'Diesel Price', weight: 0.1 },
    { feature: 'Rainfall', weight: 0.08 },
    { feature: 'Seasonality', weight: 0.07 }
  ];

  // Adjust weights slightly by commodity type
  if (commodity === 'tomato' || commodity === 'potato') {
    features[3].weight += 0.1; // More sensitive to weather
    features[0].weight -= 0.1;
  }
  if (commodity === 'wheat_flour' || commodity === 'dhal_mysore') {
    features[1].weight += 0.1; // More sensitive to FX
    features[0].weight -= 0.1;
  }

  return features.map(f => ({
    feature: f.feature,
    value: f.weight + (Math.random() * 0.05 - 0.025)
  })).sort((a, b) => b.value - a.value);
};

export const getCommodityMetadata = (commodity: Commodity) => {
  const metadata: Record<Commodity, { label: string; description: string }> = {
    rice_nadu: { label: 'Nadu Rice', description: 'Local staple rice variety. Prices are influenced by Maha and Yala harvest seasons.' },
    wheat_flour: { label: 'Wheat Flour', description: 'Imported alternative to rice. Highly sensitive to USD/LKR exchange rates and global wheat prices.' },
    dhal_mysore: { label: 'Mysore Dhal', description: 'Imported red lentils. A key protein source for many households, sensitive to import costs.' },
    coconut: { label: 'Coconut', description: 'Vital ingredient in Sri Lankan cuisine. Production is sensitive to rainfall cycles.' },
    eggs: { label: 'Eggs', description: 'Key animal protein. Prices fluctuate with feed costs and logistics expenses.' },
    big_onion: { label: 'Big Onion', description: 'Mainly imported. Highly volatile prices linked to regional supply and import policy.' },
    potato: { label: 'Potato', description: 'Grown in up-country areas. Local supply affected by seasonal rains in Nuwara Eliya.' },
    tomato: { label: 'Tomato', description: 'Highly perishable vegetable. Prices spike significantly during extreme weather events.' }
  };
  return metadata[commodity];
};
