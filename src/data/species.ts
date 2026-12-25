// Pet pictures live at assets/pets/<species>/<look>.png. Replacing a file there updates the app.
export const SPECIES = {
  corgi: { name: 'Corgi', secret: false, image: require('@/assets/pets/corgi/baby.png') },
  panda: { name: 'Panda', secret: false, image: require('@/assets/pets/panda/baby.png') },
  'red-panda': { name: 'Red Panda', secret: false, image: require('@/assets/pets/red-panda/baby.png') },
  shiba: { name: 'Shiba', secret: false, image: require('@/assets/pets/shiba/baby.png') },
  'white-cat': { name: 'White Cat', secret: true, image: require('@/assets/pets/white-cat/baby.png') },
} as const;

export type SpeciesId = keyof typeof SPECIES;
