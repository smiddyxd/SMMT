const { Op } = require("sequelize");
const sequelize = require('./setup');
const { asyncForEach } = require('../utils')

async function reset() {
  // await sequelize.sync({ force: true });

  await sequelize.models.DSALinkedFrom.drop()
  await sequelize.models.DSA.drop()
  let domainsToDelete = await sequelize.models.domain.findAll({ where: { [Op.or]: [{ name: 'catsOnly' }, { name: 'dogsOnly' }] } })
  await asyncForEach(domainsToDelete, async (item, i) => {
    console.log(i, item)
    await item.destroy()
  }) 

  await sequelize.sync({ alter: true });
  
  await sequelize.models.domain.bulkCreate([
    { name: 'dogsOnly', description: 'only dogs' },
    { name: 'catsOnly', description: 'only cats' }
  ])

  await sequelize.models.DSA.bulkCreate([
    { domainName: 'animals', subredditName: 'aww', used: true, manual: true },
    { domainName: 'animals', subredditName: 'animalsBeingJerks', used: true, manual: true },
    { domainName: 'allAnimals', subredditName: 'aww', used: true, manual: false },
    { domainName: 'allAnimals', subredditName: 'animalsBeingJerks', used: true, manual: false },
    { domainName: 'allAnimals', subredditName: 'rarepuppers', used: true, manual: false },
    { domainName: 'allAnimals', subredditName: 'shiba', used: true, manual: false },
    { domainName: 'allAnimals', subredditName: 'catpics', used: true, manual: false },
    { domainName: 'allAnimals', subredditName: 'catvideos', used: true, manual: false },
    { domainName: 'catsOnly', subredditName: 'catpics', used: true, manual: true },
    { domainName: 'catsOnly', subredditName: 'catvideos', used: true, manual: true },
    { domainName: 'dogsOnly', subredditName: 'rarepuppers', used: true, manual: true },
    { domainName: 'dogsOnly', subredditName: 'shiba', used: true, manual: true },
    { domainName: 'cats', subredditName: 'catpics', used: true, manual: false },
    { domainName: 'cats', subredditName: 'catvideos', used: true, manual: false },
    { domainName: 'cats', subredditName: 'aww', used: true, manual: false },
    { domainName: 'cats', subredditName: 'animalsBeingJerks', used: true, manual: false },
    { domainName: 'dogs', subredditName: 'rarepuppers', used: true, manual: false },
    { domainName: 'dogs', subredditName: 'shiba', used: true, manual: false },
    { domainName: 'dogs', subredditName: 'aww', used: true, manual: false },
    { domainName: 'dogs', subredditName: 'animalsBeingJerks', used: true, manual: false },
    { domainName: 'visuallyAppealing', subredditName: 'OddlySatisfying', used: true, manual: true },
    { domainName: 'all', subredditName: 'OddlySatisfying', used: true, manual: false },
  ])

  await sequelize.models.DSALinkedFrom.bulkCreate([
    { DSAId: 3, domainName: 'animals' },
    { DSAId: 4, domainName: 'animals' },
    { DSAId: 5, domainName: 'dogsOnly' },
    { DSAId: 6, domainName: 'dogsOnly' },
    { DSAId: 7, domainName: 'catsOnly' },
    { DSAId: 8, domainName: 'catsOnly' },
    { DSAId: 13, domainName: 'catsOnly' },
    { DSAId: 14, domainName: 'catsOnly' },
    { DSAId: 15, domainName: 'animals' },
    { DSAId: 16, domainName: 'animals' },
    { DSAId: 17, domainName: 'dogsOnly' },
    { DSAId: 18, domainName: 'dogsOnly' },
    { DSAId: 19, domainName: 'animals' },
    { DSAId: 20, domainName: 'animals' },
    { DSAId: 22, domainName: 'visuallyAppealing' }
  ])

  console.log('Done!');
}

reset();
