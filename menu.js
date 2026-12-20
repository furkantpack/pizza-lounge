// Zentrum · Preise in Cent, Nummern wie in der gedruckten Karte
const menu = [];
function section(title, note, rows) {
  menu.push({title, note, rows:rows.map(([name,price,description='',choices=[]])=>({name,price,description,choices}))});
}
const toppings = [
  [300,'Paprika,Champignons,Zwiebeln,Spinat,Oliven,Ananas,Peperoni,Frische Tomaten,Mais'],
  [400,'Thunfisch,Schinken,Salami,Doppelt Käse,Parmesan,Hollandaise'],
  [600,'Krabben,Meeresfrüchte,Garnelen,Hähnchen']
].flatMap(([price,list])=>list.split(',').map(name=>({name,price})));
const lunchDrink=['Getränk · 0,2 l','Cola','Wasser','Fanta','Sprite'];
section('Mittagsangebot','Mo–Fr 13–17 Uhr · Sa–So 14–17 Uhr',[
 ['Pasta-Menü',1000,'Mit Beilagensalat und Softdrink',[['Sauce','Napoli','Sahnesauce'],lunchDrink]],
 ['Pizza-Menü',1000,'Mit Beilagensalat und Softdrink',[['Pizza','Margherita','Salami','Funghi','Schinken','Tonno','Spinat'],lunchDrink]],
 ['Currywurst',1000,'Mit Pommes und Softdrink',[lunchDrink]]
]);
section('Antipasti','',[
 ['1 Bruschetta',790,'5 Scheiben mit frischen Tomaten, roten Zwiebeln und Parmesan'],
 ['2 Gambas',1490,'In Knoblauch-Tomatensoße mit Pizzabrötchen'],
 ['3 Tomate Mozzarella',1490,'Olivenöl, Balsamico und frischer Parmesan'],
 ['4 Carpaccio',1490,'Rucola, Olivenöl, Balsamico und frischer Parmesan']
]);
section('Pizza','Mit Tomatensauce, Mozzarella und feinem Parmesan',[
 ['5 Margherita',950,'Tomatensauce und Mozzarella'],
 ['6 Salami',1090,'Salami'],['7 Prosciutto',1090,'Hinterkochschinken'],
 ['8 Tonno',1090,'Thunfisch'],['9 Funghi',1090,'Frische Champignons'],
 ['10 Spinaci',1090,'Frischer Spinat'],['11 Diavolo',1150,'Salami und frische rote Peperoni'],
 ['12 Calabresa',1150,'Thunfisch und rote Zwiebeln'],['13 Hawaii',1150,'Hinterkochschinken und Ananas'],
 ['14 Inferno',1150,'Salami und frische Champignons'],
 ['19 Calzone',1250,'Hinterkochschinken, Thunfisch und Champignons'],
 ['23 Pesto',1250,'Pesto, frische Tomaten und Basilikum'],
 ['24 Mista',1300,'Salami, Hinterkochschinken, Champignons und Thunfisch'],
 ['27 Gamberetti',1400,'Krabben und Knoblauch'],['28 Frutti di Mari',1400,'Meeresfrüchte und Knoblauch'],
 ['30 Vegetariana',1400,'Paprika, Broccoli, Champignons, rote Zwiebeln und Oliven'],
 ['33 Italia',1600,'Parmaschinken, Parmesan und Rucola']
]);
section('Familienpizza','',[['XL Familienpizza · 50 cm',1800,'Tomatensauce und Mozzarella · Extras nach Wahl']]);
section('Pasta','',[
 ['72 Tortellini',1390,'Spinat in Gorgonzola-Sahnesauce'],
 ['73 Lasagne',1390,'Rinderhackfleisch'],['74 Lasagne Spezial',1490,'Rinderhackfleisch, Hinterkochschinken und Spinat'],
 ['75 Spaghetti Navona',1490,'Champignons, Zwiebeln, Hähnchen und Sahnesauce'],
 ['76 Spaghetti Carbonara',1490,'Speck, Ei, Parmesan und Sahnesauce'],
 ['77 Hähnchengeschnetzeltes',1890,'Penne, Champignons, Hähnchen, Sahnesauce und gemischter Salat'],
 ['78 Spaghetti Lounge',1890,'Garnelen, Cherrytomaten, Rucola und Knoblauch'],
 ['79 Spaghetti Lachs',2190,'Lachs, Spinat und Sahnesauce'],
 ['80 Spaghetti Bolognese',1490,'Rinderhackfleisch'],['81 Spaghetti Aglio e Olio',1290,'Knoblauch, Olivenöl und frische rote Peperoni']
]);
section('Salat','Dazu 3 Pizzabrötchen und Kräuterbutter',[
 ['93 Gemischter Salat',990,'Grüner Salat, Tomaten, Gurken, Mais, Möhren und Joghurtdressing'],
 ['94 Insalata Capricciosa',1190,'Hinterkochschinken, Thunfisch, Mozzarella und Joghurtdressing'],
 ['95 Insalata Hawaii',1190,'Hinterkochschinken, Ananas, Mozzarella und Joghurtdressing'],
 ['96 Insalata Mozzarella',1290,'Mozzarella, Olivenöl, Balsamicoessig und Rucola'],
 ['97 Insalata Borussia',1390,'Hinterkochschinken, Zwiebeln, Thunfisch, Mais, Ei und Joghurtdressing'],
 ['98 Insalata Lounge',1590,'Gebratene Paprika, Zwiebeln, Hähnchen und Joghurtdressing'],
 ['100 Insalata Garnele',1890,'Garnelen und Joghurtdressing'],
 ['101 Insalata Ziegenkäse',1890,'Gebratener Ziegenkäse, Honig, Walnüsse und Joghurtdressing']
]);
const sides='Mit Pommes frites und Beilagensalat';
section('Schnitzel',sides,[
 ['102 Schnitzel Wiener Art',1690,'Mit Zitrone'],['103 Hollandaise Schnitzel',1790,'Sauce Hollandaise'],
 ['104 Jäger Schnitzel',1790,'Champignon-Rahm-Sauce'],['105 Zingara Schnitzel',1790,'Paprika, Zwiebeln und Tomatensauce'],
 ['106 Holzfäller Schnitzel',1890,'Roher Schinken und Spiegelei'],['107 Florentina Schnitzel',1990,'Spinat-Sahnesauce, mit Käse überbacken']
]);
section('Steak',sides,[
 ['119 Schweinerückensteak',1690,'Schmorzwiebeln'],['120 Hähnchensteak',1790,'Sauce Hollandaise'],
 ['121 Rinderhüftsteak „Natur“',2490,'Kräuterbutter'],['122 Rinderhüftsteak „Rösti“',2690,'Schmorzwiebeln'],
 ['123 Rinderhüftsteak „Jäger“',2690,'Champignon-Rahm-Sauce']
]);
section('Dessert','',[['Tiramisu',790,'Hausgemacht'],['Schokosoufflé',790]]);
const water=[['Wasser','Still','Sprudel']];
section('Softdrinks','',[
 ['Softdrink',350,'0,2 l',[['Sorte','Coca-Cola','Cola Zero','Fanta','Sprite','Mezzo Mix']]],
 ['Tafelwasser',350,'0,3 l',water],['Tafelwasser',650,'0,7 l',water],
 ['Fuze Tea',390,'0,2 l',[['Sorte','Pfirsich','Zitrone']]],
 ['Vio Schorle',450,'0,2 l',[['Sorte','Apfel','Rhabarber','Johannisbeere']]],['Vitamalz',400,'0,33 l']
]);
const pils=[['Sorte','Pils','Radler']];
section('Bier','',[
 ['Bitburger vom Fass',200,'0,2 l',pils],['Bitburger vom Fass',390,'0,4 l',pils],
 ['Bolten Alt Bügelflasche',400,'0,33 l'],['Reissdorf Kölsch',400,'0,33 l'],
 ['Benediktiner Weizen',490,'0,5 l'],['Benediktiner Weizen 0,0',490,'0,5 l'],['Bitburger 0,0',400,'0,33 l',pils]
]);
section('Warme Getränke','',[
 ['Espresso',250],['Espresso Macchiato',290],['Kaffee Crema',300],['Heiße Schokolade',400],
 ['Milchkaffee',400],['Cappuccino',400],['Latte Macchiato',450],['Tee',300,'',[['Sorte','Pfefferminz','Kamille','Früchte']]]
]);
section('Wein','',[
 ['Primitivo','Rotwein · trocken',790,2690],['Montepulciano','Rotwein · trocken',490,1690],
 ['Lambrusco','Rotwein',490,1690],['TIMO Vermentino','Weißwein · trocken',790,2690],
 ['Pinot Grigio','Weißwein · trocken',490,1690],['Mosel Qualitätswein','Weißwein · lieblich',490,1690],
 ['Weißweinschorle'],['Primitivo Rosato','Rosé · trocken',790,2690]
].flatMap(([name,type,glass,bottle])=>glass?[[name,glass,type+' · 0,2 l'],[name,bottle,type+' · 0,75 l']]:[[name,690,'0,3 l']]));
section('Aperitif & Longdrink','',[
 ['Aperol Spritz',790],['Limoncello Spritz',790],['Gin Tonic',790],['Piña Colada',790],
 ['Campari Orange',590],['Sonnenuntergang',790],['Negroni',690],['Bellini',790]
]);
section('Spirituosen','',[
 ['Ramazzotti auf Eis',490,'4 cl'],['Averna',490,'4 cl'],['Grappa Cru',490,'2 cl'],['Grappa Oro',490,'2 cl'],
 ['Yeni Rakı',490,'4 cl'],['Rakı Tekirdağ',590,'4 cl'],['Baileys auf Eis',490,'4 cl'],
 ...['Three Sixty Vodka','Smirnoff Vodka','Jägermeister','Ouzo','Sambuca','Limoncello'].map(name=>[name,290,'2 cl'])
]);
section('Whisky','Alle Sorten · 4 cl',[
 ['Suntory Whisky Toki',790],["Jack Daniel’s Gentleman Jack",690],['Paul & Virginie',690],['Monkey Shoulder',690],
 ['Dimple 15 Jahre Edition',990],['Maker’s Mark',590],['Glenmorangie 12 Years „The Original“',790],
 ['Jameson Irish Whisky',790],['Connemara Original',590],['Chivas Regal 12 Years Old',490],['Red Label',390],['Jim Beam',390]
]);

