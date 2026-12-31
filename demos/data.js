// Packages, features and demos. The hub page and every demo read from here, so change a price or a feature once.
const WA='60175141880';
const PACKS=[
 {n:'Essential',p:'RM1,500',w:'Customers just need your menu, hours and location.'},
 {n:'Growth',p:'RM2,800',w:'You take bookings or appointments.'},
 {n:'Premium',p:'RM4,800',w:'You take orders, or want a look nobody else has.'},
 {n:'Bespoke',p:'from RM9,000',w:'You have several branches, or an unusual idea.'}];
// id, name, what it does, first package that includes it (0 to 3), demo to open, 1 if it is a signature feature (Premium includes one). A list instead of a number shows a different value per package.
const FEATURES=[
 ['The basics',[
  ['pages','Pages','How big the website can be.',['One','Up to 5','Up to 8','As planned']],
  ['changes','Free changes','One change is one small edit. Fixing our own mistakes never counts.',['3','5','7','10']],
  ['phone','Made for phones first','Then checked on tablet and laptop.',0],
  ['wa','WhatsApp button, message already written','One tap and the customer is talking to you.',0,'ember/#visit'],
  ['prices','Menu or service list with prices','Easy to read, with no PDF to pinch and zoom.',0,'ember/#menu'],
  ['open','Open or closed, by the clock','Shows if you are open right now, and until when.',0,'spill/#visit'],
  ['bm','English and Bahasa Malaysia','One tap switches the whole site.',0,'spill/#lang'],
  ['map','Map, directions and Google reviews','Buttons that open your own Google listing.',0],
  ['share','Google and sharing setup','Your title, description and the picture people see when your link is sent.',0],
  ['domain','Your web address, connected','You buy it in your own name. We connect it.',0],
  ['hand','Checked by a person before launch','Then we walk you through everything.',0]]],
 ['Bookings and answers',[
  ['book','Booking that lands in your WhatsApp','Day, time and number of people, ready for you to confirm.',1,'ember/#seats'],
  ['staff','Pick a person, see the finish time','Adds up the services and shows when they will be done.',1,'strand/#book'],
  ['filter','Menu filters','Vegetarian, no seafood, no nuts.',1,'ember/#menu'],
  ['fits','"What fits my time?"','Customers say how long they have. The site shows what fits.',1,'stillwater/#time'],
  ['quote','Instant price estimate','A rough price in seconds, before they message you.',1,'plumb/#estimate'],
  ['ba','Before and after slider','They drag. You do not have to explain.',1,'plumb/#top'],
  ['gift','Gift vouchers','They add a name and a message, then send it to you to confirm.',1,'stillwater/#gift'],
  ['fresh','What is fresh right now','A board that follows your baking or serving times.',1,'spill/#fresh'],
  ['gallery','Photo gallery and delivery-app links','Your real photos, plus buttons to your GrabFood or foodpanda page.',1]]],
 ['Orders and your own look',[
  ['pos','Orders through your own POS','The order button opens your POS ordering page, if your POS has one.',2,'spill/#build'],
  ['look','Pictures and motion made for you','Nobody else gets the same ones.',2,'plumb/#top']]],
 ['One signature feature',[
  ['seat','Choose your exact seat','A picture of your own room, seen from above.',2,'ember/#seats',1],
  ['build','Build your own drink or dish','The screen changes with every choice.',2,'spill/#build',1],
  ['shade','Try a colour before you book','Hair, paint, fabric. Pick two and blend them.',2,'strand/#colour',1],
  ['spin','Spin a product, add a name','Turn it all the way round and see the engraving move with it.',2,'aurelle/#top',1],
  ['touch','A picture that reacts to touch','Water that ripples, light that moves.',2,'stillwater/#top',1]],
  'Premium includes one of these, made for your business. Want more than one? We quote the extra.'],
 ['For bigger businesses',[
  ['branch','A page for every branch','Each with its own hours, map and WhatsApp.',3],
  ['once','A feature we have never built before','Planned with you from zero, with a price before we start.',3]]]];
