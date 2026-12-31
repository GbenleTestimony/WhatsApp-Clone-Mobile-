import Storage from "expo-sqlite/kv-store";

type kvprops = {
  key: string;
  value: string;
};
export async function setkvstore({ key, value }: kvprops) {
  await Storage.setItem(key, value);
}
export async function getkvstore({
  key,
}: {
  key: string;
}): Promise<string | null> {
  const value = await Storage.getItem(key);
  return value;
}
export async function delkvstore({ key }: { key: string }) {
  await Storage.removeItem(key);
}
