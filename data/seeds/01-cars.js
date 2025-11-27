// ESNEK
module.exports = {
    async seed(knex) {
        const cars = [
            {
          vin: '1HGCM82633A004352',
          make: 'Honda',
          model: 'Accord',
          mileage: 152000,
          title: 'clean',
          transmission: 'automatic'
        },
        {
          vin: '1FAFP404X1F192837',
          make: 'Ford',
          model: 'Mustang',
          mileage: 98000,
          title: null,
          transmission: 'manual'
        },
        {
          vin: '2T1BURHE5FC409876',
          make: 'Toyota',
          model: 'Corolla',
          mileage: 120500,
          title: 'salvage',
          transmission: 'automatic'
        },
        {
          vin: '3VW2K7AJ5HM245678',
          make: 'Volkswagen',
          model: 'Jetta',
          mileage: 87500,
          title: 'clean',
          transmission: 'automatic'
        }
        ]
    for(const car of cars) {
        await knex('cars').insert(car)
    }
},
}