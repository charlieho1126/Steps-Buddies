import { Image } from 'expo-image';

import { SPECIES, type SpeciesId } from '@/data/species';

export function PetPicture({ species, size }: { species: SpeciesId; size: number }) {
  return (
    <Image
      source={SPECIES[species].image}
      alt={SPECIES[species].name}
      contentFit="contain"
      style={{ width: size, height: size }}
    />
  );
}