// Built and priced separately, because these keep running after launch
const BUILDS=[
 {id:'store',n:'Online Store',w:'Sell products and take payment on your own website.',d:'aurelle/#top',b:'Shop in the demo store',l:['Product pages with sizes, options and stock','Bag, discount codes and delivery rates by area','Cards, FPX and e-wallets, through a payment company','A screen where you see orders and update stock','Order confirmation and status for the customer','A lesson on running it yourself'],
  r:'The payment account is in your name and the money goes to you. Card details stay with the payment company. We never see them.',c:['Store hosting','Payment fees on each sale','Monthly care plan']},
 {id:'portal',n:'Member Portal',w:'Logins, dashboards and a database for your members, students or creators.',d:'offbeat/#top',b:'Open the demo dashboard',l:['Sign-in for members, staff and owner, each seeing only their part','A dashboard to publish, manage members and track income','Content only paying members can open','A database with automatic daily backups','Two-step sign-in and a record of who did what','A security check before launch'],
  r:'It holds personal data, so we use an established login and database service and keep it updated. That is why it needs a care plan.',c:['Login and database hosting','Monthly care plan']}];
const DEMOS=[
 {id:'ember',n:'Ember Room',t:'Restaurant',h:'Choose your exact seat',f:['seat','book','filter','prices','open','wa','bm'],p:2},
 {id:'spill',n:'Spill',t:'Café',h:'Fill the screen with your drink',f:['build','pos','fresh','open','bm'],p:2},
 {id:'strand',n:'Strand',t:'Hair salon',h:'Try a colour on',f:['shade','staff','book','prices','bm'],p:2},
 {id:'stillwater',n:'Stillwater',t:'Spa',h:'Touch the water',f:['touch','fits','gift','book','bm'],p:2},
 {id:'plumb',n:'Plumb',t:'Renovation and services',h:'Drag from empty to finished',f:['ba','quote','look','book','bm'],p:2},
 {id:'aurelle',n:'Aurelle',t:'Online store',h:'Spin it, engrave it, check out',f:['spin','look','bm'],b:'store'},
 {id:'offbeat',n:'Offbeat',t:'Members and creators',h:'Publish here, it appears there',f:['bm'],b:'portal'}];
const feat=id=>FEATURES.flatMap(g=>g[1]).find(f=>f[0]==id);
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
// Add-ons for build/. Prices in RM, one time. in: first package that already includes it. max: how many can be added. from: a starting price. q: quoted.
const ADDONS=[
 ['More website',[
  {id:'page',n:'Extra page',d:'Designed for its own job, not copied from another page.',p:550,max:10,not:3},
  {id:'chg',n:'3 more free changes',d:'For people who like to polish.',p:300,not:3},
  {id:'move',n:'Move your old website over',d:'We bring your words and pictures across and tidy them up.',p:450}]],
 ['Orders and looks',[
  {id:'pos',n:'Orders through your own POS',d:'The order button opens your POS ordering page, if your POS has one.',p:900,in:2,t:'spill/#build'},
  {id:'look',n:'Pictures and motion made for you',d:'Nobody else gets the same ones.',p:1000,in:2,t:'plumb/#top'}]],
 ['Signature features',[
  {id:'seat',n:'Choose your exact seat',d:'Your own room, seen from above.',p:1200,sig:1,t:'ember/#seats'},
  {id:'build',n:'Build your own drink or dish',d:'The screen changes with every choice.',p:1200,sig:1,t:'spill/#build'},
  {id:'shade',n:'Try a colour before you book',d:'Hair, paint or fabric.',p:1200,sig:1,t:'strand/#colour'},
  {id:'spin',n:'Spin a product, add a name',d:'All the way round, engraving included.',p:1200,sig:1,t:'aurelle/#top'},
  {id:'touch',n:'A picture that reacts to touch',d:'Water that ripples, light that moves.',p:1200,sig:1,t:'stillwater/#top'}]],
 ['Words and pictures',[
  {id:'copy',n:'We write all the words',d:'In English and Bahasa Malaysia. You check them before launch.',p:650},
  {id:'photo',n:'Clean up 20 of your photos',d:'Brighter, straighter and matching. Still your real photos.',p:280,max:5},
  {id:'items',n:'Add 25 more menu items or products',d:'Names, prices and photos, typed in for you.',p:250,max:8},
  {id:'menu',n:'Menu design',d:'Design only. Printing is separate.',p:350,from:1},
  {id:'logo',n:'Logo refresh',d:'Your logo, cleaned up and ready for every size.',p:800,from:1}]],
 ['Getting found',[
  {id:'seo',n:'Google search setup (SEO)',d:'Goes beyond the basics in every package. Nobody can honestly promise first place.',p:600,from:1},
  {id:'cards',n:'5 tap cards',d:'Customers tap their phone and your Google reviews or socials open.',p:120,max:3}]],
 ['The big ones',[
  {id:'store',n:'Online store',d:'Bag, checkout and stock.',q:1,t:'aurelle/#top'},
  {id:'portal',n:'Logins, dashboard and database',d:'For members, staff or creators.',q:1,t:'offbeat/#top'}]]];
