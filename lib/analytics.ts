export type AnalyticsEvent="view_project"|"start_game"|"fullscreen_game"|"fish_mode_game"|"close_fish_mode_game"|"open_tool"|"external_open"|"contact_click";

type AnalyticsData=Record<string,string|number>;

type UmamiWindow=Window&{umami?:{track?:(event:string,data?:AnalyticsData)=>void}};

export function trackEvent(event:AnalyticsEvent,data?:AnalyticsData){
  if(typeof window==="undefined")return;
  const umami=(window as UmamiWindow).umami;
  if(umami?.track){try{umami.track(event,data);}catch{ /* analytics must never break the product */ }}

  const project=typeof data?.project === "string" ? data.project : null;
  const mapped:Record<string,"project_view"|"tool_open"|"game_play">={view_project:"project_view",open_tool:"tool_open",start_game:"game_play"};
  const eventType=mapped[event];
  if(project&&eventType){void fetch("/api/analytics/events",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({eventType,contentKind:"project",contentSlug:project})}).catch(()=>undefined);}
}