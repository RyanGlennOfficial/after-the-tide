// Classic quiz identities/answers/rewards are authored content, not district array indices.
const QUIZZES=Object.freeze({
 wildlands:Object.freeze({key:'family-herd',id:'quiz-0',question:Object.freeze(['Which animal lives in a family herd?','African elephant','Jellyfish','Barn owl',0]),reward:'cap'}),
 'great-aviary':Object.freeze({key:'hummingbird-nectar',id:'quiz-1',question:Object.freeze(['What do hummingbirds feed on?','Seaweed','Nectar','Grass',1]),reward:'binocs'}),
 'world-ocean':Object.freeze({key:'kelp-algae',id:'quiz-2',question:Object.freeze(['What is kelp?','A bird','A reptile','A large brown algae',2]),reward:'fishpin'}),
 'hidden-kingdom':Object.freeze({key:'bat-benefits',id:'quiz-3',question:Object.freeze(['Why are many bats important?','Pollination and insect control','They grow coral','They make sea ice',0]),reward:'scarf'}),
 'celestial-observatory':Object.freeze({key:'iss-definition',id:'quiz-4',question:Object.freeze(['What is the ISS?','A star','An orbiting space station','A planet',1]),reward:'star'})
});
const legacy=new Map(Object.values(QUIZZES).map(q=>[q.key,q.id]));
export function classicQuiz(regionId){return Object.hasOwn(QUIZZES,regionId)?QUIZZES[regionId]:null}
export function quizSaveId(key){if(typeof key!=='string'||!/^[a-z][a-z0-9-]{0,99}$/.test(key))throw new TypeError('Quiz requires an authored stable key');return legacy.get(key)??'quiz-'+key}
export function quizQuestTarget(region,index,amenities){
 const historical=classicQuiz(region.id);
 const authored=region.population?.socialQuests?.find(q=>q.type==='quiz')?.targetQuizId;
 const id=historical?.id??(authored!==undefined?quizSaveId(authored):null);
 if(id){const matches=amenities.filter(a=>a.kind==='mini'&&a.id===id);if(matches.length!==1)throw new Error('Required quiz target must be placed exactly once: '+id);return matches[0]}
 const local=amenities.filter(a=>a.kind==='mini'&&a.zone===index);
 if(local.length>1)throw new Error('Ambiguous quiz quest target; author targetQuizId for '+region.id);
 return local[0]??null;
}
