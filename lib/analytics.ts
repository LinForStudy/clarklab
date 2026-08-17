export type AnalyticsEvent="view_project"|"start_game"|"fullscreen_game"|"fish_mode_game"|"close_fish_mode_game"|"open_tool"|"external_open"|"contact_click";

type AnalyticsData=Record<string,string|number>;

type UmamiWindow=Window&{umami?:{track?:(event:string,data?:AnalyticsData)=>void}};

export function trackEvent(event:AnalyticsEvent,data?:AnalyticsData){
  if(typeof window==="undefined")return;
  const umami=(window as UmamiWindow).umami;
  if(!umami?.track)return;
  try{umami.track(event,data);}catch{ /* analytics must never break the product */ }
}