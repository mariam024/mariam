// Single source of truth. Edit HEX values here; the site AND the /palette page update.
export const tokens = {
  light: {
    bg:['Cream','#FFF9EF','Background'], surface:['White','#FFFFFF','Surface (cards)'], soft:['Powder Blue','#DCEBFF','Soft section fill'],
    primary:['Cobalt','#2F6BFF','Primary'], primaryText:['On Cobalt','#FFFFFF','Text on primary'], secondary:['Sky','#8EC5FF','Secondary'],
    navy:['Deep Navy','#0F2347','Heading text / strong contrast'], text:['Ink Blue','#2B3F63','Body text'], muted:['Slate Blue','#5B6E8F','Muted text'],
    border:['Mist','#C9DAF2','Border'], accent:['Coral','#FF7A66','Accent'], accent2:['Sunshine','#FFC857','Accent 2'] },
  dark: {
    bg:['Midnight','#0B1830','Background'], surface:['Ink Navy','#13264A','Surface (cards)'], soft:['Deep Sea','#183563','Soft section fill'],
    primary:['Bright Sky','#6FA8FF','Primary'], primaryText:['On Sky','#08162E','Text on primary'], secondary:['Steel Blue','#3F78C8','Secondary'],
    navy:['Frost','#F2F7FF','Heading text / strong contrast'], text:['Pale Blue','#C8D8F2','Body text'], muted:['Fog Blue','#8CA3C7','Muted text'],
    border:['Night Line','#27427A','Border'], accent:['Soft Coral','#FF8F7E','Accent'], accent2:['Warm Gold','#FFD27A','Accent 2'] }
};
export const applyTheme = (mode) => {
  const r = document.documentElement; r.dataset.theme = mode;
  Object.entries(tokens[mode]).forEach(([k, v]) => r.style.setProperty(`--${k}`, v[1]));
};
