const sampleListing = 
[
  {
    "title": "Cozy Mountain Cabin",
    "description": "A peaceful cabin nestled in the mountains.",
    "image": {
      "filename": "cabin1",
      "url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 120,
    "location": "Aspen",
    "country": "USA"
  },
  {
    "title": "Beachside Bungalow",
    "description": "Enjoy stunning ocean views in this bungalow.",
    "image": {
      "filename": "bungalow1",
      "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60"
    },
    "price": 150,
    "location": "Malibu",
    "country": "USA"
  },
  {
    "title": "Urban Apartment",
    "description": "Modern apartment located downtown.",
    "image": {
      "filename": "apartment1",
      "url": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=60"
    },
    "price": 100,
    "location": "New York",
    "country": "USA"
  },
  {
    "title": "Luxury Villa",
    "description": "Spacious villa with private pool and garden.",
    "image": {
      "filename": "villa1",
      "url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 300,
    "location": "Tuscany",
    "country": "Italy"
  },
  {
    "title": "Coastal Cottage",
    "description": "Charming cottage close to the beach.",
    "image": {
      "filename": "cottage1",
      "url": "https://images.unsplash.com/photo-1501183638714-46408b4da7dc?auto=format&fit=crop&w=800&q=60"
    },
    "price": 110,
    "location": "Cornwall",
    "country": "UK"
  },

  {
    "title": "Forest Retreat",
    "description": "Secluded cabin surrounded by forest.",
    "image": {
      "filename": "forest1",
      "url": "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=60"
    },
    "price": 130,
    "location": "Vancouver",
    "country": "Canada"
  },

  {
    "title": "Modern Loft",
    "description": "Industrial style loft with open plan living.",
    "image": {
      "filename": "loft1",
      "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60"
    },
    "price": 140,
    "location": "Berlin",
    "country": "Germany"
  },

  {
    "title": "Desert Camp",
    "description": "Experience the desert in style.",
    "image": {
      "filename": "desert1",
      "url": "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60"
    },
    "price": 90,
    "location": "Sahara",
    "country": "Morocco"
  },

  {
    "title": "Lake House",
    "description": "Beautiful house overlooking the lake.",
    "image": {
      "filename": "lakehouse1",
      "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60"
    },
    "price": 160,
    "location": "Lake Tahoe",
    "country": "USA"
  },

  {
    "title": "Countryside Farmhouse",
    "description": "Rustic farmhouse with large garden.",
    "image": {
      "filename": "farmhouse1",
      "url": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=60"
    },
    "price": 115,
    "location": "Provence",
    "country": "France"
  },

  {
    "title": "Chic Studio",
    "description": "Compact and stylish city studio.",
    "image": {
      "filename": "studio1",
      "url": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60"
    },
    "price": 95,
    "location": "Tokyo",
    "country": "Japan"
  },

  {
    "title": "Mountain Lodge",
    "description": "Cozy lodge in the snowy mountains.",
    "image": {
      "filename": "mountain1",
      "url": "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=60"
    },
    "price": 180,
    "location": "Swiss Alps",
    "country": "Switzerland"
  },

  {
    "title": "Seaside Apartment",
    "description": "Bright apartment steps from the beach.",
    "image": {
      "filename": "seaside1",
      "url": "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=60"
    },
    "price": 135,
    "location": "Barcelona",
    "country": "Spain"
  },

  {
    "title": "Treehouse",
    "description": "Unique treehouse experience in the woods.",
    "image": {
      "filename": "treehouse1",
      "url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 150,
    "location": "Oregon",
    "country": "USA"
  },

  {
    "title": "Historic Home",
    "description": "Beautiful historic home with character.",
    "image": {
      "filename": "historic1",
      "url": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=60"
    },
    "price": 200,
    "location": "Boston",
    "country": "USA"
  },

  {
    "title": "Island Villa",
    "description": "Private villa on a tropical island.",
    "image": {
      "filename": "islandvilla1",
      "url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 350,
    "location": "Bali",
    "country": "Indonesia"
  },

  {
    "title": "City Penthouse",
    "description": "Luxurious penthouse with city views.",
    "image": {
      "filename": "penthouse1",
      "url": "https://images.unsplash.com/photo-1501183638714-46408b4da7dc?auto=format&fit=crop&w=800&q=60"
    },
    "price": 400,
    "location": "London",
    "country": "UK"
  },

  {
    "title": "Cozy Studio",
    "description": "Small, cozy studio perfect for singles.",
    "image": {
      "filename": "studio2",
      "url": "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=60"
    },
    "price": 80,
    "location": "Seoul",
    "country": "South Korea"
  },

  {
    "title": "Modern Flat",
    "description": "Flat with all modern amenities.",
    "image": {
      "filename": "flat1",
      "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60"
    },
    "price": 140,
    "location": "Amsterdam",
    "country": "Netherlands"
  },

  {
    "title": "Jungle Retreat",
    "description": "Escape to this jungle hideaway.",
    "image": {
      "filename": "jungle1",
      "url": "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60"
    },
    "price": 95,
    "location": "Costa Rica",
    "country": "Costa Rica"
  },

  {
    "title": "Riverside Cabin",
    "description": "Cabin right on the riverbank.",
    "image": {
      "filename": "riverside1",
      "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60"
    },
    "price": 120,
    "location": "Oregon",
    "country": "USA"
  },

  {
    "title": "Country Cottage",
    "description": "Quaint cottage in the countryside.",
    "image": {
      "filename": "countrycottage1",
      "url": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=60"
    },
    "price": 100,
    "location": "Wales",
    "country": "UK"
  },

  {
    "title": "Minimalist Apartment",
    "description": "Sleek and simple urban living space.",
    "image": {
      "filename": "minimalist1",
      "url": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60"
    },
    "price": 110,
    "location": "Toronto",
    "country": "Canada"
  },

  {
    "title": "Snowy Cabin",
    "description": "Cabin perfect for winter getaways.",
    "image": {
      "filename": "snowy1",
      "url": "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=60"
    },
    "price": 150,
    "location": "Alps",
    "country": "Switzerland"
  },

  {
    "title": "Sunset Beach House",
    "description": "House with breathtaking sunset views.",
    "image": {
      "filename": "sunset1",
      "url": "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=60"
    },
    "price": 180,
    "location": "California",
    "country": "USA"
  },

  {
    "title": "Romantic Cottage",
    "description": "A perfect spot for couples.",
    "image": {
      "filename": "romantic1",
      "url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 130,
    "location": "Lake District",
    "country": "UK"
  },

  {
    "title": "Downtown Condo",
    "description": "Convenient city condo with great amenities.",
    "image": {
      "filename": "condo1",
      "url": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=60"
    },
    "price": 160,
    "location": "Chicago",
    "country": "USA"
  },

  {
    "title": "Tropical Villa",
    "description": "Beautiful villa surrounded by palm trees.",
    "image": {
      "filename": "tropical1",
      "url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 340,
    "location": "Thailand",
    "country": "Thailand"
  },

  {
    "title": "Penthouse Suite",
    "description": "Top floor suite with panoramic views.",
    "image": {
      "filename": "penthouse2",
      "url": "https://images.unsplash.com/photo-1501183638714-46408b4da7dc?auto=format&fit=crop&w=800&q=60"
    },
    "price": 420,
    "location": "Dubai",
    "country": "UAE"
  },

  {
    "title": "Cozy Cabin",
    "description": "Small cabin in a quiet location.",
    "image": {
      "filename": "cabin2",
      "url": "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=60"
    },
    "price": 90,
    "location": "Montana",
    "country": "USA"
  },

  {
    "title": "Chic Flat",
    "description": "Flat with modern decor and conveniences.",
    "image": {
      "filename": "flat2",
      "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60"
    },
    "price": 130,
    "location": "Paris",
    "country": "France"
  },

  {
    "title": "Jungle Cabin",
    "description": "Cabin located deep in the jungle.",
    "image": {
      "filename": "jungle2",
      "url": "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60"
    },
    "price": 100,
    "location": "Amazon",
    "country": "Brazil"
  },

  {
    "title": "Riverside Cottage",
    "description": "Cottage by the river with amazing views.",
    "image": {
      "filename": "riverside2",
      "url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60"
    },
    "price": 125,
    "location": "Ireland",
    "country": "Ireland"
  },

  {
    "title": "Country Farmhouse",
    "description": "Farmhouse surrounded by fields and nature.",
    "image": {
      "filename": "farmhouse2",
      "url": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=60"
    },
    "price": 115,
    "location": "Kent",
    "country": "UK"
  },

  {
    "title": "Minimalist Loft",
    "description": "Open loft with minimalist design.",
    "image": {
      "filename": "loft2",
      "url": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60"
    },
    "price": 145,
    "location": "Stockholm",
    "country": "Sweden"
  },

  {
    "title": "Snowy Lodge",
    "description": "Lodge perfect for skiing trips.",
    "image": {
      "filename": "snowy2",
      "url": "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=60"
    },
    "price": 190,
    "location": "Aspen",
    "country": "USA"
  },

  {
    "title": "Sunset Villa",
    "description": "Villa with incredible sunset views.",
    "image": {
      "filename": "sunset2",
      "url": "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=60"
    },
    "price": 350,
    "location": "Santorini",
    "country": "Greece"
  },

  {
    "title": "Romantic Cabin",
    "description": "Perfect cabin getaway for couples.",
    "image": {
      "filename": "romantic2",
      "url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 140,
    "location": "Quebec",
    "country": "Canada"
  },

  {
    "title": "Downtown Apartment",
    "description": "Apartment in the heart of the city.",
    "image": {
      "filename": "apartment2",
      "url": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=60"
    },
    "price": 170,
    "location": "Sydney",
    "country": "Australia"
  },

  {
    "title": "Tropical Bungalow",
    "description": "Bungalow surrounded by tropical gardens.",
    "image": {
      "filename": "bungalow2",
      "url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=60"
    },
    "price": 320,
    "location": "Fiji",
    "country": "Fiji"
  },

 
]

module.exports ={data: sampleListing};
