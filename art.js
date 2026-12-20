// Original line illustrations for the two locations and menu groups.
function panorama(country){
 const house=(x,y,w)=>`<g transform="translate(${x} ${y})"><path fill="var(--wall)" d="M0 70V0L${w/2} -17 ${w} 0V70Z"/><path d="M-3 2L${w/2} -20 ${w+3} 2M0 25H${w}M7 10v7m${w-14} -7v7M7 32v8m${w-14} -8v8"/></g>`;
 const trees=(x,y)=>`<g transform="translate(${x} ${y})"><path fill="var(--shade)" d="M0 38Q-17 37 -9 19Q0 -19 9 19Q17 37 0 38Z"/><path d="M0 49V20m0 12 -5 -5"/></g>`;
 return `<svg class="scene ${country?'country':''}" viewBox="0 0 480 116" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <circle cx="${country?288:368}" cy="60" r="39" fill="var(--sun)" stroke="none"/>
 <path d="M70 31q6-3 10 3 3-7 11-6M89 18q5-2 8 3 2-5 8-5M194 43q5-2 8 3 2-5 8-5M405 23q5-2 8 3 2-5 8-5"/>
 <path d="M12 56h47m-26-5h12m107-32h35m-44 4h16m271 16h26"/>
 ${country?`
 <path fill="var(--wall)" d="M-5 81Q58 39 171 78T485 61V120H-5Z"/>
 ${house(143,76,37)}${house(174,83,27)}${trees(135,50)}${trees(211,55)}${trees(445,40)}${trees(467,50)}
 <path fill="var(--wall)" d="M312 102 324 41Q336 15 348 41L360 102Z"/>
 <path fill="var(--shade)" d="M319 43Q336 8 353 43ZM330 100V85q6-9 12 0v15"/>
 <g transform="translate(336 48) rotate(32)">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" fill="var(--wall)" d="M0 0V-49h-9v35h9m-9-6h9m-9-7h9m-9-7h9m-9-7h9"/>`).join('')}<circle r="4" fill="currentColor"/></g>
 <path fill="var(--shade)" d="M-5 76Q103 63 252 96T485 80V120H-5Z"/>
 <path fill="var(--wall)" d="M-5 111Q103 82 206 103Q325 73 485 101V120H-5Z"/>
 <path d="M35 116Q120 91 215 107M170 116Q301 81 451 105M246 116Q330 90 474 111M344 116Q370 99 425 116"/>`:`
 ${house(0,83,32)}${house(31,68,34)}${house(65,86,42)}${trees(114,56)}${house(128,78,32)}${house(161,90,36)}
 <path fill="var(--wall)" d="M222 110V70L250 45H310V110Z"/><path fill="var(--shade)" d="M217 72L249 44H309L328 72Z"/>
 <path fill="var(--wall)" d="M284 105V46L303 10L322 46V105Z"/><path fill="var(--shade)" d="M281 47L303 10L325 47ZM303 10V1"/>
 <circle cx="303" cy="58" r="7"/><path d="M303 54v4l4 2M284 70h38M235 93V81q5-10 10 0v12m10 0V81q5-10 10 0v12M298 99V82q5-12 10 0v17"/>
 ${trees(208,55)}${house(323,76,40)}${house(363,85,32)}${house(395,64,43)}${trees(449,50)}${house(460,74,34)}
 <path fill="var(--shade)" d="M-5 104Q128 97 257 104T485 101V120H-5Z"/><path d="M15 111h92m24 0h19m131 1h82m28-3h24"/>`}
 </svg>`;
}
const pizzaArt='M9 19Q30 2 55 18L34 56Z M12 24Q30 11 51 24 M29 29a4 4 0 1 1-8 0 4 4 0 1 1 8 0M41 35a4 4 0 1 1-8 0 4 4 0 1 1 8 0M36 22l4 2M31 43l1 2';
const pastaArt='M5 32h54Q54 51 32 51T5 32ZM22 54h20M12 32q1-18 17-11 13-9 23 10M17 31q4-14 17 0m-12 0q2-6 7 0m2-8q10-2 15 8m-11-5 5 5M35 16 50 5m-8 13L55 7m-17 9L52 6';
const glassArt='M13 18H48L43 54H18ZM16 29Q23 26 31 29T46 29M32 36 42 8H55M22 35l6 2-2 7-6-2Z';
const wineArt='M16 8H48Q55 37 32 37T16 8ZM15 21Q24 16 32 21T49 21M32 37V55m-12 0h24';
const artPaths=[
 pastaArt,
 'M7 36 39 14Q50 9 57 23L54 32 24 53Q14 57 7 45ZM7 36Q16 32 24 44L57 23M24 44V53M19 30l6 2 4-6-7-1ZM34 21l5 3 4-4-4-3Z',
 pizzaArt,
 'M32 32 56 21A26 26 0 1 0 56 43ZM37 32l21-8q4 8 0 16ZM32 9V32L14 17M32 32H7M32 32 14 49M32 32V57M22 34a4 4 0 1 1-8 0 4 4 0 1 1 8 0M43 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 pastaArt,
 'M6 30H58Q53 54 32 54T6 30ZM12 30Q1 14 16 17Q19 2 31 18Q44 3 46 17Q62 12 51 30M19 30q-2-14 11-4l4 4M39 30q-3-7 9-10M28 15l4 9',
 'M8 40Q0 21 24 17Q43 10 53 24T39 50Q17 59 8 40ZM11 35Q16 21 28 22M20 40l2-2m10-5 3-2m2 12 3-2M39 8l17 11Q43 30 39 8Z',
 'M8 39Q8 21 27 13T55 23Q63 43 37 50T8 39ZM16 39Q15 25 33 21T48 32Q46 41 34 39T16 39ZM22 27l11 12m-5-16 13 14m-5-15 10 10',
 'M8 30 44 14Q56 19 56 29V49H8ZM8 30H56M8 37H56M8 43H56M29 20q-6-11 4-12t4 10',
 glassArt,
 'M12 21H43V53H12ZM43 25Q63 20 55 38Q51 44 43 42M20 28v17m8-17v17m8-17v17M12 21Q3 9 18 11Q25 1 33 11Q50 5 43 21',
 'M9 24H46V34Q44 49 28 49T9 34ZM46 27Q61 24 54 36L44 39M7 53H51M22 18Q16 14 23 8M32 18Q26 14 33 8',
 wineArt,'M7 18H57L32 39ZM32 39V55M19 55H45M17 26H47M27 29 47 7M38 21a4 4 0 1 1-8 0 4 4 0 1 1 8 0',glassArt,
 'M8 15H56L51 51Q32 57 13 51ZM11 29H53M18 29l8-6 8 11-9 7ZM38 36l8-2 2 9-8 2Z'
];
function illustration(p){
 const idx=p.category===0?(p.name.includes('Pizza')?2:p.name==='Currywurst'?6:4):p.category;
 return `<span aria-hidden="true" class="dish hue${idx%4}"><svg viewBox="0 0 64 64"><path d="${artPaths[idx]}"/></svg></span>`;
}
