// src/utils/storage.js
const PREFIX = "jb_rank_";

export function getRanking(gameKey) {
  try { return JSON.parse(localStorage.getItem(PREFIX + gameKey)) || []; }
  catch { return []; }
}

export function pushRanking(gameKey, record) {
  const list = getRanking(gameKey);
  list.push(record);
  list.sort((a,b)=> Number(b.score||0) - Number(a.score||0));
  localStorage.setItem(PREFIX + gameKey, JSON.stringify(list.slice(0,100)));
  return list.slice(0,100);
}