export const BUSINESS_TABS=['Business Studio','My Team','Locations'];
export const TEAM_ROLES=['Manager','Editor','Support','Professional'];
export function saveBusinessRecord(state,kind,input){
 if(!['team','locations'].includes(kind))throw Error('Invalid section');
 const clean=(v,n=120)=>String(v??'').trim().slice(0,n);
 const id=clean(input.id),name=clean(input.name);if(!id||!name)throw Error('Name is required');
 let record={id,name,active:!!input.active};
 if(kind==='team'){if(!TEAM_ROLES.includes(input.role))throw Error('Choose a team role');record={...record,role:input.role,specialty:clean(input.specialty),locationId:clean(input.locationId)};if(record.locationId&&!state.locations?.some(x=>x.id===record.locationId))throw Error('Unknown location');}
 else {const city=clean(input.city),country=clean(input.country);if(!city||!country)throw Error('City and country are required');record={...record,city,country,hours:clean(input.hours),publicLocation:!!input.publicLocation};}
 return {...state,[kind]:[...(state[kind]||[]).filter(x=>x.id!==id),record]};
}
export function removeBusinessRecord(state,kind,id){if(!['team','locations'].includes(kind))throw Error('Invalid section');if(kind==='locations'&&state.team?.some(x=>x.locationId===id))throw Error('Remove team location assignments first');return {...state,[kind]:(state[kind]||[]).filter(x=>x.id!==id)}}
export function publicLocations(state){return (state.locations||[]).filter(x=>x.active&&x.publicLocation).map(({id,name,city,country,hours})=>({id,name,city,country,hours}));}
