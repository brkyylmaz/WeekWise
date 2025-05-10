/* eslint-disable max-params */
/* eslint-disable unicorn/filename-case */
import 'react-native-url-polyfill/auto';

import { Env } from '@env';
import { createClient } from '@supabase/supabase-js';

import { getItem, removeItem, setItem } from '@/lib/storage';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    return getItem(key);
  },
  setItem: (key: string, value: string) => {
    setItem(key, value);
  },
  removeItem: (key: string) => {
    removeItem(key);
  },
};

const supabaseUrl = Env.SUPABASE_URL;
const supabaseKey = Env.SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: ExpoSecureStoreAdapter as any,
    storageKey: `supabase.auth.${Env.NAME}.app`,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-react-native',
    },
  },
});

export const insertDb = async (
  table: string,
  dataToInsert: object | object[],
  isSingle = false
) => {
  const query = supabase.from(table).insert([dataToInsert]).select();
  const { data, error } = await (isSingle ? query.single() : query);
  if (error) {
    throw error;
  }
  return data;
};

export const updateDb = async (
  table: string,
  dataToUpdate: object,
  where: object,
  isSingle = false
) => {
  const query = supabase.from(table).update(dataToUpdate).select();
  if (where) {
    Object.entries(where).forEach(([key, value]) => {
      query.eq(key, value);
    });
  }
  const { data, error } = await (isSingle ? query.single() : query);
  if (error) {
    throw error;
  }
  return data;
};

export const deleteDb = async (
  table: string,
  dataToDelete: object,
  isSingle = false
) => {
  const query = supabase.from(table).delete().select();
  const { data, error } = await (isSingle ? query.single() : query);
  if (error) {
    throw error;
  }
  return data;
};

export const getDb = async (
  table: string,
  where:
    | any
    | [
        {
          key: string;
          value: any;
          operator:
            | 'eq'
            | 'neq'
            | 'gt'
            | 'gte'
            | 'lt'
            | 'lte'
            | 'like'
            | 'ilike'
            | 'is'
            | 'is_not'
            | 'in'
            | 'not_in'
            | 'between'
            | 'not_between';
        },
      ],
  select: string,
  isSingle = false
) => {
  const query = supabase.from(table).select(select);

  if (Array.isArray(where)) {
    where.forEach(({ key, value, operator }) => {
      (query as any)[operator](key, value);
    });
  } else if (where) {
    Object.entries(where).forEach(([key, value]) => {
      query.eq(key, value);
    });
  }
  const { data, error } = await (isSingle ? query.single() : query);
  if (error) {
    throw error;
  }
  return data;
};

export const uploadImageWithUrl = async (uri: string) => {
  let folderName = 'noPeople';

  try {
    // Compress and resize the image

    // Generate unique file name
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
    const filePath = `${folderName}/${fileName}`;

    // Upload to Supabase Storage with compressed image
    const { data, error } = await supabase.storage
      .from('images')
      .upload(filePath, uri, {
        contentType: 'image/jpeg',
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Error uploading image:', error.message);
      return null;
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from('images').getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error('Error in uploadImage:', error);
    return null;
  }
};

export const uploadImageWithBase64 = async (uri: string) => {
  let folderName = 'noPeople';

  try {
    // Compress and resize the image

    // Generate unique file name
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
    const filePath = `${folderName}/${fileName}`;

    // Upload to Supabase Storage with compressed image
    const { data, error } = await supabase.storage
      .from('images')
      .upload(filePath, uri, {
        contentType: 'image/jpeg',
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Error uploading image:', error.message);
      return null;
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from('images').getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error('Error in uploadImage:', error);
    return null;
  }
};

export const getImage = async (path: string) => {
  const { data, error } = await supabase.storage
    .from('images')
    .getPublicUrl(path);
  if (error) {
    throw error;
  }
  return data;
};
