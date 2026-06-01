export interface Animal {
  id: number | string;
  name: string;
  breed: string;
  age: string;
  gender: 'Jantan' | 'Betina';
  image_url: string;
  distance?: string;
  status: 'available' | 'adopted' | 'pending';
  category: 'Kucing' | 'Anjing' | 'Burung' | 'Lainnya'; // <--- TAMBAHAN
}
