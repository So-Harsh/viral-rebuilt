// All shops are invented. One entry feeds the sample website, the app and the main page. video: file name when it is ready.
const P='media/s/';
const SHOPS={
cake:{pick:'Cakes',name:'Laali Layers',kind:'cake shop',field:'#f3b4b0',ink:'#45101a',btn:'#8e1522',on:'#fff',font:'Chonburi',video:'video_cake.mp4',
 h:'A red velvet cake, layer by layer',sub:'Scroll and it opens. Three soaked sponges, two rings of cream, dark ganache and fruit on top.',
 parts:['Fruit and piped cream','Dark ganache, poured by hand','Red velvet, baked the same morning'],
 list:'This week',items:[['Red velvet','₹900',P+'cake_1798437803459.jpg','Half a kilo, serves six'],['Dark chocolate','₹1,000',P+'cake_1798437888313.jpg','Soft inside, a leaf on top'],['Chocolate slice','₹120',P+'cake_1798034510661.jpg','One slice, no party needed'],['Garden chocolate','₹1,100',P+'cake_1798054074901.jpg','With strawberries and sprinkles']],
 ask:'Order a cake',when:['Tomorrow','Friday','Saturday','Sunday'],opt:['½ kg','1 kg','2 kg'],optName:'Size',end:'Order by six in the evening, collect the next day.'},
cafe:{pick:'Coffee and food',name:'Slow Flame Kitchen',kind:'café and restaurant',field:'#12362f',ink:'#f7e6c4',btn:'#f2b544',on:'#1c1206',font:'Bowlby One',video:'video_cafe.mp4',
 h:'Coffee till noon. Fire after.',sub:'One small kitchen, one long bar. Come for the first cup, stay for dinner.',hero:P+'cafe_1798061443185.jpg',
 list:'From the bar',items:[['Flat white','₹160',P+'cafe_1798143759412.jpg','Two shots, silky milk'],['Layered latte','₹190',P+'cafe_1797718044722.jpg','Cold milk below, warm foam above'],['Yellow cup','₹140',P+'cafe_1797957714500.jpg','The small one regulars ask for'],['Take-away','₹150',P+'cafe_1798229240911.jpg','With a fresh croissant, ₹230']],
 ask:'Book a table',when:['Tonight','Tomorrow','Friday','Saturday'],opt:['2 people','4 people','6 people'],optName:'Table for',end:'Open 8 in the morning to 11 at night. Closed on Mondays.'},
sweets:{pick:'Sweets',name:'Ghee and Gold',kind:'sweet shop',field:'#f3a71b',ink:'#3a1604',btn:'#7a1d12',on:'#fff',font:'Chonburi',video:'video_sweets.mp4',
 h:'One is never enough',sub:'Made in small pans every morning. Mix your own box, we tie the ribbon.',hero:P+'sweets_1798294144323.jpg',
 list:'Fill your box',items:[['Coconut biscuits','₹420 a kilo',P+'sweets_1798294144323.jpg','Crisp outside, soft inside'],['Sugar-dipped sweets','₹360 a kilo',P+'sweets_1798114095271.jpg','Best on the day it is made'],['Counter mix','₹480 a kilo',P+'sweets_1797953862233.jpg','A little of everything'],['Festive plate','₹650',P+'sweets_1797397088966.jpg','For four guests']],
 ask:'Order a box',when:['Today','Tomorrow','Friday','Festival day'],opt:['½ kg','1 kg','2 kg'],optName:'Box',end:'Wedding or office order? Tell us how many boxes.'},
rooms:{pick:'Interiors',name:'Fourwall Interiors',kind:'interior studio',field:'#d5ddd6',ink:'#15302c',btn:'#a63a1c',on:'#fff',font:'Jost',video:'video_rooms.mp4',
 h:'Pull the line. The drawing becomes the room.',sub:'First you see your home as a drawing. Then we build exactly that.',before:P+'rooms_lines.jpg',after:P+'rooms_1798506107867.jpg',
 list:'Rooms with this look',items:[['Hall with a view','12 weeks',P+'rooms_1798506107541.jpg','Stone floor, cedar ceiling'],['Long table','8 weeks',P+'rooms_1798506107550.jpg','Kitchen and dining in one'],['Reading corner','5 weeks',P+'rooms_1798506107634.jpg','Low sofa, tall windows'],['City flat','9 weeks',P+'rooms_1798437937666.jpg','Curved chairs, warm wood']],
 ask:'Book a home visit',when:['Thursday','Friday','Saturday','Next week'],opt:['1 room','2 rooms','Whole home'],optName:'How much',end:'The first visit takes one hour. Bring your floor plan if you have one.'},
boutique:{pick:'Clothes',name:'Zari Street',kind:'boutique',field:'#c2185b',ink:'#fff3e2',btn:'#ff9d2e',on:'#3a0a1c',font:'Italiana',video:'video_boutique.mp4',
 h:'Orange, pink and a red door',sub:'Light festive sarees that are easy to walk, sit and dance in.',hero:P+'boutique_1796715246857.jpg',
 list:'The festive set',items:[['Marigold drape','₹3,400',P+'boutique_1796715245248.jpg','Pink silk, orange border'],['Garden steps','₹3,900',P+'boutique_1796715246979.jpg','With a stitched blouse'],['Evening gate','₹3,600',P+'boutique_1796715246169.jpg','Soft, no pins needed'],['Red door','₹4,200',P+'boutique_1796715246857.jpg','Hand-finished edge']],
 ask:'Book a fitting',when:['Today','Tomorrow','Saturday','Sunday'],opt:['Blouse','Saree','Both'],optName:'Fitting for',end:'Blouse stitching takes three days. Alterations are free.'}
};
const FONTS='https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..900&family=Figtree:wght@400..800&family=Chonburi&family=Bowlby+One&family=Italiana&family=Jost:wght@400..600&display=swap';