const products=menu.flatMap((group,category)=>group.rows.map(item=>({...item,category})));
const specialId=products.length;
const specials=['Wiener Schnitzel','Jägerschnitzel mit Champignon-Rahm-Sauce','Zingara-Schnitzel mit Paprika, Zwiebeln und Tomatensauce','Schnitzel Hollandaise'];
products.push({name:'Schnitzel-Montag',category:7,price:1590,special:true,
 description:'Mit Pommes und Salat · Montags 17–21 Uhr',choices:[['Schnitzel',...specials]]});
function availableSlots(isLunch,monday){
 const parts=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());
 const t=Object.fromEntries(parts.map(({type,value})=>[type,Number(value)]));
 const berlin=new Date(t.year,t.month-1,t.day,t.hour,t.minute);
 const result=[];
 if(isLunch&&monday)return [];
 for(let day=0;day<(monday?8:7);day++){
  const date=new Date(berlin);
  date.setDate(date.getDate()+day);
  if(monday&&date.getDay()!==1)continue;
  const weekend=[0,6].includes(date.getDay());
  const end=isLunch?17:weekend?22:21;
  const label=['So.','Mo.','Di.','Mi.','Do.','Fr.','Sa.'][date.getDay()]+' '+String(date.getDate()).padStart(2,'0')+'.'+String(date.getMonth()+1).padStart(2,'0')+'.';
  for(let h=monday?17:weekend?14:13;h<end;h++)for(let m=0;m<60;m+=15){
    date.setHours(h,m,0,0);
    if(date>berlin)result.push(label+' · '+h+':'+String(m).padStart(2,'0')+' Uhr');
  }
 }
 return result;
}

if(typeof module!=="undefined") module.exports={products,toppings,availableSlots};
