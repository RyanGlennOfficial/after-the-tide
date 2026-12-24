// Original authored letter content and permanent save/reward aliases.
// Neither current district ordering nor the selected bench defines identity.
const CLASSIC=Object.freeze({
 wildlands:Object.freeze({id:'letter-0',title:'A note from a visitor',text:'I came here with a hurried list. The best part was the hour I spent sitting beside the path, watching the day change. You do not have to see everything today.'}),
 'great-aviary':Object.freeze({id:'letter-1',title:'A keeper’s pocket note',text:'A good sanctuary visit is made of small moments: a patient hello, a quiet look, and giving every animal the room to choose.'}),
 'world-ocean':Object.freeze({id:'letter-2',title:'A postcard never mailed',text:'The water sounds different when the crowd thins out. I hope you find a corner of the park that feels like it belongs just to you.'}),
 'hidden-kingdom':Object.freeze({id:'letter-3',title:'A folded garden letter',text:'Someone planted this garden for the people who needed a gentle place to pause. If that is you today, this little patch of shade is yours.'}),
 'celestial-observatory':Object.freeze({id:'letter-4',title:'A message beneath the stars',text:'When you reach the observatory, look back once before you look up. You have already crossed a whole world to get here.'})
});
export function classicHiddenLetter(regionId){return Object.hasOwn(CLASSIC,regionId)?CLASSIC[regionId]:null}
