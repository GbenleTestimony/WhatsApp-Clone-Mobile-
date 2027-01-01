import * as SecureStore from "expo-secure-store";

type kvprops = {
  key: string;
  value: string;
};
export async function setskvstore({ key, value }: kvprops) {
  await SecureStore.setItemAsync(key, value);
}
export async function getskvstore({
  key,
}: {
  key: string;
}): Promise<string | null> {
  const value = await SecureStore.getItemAsync(key);
  return value;
}
export async function delskvstore({ key }: { key: string }) {
  await SecureStore.deleteItemAsync(key);
}
