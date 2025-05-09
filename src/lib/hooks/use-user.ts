/* eslint-disable unused-imports/no-unused-vars */
import { getDeviceId, setState } from '../state';
import { supabase } from './use-supabase';

//ilk kullanıcı bilgilerini alır
export const initUser = async () => {
  const deviceId = getDeviceId();
  if (!deviceId) {
    return false;
  }

  const user = await getUser();
  if (!user) {
    return false;
  }

  setState({ user });
};

//kullanıcı bilgilerini alır
const getUser = async () => {
  const deviceId = getDeviceId();
  if (!deviceId) {
    return false;
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', deviceId)
    .single();

  if (!data || data === null || error) {
    return await createUser();
  }

  return data;
};

//kullanıcı bilgilerini oluşturur
const createUser = async () => {
  const deviceId = getDeviceId();
  if (!deviceId) {
    return false;
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .insert([{ device: deviceId, id: deviceId }])
    .select()
    .single();
  if (!data || data === null || error) {
    return false;
  }

  return data[0];
};

export const updateUser = async (update: any) => {
  const deviceId = getDeviceId();
  if (!deviceId) {
    return false;
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .update(update)
    .eq('id', deviceId)
    .select()
    .single();

  if (!data || data === null || error) {
    return false;
  }

  setState({ user: data });
};
