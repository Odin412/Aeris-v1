import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'demo-brokerage' },
    update: {},
    create: {
      name: 'Demo Brokerage',
      slug: 'demo-brokerage',
      domain: 'demo.aeris-platform.com',
      logo: 'https://via.placeholder.com/150',
      isActive: true,
      settings: {
        branding: {
          companyName: 'Demo Brokerage',
          primaryColor: '#000000',
          secondaryColor: '#ffffff',
          accentColor: '#FFD700',
        },
        features: {
          enableMarketplace: true,
          enableAI: true,
          enableVoice: true,
          enableMobile: true,
        },
      },
    },
  });

  console.log('✅ Created tenant:', tenant.name);

  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin123!', 10);

  const adminUser = await prisma.user.upsert({
    where: { tenantId_email: { tenantId: tenant.id, email: 'admin@demo.com' } },
    update: {},
    create: {
      tenantId: tenant.id,
      email: 'admin@demo.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      phone: '+1-555-0100',
      role: 'BROKER_ADMIN',
      emailVerified: true,
      onboardingCompleted: true,
      isActive: true,
      profile: {
        bio: 'Broker admin for Demo Brokerage',
        experience: 15,
      },
    },
  });

  console.log('✅ Created admin user:', adminUser.email);

  // Create agent users
  const agents = await Promise.all(
    Array.from({ length: 5 }, async (_, i) => {
      return prisma.user.upsert({
        where: {
          tenantId_email: { tenantId: tenant.id, email: `agent${i + 1}@demo.com` },
        },
        update: {},
        create: {
          tenantId: tenant.id,
          email: `agent${i + 1}@demo.com`,
          password: hashedPassword,
          firstName: `Agent`,
          lastName: `${i + 1}`,
          phone: `+1-555-01${10 + i}`,
          role: 'AGENT',
          emailVerified: true,
          onboardingCompleted: true,
          isActive: true,
          profile: {
            licenseNumber: `LIC${1000 + i}`,
            licenseState: 'CA',
            experience: 3 + i,
          },
        },
      });
    })
  );

  console.log(`✅ Created ${agents.length} agent users`);

  // Create contacts
  const contacts = await Promise.all(
    Array.from({ length: 20 }, async (_, i) => {
      return prisma.contact.create({
        data: {
          tenantId: tenant.id,
          type: ['LEAD', 'CLIENT', 'INVESTOR'][i % 3] as any,
          firstName: `Contact`,
          lastName: `${i + 1}`,
          email: `contact${i + 1}@example.com`,
          phone: `+1-555-02${10 + i}`,
          stage: ['NEW', 'CONTACTED', 'QUALIFIED', 'ACTIVE'][i % 4] as any,
          source: ['WEBSITE', 'REFERRAL', 'SOCIAL_MEDIA', 'MLS'][i % 4] as any,
          assignedTo: agents[i % agents.length].id,
          tags: ['hot-lead', 'first-time-buyer'],
          customFields: {},
        },
      });
    })
  );

  console.log(`✅ Created ${contacts.length} contacts`);

  // Create properties
  const properties = await Promise.all([
    {
      type: 'SINGLE_FAMILY',
      address: {
        street: '123 Main Street',
        city: 'Los Angeles',
        state: 'CA',
        zip: '90001',
        country: 'USA',
      },
      details: {
        bedrooms: 4,
        bathrooms: 3,
        squareFeet: 2500,
        lotSize: 6000,
        yearBuilt: 2010,
      },
      pricing: {
        listPrice: 850000,
        pricePerSqFt: 340,
      },
      description: 'Beautiful family home in prime location',
    },
    {
      type: 'CONDO',
      address: {
        street: '456 Ocean Ave',
        city: 'San Francisco',
        state: 'CA',
        zip: '94102',
        country: 'USA',
      },
      details: {
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 1200,
        yearBuilt: 2018,
      },
      pricing: {
        listPrice: 650000,
        pricePerSqFt: 542,
      },
      description: 'Modern condo with stunning views',
    },
    {
      type: 'TOWNHOUSE',
      address: {
        street: '789 Park Place',
        city: 'San Diego',
        state: 'CA',
        zip: '92101',
        country: 'USA',
      },
      details: {
        bedrooms: 3,
        bathrooms: 2.5,
        squareFeet: 1800,
        yearBuilt: 2015,
      },
      pricing: {
        listPrice: 550000,
        pricePerSqFt: 306,
      },
      description: 'Charming townhouse in family-friendly neighborhood',
    },
  ].map((prop) =>
    prisma.property.create({
      data: {
        tenantId: tenant.id,
        listingAgentId: agents[0].id,
        type: prop.type as any,
        status: 'ACTIVE',
        purpose: 'SALE',
        address: prop.address,
        details: prop.details,
        pricing: prop.pricing,
        description: prop.description,
        media: {
          photos: [
            { url: 'https://via.placeholder.com/800x600', order: 1, isPrimary: true },
            { url: 'https://via.placeholder.com/800x600', order: 2, isPrimary: false },
          ],
        },
        features: {
          interior: ['Hardwood Floors', 'Granite Countertops', 'Walk-in Closet'],
          exterior: ['Pool', 'Patio', 'Fenced Yard'],
        },
        publishedAt: new Date(),
      },
    })
  ));

  console.log(`✅ Created ${properties.length} properties`);

  // Create deals
  const deals = await Promise.all(
    Array.from({ length: 10 }, async (_, i) => {
      return prisma.deal.create({
        data: {
          tenantId: tenant.id,
          propertyId: properties[i % properties.length].id,
          clientId: contacts[i].id,
          agentId: agents[i % agents.length].id,
          type: ['BUYER', 'SELLER'][i % 2] as any,
          stage: ['OFFER', 'NEGOTIATION', 'UNDER_CONTRACT', 'CLOSING'][i % 4] as any,
          status: 'ACTIVE',
          price: 500000 + i * 50000,
          commission: (500000 + i * 50000) * 0.03,
          timeline: {
            offerDate: new Date(),
          },
        },
      });
    })
  );

  console.log(`✅ Created ${deals.length} deals`);

  // Create channels
  const channels = await Promise.all([
    {
      name: 'Announcements',
      type: 'ANNOUNCEMENT',
      description: 'Company-wide announcements',
    },
    {
      name: 'General',
      type: 'GENERAL',
      description: 'General team discussion',
    },
    {
      name: 'Deals',
      type: 'DEALS',
      description: 'Deal updates and celebrations',
    },
  ].map((channel) =>
    prisma.channel.create({
      data: {
        tenantId: tenant.id,
        name: channel.name,
        type: channel.type as any,
        description: channel.description,
        isPrivate: false,
        members: [adminUser.id, ...agents.map((a) => a.id)],
        createdBy: adminUser.id,
      },
    })
  ));

  console.log(`✅ Created ${channels.length} channels`);

  // Create sample posts
  await prisma.post.create({
    data: {
      tenantId: tenant.id,
      authorId: adminUser.id,
      channelId: channels[0].id,
      type: 'ANNOUNCEMENT',
      content: 'Welcome to Aeris! This is your intelligent real estate platform powered by TitanAI.',
      isPinned: true,
    },
  });

  console.log('✅ Created sample post');

  // Create tasks
  await Promise.all(
    Array.from({ length: 5 }, async (_, i) => {
      return prisma.task.create({
        data: {
          tenantId: tenant.id,
          title: `Follow up with Contact ${i + 1}`,
          description: 'Schedule a call to discuss their requirements',
          assignedTo: agents[i % agents.length].id,
          createdBy: adminUser.id,
          priority: ['LOW', 'MEDIUM', 'HIGH'][i % 3] as any,
          status: 'TODO',
          dueDate: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000),
        },
      });
    })
  );

  console.log('✅ Created sample tasks');

  console.log('');
  console.log('🎉 Seeding completed successfully!');
  console.log('');
  console.log('📝 Demo Credentials:');
  console.log('   Email: admin@demo.com');
  console.log('   Password: Admin123!');
  console.log('   Tenant: demo-brokerage');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
