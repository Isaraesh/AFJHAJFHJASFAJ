/* Editable scenes, schedules and hidden notes. Images are relative to u/.
 * Leave image paths blank for the built-in SVG/CSS placeholders.
 * Scene backgrounds: 1800x1060. Characters: 512x512 transparent, same alignment.
 */
window.TIME_MACHINE_CONTENT={
  drawerImage:'time-art/drawer-toy.png',
  blanketImage:'time-art/bed-blanket.png',ellaImage:'time-art/ella-under-bed.png',
  noteImage:'capsule-art/letter.png',
  // Authored room: feet anchors and canvas dimensions are percentages of 1800 x 1060.
  // Bed heads use the same ground anchor, with a separate vertical placement offset.
  // Optional lighting artwork: enter a path when ready; blank/missing files use the current image.
  blanketImages:{dusk:'',night:'time-art/bed-blanket_night.png'},
  drawerImages:{dusk:'time-art/drawer-toy_dusk.png',night:'time-art/drawer-toy_night.png'},
  artLayout:{
    poses:{idle:{x:56.5,y:91.5,width:19.5,height:50},escape:{x:56.5,y:91.5,width:19.5,height:50},pc:{x:84.9,y:75.8,width:13.9,height:35.4},window:{x:66.95,y:85.4,width:19.5,height:50},sleep:{x:27.7,y:88,width:14.2222,height:18.1132,offsetY:-28.4},phone:{x:27.7,y:88,width:14.2222,height:18.1132,offsetY:-28.4}},
    blanket:{left:14.6667,top:53.3962,width:37.7222,height:28.2075},
    clock:{left:17.9,top:12.3,width:4.5},
    drawer:{left:45.78,top:57.36,width:17.78,height:16.98},
    drawerHitbox:{left:49.7,top:60.8,width:9,height:15.7},
    underBed:{left:28.25,top:79.2,width:11.5,height:13.8},
    underBedHitbox:{left:15,top:80,width:37,height:9}
  },
  cities:[
    {id:'london',name:'London',zone:'Europe/London',wake:9,sleep:4,phone:{at:'03:45',durationMinutes:30},color:'#d7a9c3',weather:['clear','cloud','rain','clear'],images:{day:'time-art/vanessa-room-day.png',dusk:'time-art/vanessa-room-dusk.png',night:'time-art/vanessa-room-night.png'},character:{idle:'time-art/vanessa-room-idle.png',sleep:'time-art/vanessa-room-sleep.png',phone:'time-art/vanessa-room-phone.png',pc:'time-art/vanessa-room-pc.png',window:'time-art/vanessa-room-window.png',escape:'time-art/vanessa-room-escape.png'}},
    {id:'vancouver',name:'Vancouver',zone:'America/Vancouver',wake:7,sleep:0,color:'#9dbdce',weather:['cloud','clear','rain','clear'],utcAfter:{from:'2026-03-09T00:00:00Z',minutes:-420},images:{day:'',dusk:'',night:''},character:{idle:'',sleep:'',breakfast:'',wave:''}}
  ],
  completionLetter:{title:'You found every little letter',text:'[Write your special reward letter for Ella here. This appears after she finds all the hidden notes.]'},
  // Optional angry-face pose, aligned to the standing 512 x 768 canvas.
  helloCloseupImage:'time-art/vanessa-room-angry.png?v=5562a23d3e',
  hello:'A tiny hello, all the way across the distance.',
  messages:[
    {id:'morning-note',city:'london',from:'09:00',until:'10:00',position:{x:9,y:78},title:'A morning note',text:'[Write a good-morning message, an inside joke, or something to start the day.]'},
    {id:'afternoon-note',city:'london',from:'13:00',until:'14:00',position:{x:75,y:63},title:'An afternoon delivery',text:'[A little memory or a ridiculous thing you want her to remember.]'},
    {id:'evening-note',city:'london',from:'21:30',until:'22:30',position:{x:73,y:77},title:'Something for the evening',text:'[Write a secret message for this part of her day.]'},
    {id:'night-note',city:'london',from:'04:00',until:'05:00',position:{x:41,y:53},title:'Before the lights go out',text:'[A good-night note. Or a terrible joke. Both are valid.]'}
  ]
};

