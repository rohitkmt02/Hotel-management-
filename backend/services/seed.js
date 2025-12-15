require('dotenv').config();
const { sequelize, User, Property, Room, RoomTypeInventory, Booking, Review } = require('../models');
const bcrypt = require('bcrypt');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    console.log('Seeding extended data...');

    const password = await bcrypt.hash('password123', 10);
    const users = [];
    const properties = [];
    const roomTypes = ['Single', 'Double', 'Suite'];

    // 1. Create 20 Users
    console.log('Creating 20 Users...');
    for (let i = 1; i <= 20; i++) {
      const role = i <= 5 ? 'admin' : (i <= 10 ? 'host' : 'customer'); // 5 admins, 5 hosts, 10 guests
      // Ensure specific emails exist for testing
      let email = `user${i}@example.com`;
      if (i === 1) email = 'admin@example.com';
      if (i === 6) email = 'host@example.com';
      if (i === 11) email = 'guest@example.com';

      const [user] = await User.findOrCreate({
        where: { email },
        defaults: {
          name: `User ${i} (${role})`,
          password,
          role: role === 'host' ? 'customer' : role // Schema only has admin/customer, hosts are customers who own properties
        }
      });
      users.push(user);
    }

    // 2. Create 20 Properties (assigned to the 'host' users)
    console.log('Creating 20 Properties...');
    const hosts = users.slice(5, 10); // Users 6-10 are hosts
    for (let i = 1; i <= 20; i++) {
      const host = hosts[i % hosts.length];
      // Random location around London (51.5074, -0.1276)
      const lat = 51.5074 + (Math.random() - 0.5) * 0.1;
      const lng = -0.1276 + (Math.random() - 0.5) * 0.1;

      const [property] = await Property.findOrCreate({
        where: { name: `Hotel ${i} - ${host.name}` },
        defaults: {
          host_id: host.id,
          description: `Experience luxury at Hotel ${i}. Located conveniently in the city.`,
          address: `${i * 10} Random Street, London`,
          location: { type: 'Point', coordinates: [lng, lat] }
        }
      });
      properties.push(property);
    }

    // 3. Create Rooms & Inventory for each Property
    console.log('Creating Rooms & Inventory...');
    const allRooms = [];
    for (const property of properties) {
      // Create 3 rooms per property (Total 60 rooms)
      for (let j = 1; j <= 3; j++) {
        const type = roomTypes[j % 3];
        const price = 50 + (j * 20) + (Math.random() * 50);

        const [room] = await Room.findOrCreate({
          where: { room_number: `${property.id}-${100 + j}`, property_id: property.id },
          defaults: {
            room_type: type,
            price: price.toFixed(2),
            image_url: `https://images.unsplash.com/photo-${j % 2 === 0 ? '1566665797739-1674de7a421a' : '1590490360182-c33d57733427'}?auto=format&fit=crop&w=800&q=80`,
            status: 'Available'
          }
        });
        allRooms.push(room);

        // Inventory for next 30 days
        const today = new Date();
        for (let d = 0; d < 30; d++) {
          const date = new Date(today);
          date.setDate(date.getDate() + d);
          const dateStr = date.toISOString().split('T')[0];

          await RoomTypeInventory.findOrCreate({
            where: { property_id: property.id, room_type: type, date: dateStr },
            defaults: {
              total_inventory: 1, // 1 room of this type per property for simplicity
              booked_count: 0
            }
          });
        }
      }
    }

    // 4. Create 20 Bookings
    console.log('Creating 20 Bookings...');
    const guests = users.slice(10, 20); // Users 11-20 are guests
    for (let i = 0; i < 20; i++) {
      const guest = guests[i % guests.length];
      const room = allRooms[i % allRooms.length];

      // Random dates in next 30 days
      const startDay = Math.floor(Math.random() * 20);
      const checkIn = new Date();
      checkIn.setDate(checkIn.getDate() + startDay);
      const checkOut = new Date(checkIn);
      checkOut.setDate(checkOut.getDate() + 2); // 2 day stay

      await Booking.create({
        user_id: guest.id,
        room_id: room.id,
        check_in: checkIn,
        check_out: checkOut,
        status: i % 2 === 0 ? 'Confirmed' : 'Paid' // Mix of statuses
      });

      // Update inventory (simplified, assuming no overlap for seed)
      // In real app, we'd decrement inventory here, but for seed we can skip strict inventory logic 
      // or just let the inventory be slightly off since it's dummy data.
    }

    // 5. Create 20 Reviews
    console.log('Creating 20 Reviews...');
    for (let i = 0; i < 20; i++) {
      const guest = guests[i % guests.length];
      const property = properties[i % properties.length];

      await Review.create({
        user_id: guest.id,
        property_id: property.id,
        rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
        comment: `Great stay at ${property.name}! Highly recommended.`
      });
    }

    console.log('Seeding complete! 20+ records created per table.');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed', err);
    process.exit(1);
  }
}

seed();
