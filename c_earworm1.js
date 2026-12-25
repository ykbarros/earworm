
/* ---------- DECKS ----------
   One song per line:  Title|Artist|Year|YouTube id|clip starts
   - Title: other accepted spellings after ";"   (Gee;지)
   - Artist: other accepted names after ";"; artists credited together are joined with " + "
     (each of them counts as a right answer on its own)
   - Year: the year it was a hit in the US (K-pop: the release year)
   - YouTube id: optional. Songs without one need a YouTube API key in Settings, which finds the video.
   - Clip starts: optional seconds for the 1, 2 and 3 second clips, e.g. 62,121,18.
     Leave empty to use the song's shape (chorus about a third of the way in).          */
const DECK = {};
DECK.usa = `Hey Jude|The Beatles;Beatles|1968|A_MjCqQoLLA
Let It Be|The Beatles;Beatles|1970|QDYfEBY9NM4
Here Comes the Sun|The Beatles;Beatles|1969|KQetemT1sWc
I Want to Hold Your Hand|The Beatles;Beatles|1964|
(I Can't Get No) Satisfaction;Satisfaction;I Can't Get No Satisfaction|The Rolling Stones;Rolling Stones;The Stones|1965|
My Girl|The Temptations|1965|
Respect|Aretha Franklin|1967|
Ain't No Mountain High Enough|Marvin Gaye + Tammi Terrell|1967|
I Heard It Through the Grapevine|Marvin Gaye|1968|
Good Vibrations|The Beach Boys;Beach Boys|1966|
Stand by Me|Ben E. King;Ben E King|1961|
The Sound of Silence;Sound of Silence;The Sounds of Silence|Simon & Garfunkel|1965|
Mrs. Robinson;Mrs Robinson|Simon & Garfunkel|1968|
Sugar, Sugar;Sugar Sugar|The Archies;Archies|1969|
Can't Help Falling in Love|Elvis Presley;Elvis|1961|
Suspicious Minds|Elvis Presley;Elvis|1969|
I Got You Babe|Sonny & Cher|1965|
Brown Eyed Girl|Van Morrison|1967|
Proud Mary|Creedence Clearwater Revival;CCR|1969|
Born to Be Wild|Steppenwolf|1968|
Light My Fire|The Doors;Doors|1967|
California Dreamin';California Dreaming|The Mamas & the Papas;The Mamas and the Papas|1966|
Stop! In the Name of Love;Stop in the Name of Love|The Supremes;Diana Ross & the Supremes;Supremes|1965|
(Sittin' On) The Dock of the Bay;Dock of the Bay;Sittin On the Dock of the Bay|Otis Redding|1968|
I'm a Believer|The Monkees;Monkees|1966|
Oh, Pretty Woman;Pretty Woman|Roy Orbison|1964|
Build Me Up Buttercup|The Foundations;Foundations|1968|
Bohemian Rhapsody|Queen|1975|fJ9rUzIMcZQ
Don't Stop Me Now|Queen|1979|HgzGwKwLmgM
Another One Bites the Dust|Queen|1980|rY0WxgSXdEE
We Will Rock You|Queen|1977|-tJYN-eG1zk
Dancing Queen|ABBA|1976|xFrGuyw1V8s
Stayin' Alive;Staying Alive|Bee Gees;The Bee Gees|1977|I_izvAbhExY
Night Fever|Bee Gees;The Bee Gees|1978|
Y.M.C.A.;YMCA|Village People;The Village People|1978|CS9OO0S5w2k
September|Earth, Wind & Fire|1978|Gs069dndIYk
I Will Survive|Gloria Gaynor|1978|
Hotel California|Eagles;The Eagles|1977|
Dreams|Fleetwood Mac|1977|
Go Your Own Way|Fleetwood Mac|1977|
Superstition|Stevie Wonder|1972|
Sir Duke|Stevie Wonder|1977|
Le Freak|Chic|1978|
Imagine|John Lennon|1971|
American Pie|Don McLean|1971|
Sweet Home Alabama|Lynyrd Skynyrd|1974|
Born to Run|Bruce Springsteen;Springsteen|1975|
Piano Man|Billy Joel|1973|
Tiny Dancer|Elton John|1971|
Rocket Man|Elton John|1972|
Crocodile Rock|Elton John|1972|
Lean on Me|Bill Withers|1972|
Ain't No Sunshine|Bill Withers|1971|
Let's Stay Together|Al Green|1971|
Kung Fu Fighting|Carl Douglas|1974|
Hot Stuff|Donna Summer|1979|
Take Me Home, Country Roads;Country Roads;Take Me Home Country Roads|John Denver|1971|
More Than a Feeling|Boston|1976|
Dream On|Aerosmith|1973|
Heart of Glass|Blondie|1979|
My Sharona|The Knack;Knack|1979|
Billie Jean|Michael Jackson|1983|Zi_XLOBDo_Y
Beat It|Michael Jackson|1983|oRdxUFDoQe0
Take On Me|a-ha;aha|1985|djV11Xbc914
Never Gonna Give You Up|Rick Astley|1987|dQw4w9WgXcQ
Africa|Toto|1982|FTQbiNvZqaY
Don't Stop Believin';Don't Stop Believing|Journey|1981|1k8craCGpgs
Eye of the Tiger|Survivor|1982|btPJPFnesV4
Livin' on a Prayer;Living on a Prayer|Bon Jovi|1986|lDK9QqIzhwk
Sweet Child O' Mine;Sweet Child of Mine|Guns N' Roses;Guns and Roses;GNR|1988|1w7OgIMMRc4
I Wanna Dance with Somebody (Who Loves Me);I Wanna Dance with Somebody;I Want to Dance with Somebody|Whitney Houston;Whitney|1987|eH3giaIzONA
Girls Just Want to Have Fun|Cyndi Lauper|1983|PIb6AZdTr-A
Like a Prayer|Madonna|1989|79fzeNUqQbQ
Like a Virgin|Madonna|1984|
Material Girl|Madonna|1985|
When Doves Cry|Prince|1984|
Everybody Wants to Rule the World|Tears for Fears|1985|aGCdLKXNF3w
The Final Countdown;Final Countdown|Europe|1986|9jK-NcRmVcw
Total Eclipse of the Heart|Bonnie Tyler|1983|lcOxhH8N3Bo
Wake Me Up Before You Go-Go;Wake Me Up Before You Go Go|Wham!;Wham|1984|pIgZ7gMze7A
Careless Whisper|George Michael;Wham!;Wham|1984|
Footloose|Kenny Loggins|1984|
Ghostbusters|Ray Parker Jr.;Ray Parker Jr;Ray Parker Junior|1984|
Jump|Van Halen|1984|
Born in the U.S.A.;Born in the USA|Bruce Springsteen;Springsteen|1984|
Dancing in the Dark|Bruce Springsteen;Springsteen|1984|
Walk Like an Egyptian|The Bangles;Bangles|1986|
Faith|George Michael|1987|
Here I Go Again|Whitesnake|1987|
Pour Some Sugar on Me|Def Leppard|1987|
Every Breath You Take|The Police;Police;Sting|1983|
Don't You (Forget About Me);Don't You Forget About Me|Simple Minds|1985|
Take My Breath Away|Berlin|1986|
Danger Zone|Kenny Loggins|1986|
I Love Rock 'n' Roll;I Love Rock and Roll;I Love Rock n Roll|Joan Jett & the Blackhearts;Joan Jett|1982|
Physical|Olivia Newton-John;Olivia Newton John|1981|
Celebration|Kool & the Gang;Kool and the Gang|1980|
Call Me|Blondie|1980|
Another Brick in the Wall|Pink Floyd|1980|
Tainted Love|Soft Cell|1982|
Come On Eileen|Dexys Midnight Runners;Dexys|1983|
Karma Chameleon|Culture Club;Boy George|1984|
Super Freak|Rick James|1981|
Push It|Salt-N-Pepa;Salt n Pepa|1988|
Don't Worry, Be Happy;Don't Worry Be Happy|Bobby McFerrin|1988|
Free Fallin';Free Falling|Tom Petty|1989|
Love Shack|The B-52's;B-52's;B52s|1989|
Straight Up|Paula Abdul|1989|
Need You Tonight|INXS|1988|
Smells Like Teen Spirit|Nirvana|1991|hTWKbfoikeg
Vogue|Madonna|1990|GuJQSAiODqI
I Will Always Love You|Whitney Houston;Whitney|1992|3JWTaaS7LdU
All I Want for Christmas Is You|Mariah Carey;Mariah|1994|yXQViqx6GMY
Hero|Mariah Carey;Mariah|1993|
Fantasy|Mariah Carey;Mariah|1995|
...Baby One More Time;Baby One More Time;Hit Me Baby One More Time|Britney Spears;Britney|1998|C-u5WLJ9Yk4
Wannabe|Spice Girls;The Spice Girls|1997|gJLIiF15wjQ
I Want It That Way|Backstreet Boys;BSB;The Backstreet Boys|1999|4fndeDfaWCg
Everybody (Backstreet's Back);Everybody;Backstreet's Back|Backstreet Boys;BSB;The Backstreet Boys|1997|6M6samPEMpM
Genie in a Bottle|Christina Aguilera|1999|kIDWgqDBNXA
Livin' la Vida Loca;Living la Vida Loca|Ricky Martin|1999|p47fEXGabaY
Smooth|Santana + Rob Thomas|1999|6Whgn_iE5uc
Waterfalls|TLC|1995|8WEtxJ4-sh4
No Scrubs|TLC|1999|FrLequ6dUdM
Creep|TLC|1994|
Gangsta's Paradise;Gangstas Paradise|Coolio + L.V.|1995|fPO76Jlnz6c
Ironic|Alanis Morissette;Alanis|1996|Jne9t8sHpUc
MMMBop;Mmm Bop|Hanson|1997|NHozn0YXAeE
Wonderwall|Oasis|1995|bx1Bh8ZvH84
Ice Ice Baby|Vanilla Ice|1990|
U Can't Touch This;You Can't Touch This|MC Hammer;Hammer|1990|
Jump|Kris Kross|1992|
Baby Got Back|Sir Mix-a-Lot;Sir Mix a Lot|1992|
Whoomp! (There It Is);Whoomp There It Is|Tag Team|1993|
Macarena|Los del Río;Los del Rio|1996|
Torn|Natalie Imbruglia|1998|
My Heart Will Go On|Celine Dion;Céline Dion|1998|
Truly Madly Deeply|Savage Garden|1998|
I'll Be Missing You|Puff Daddy + Faith Evans + 112;Diddy;P. Diddy|1997|
Losing My Religion|R.E.M.;REM|1991|
Under the Bridge|Red Hot Chili Peppers;RHCP;Chili Peppers|1992|
Enter Sandman|Metallica|1991|
Semi-Charmed Life|Third Eye Blind;3 Eyed Blind|1997|
Iris|Goo Goo Dolls;The Goo Goo Dolls|1998|
Bitter Sweet Symphony;Bittersweet Symphony|The Verve;Verve|1997|
Mambo No. 5;Mambo Number 5;Mambo No 5|Lou Bega|1999|
Blue (Da Ba Dee);Blue;Blue Da Ba Dee|Eiffel 65|1999|
Barbie Girl|Aqua|1997|
What Is Love|Haddaway|1993|
No Diggity|Blackstreet + Dr. Dre|1996|
Kiss from a Rose|Seal|1995|
Believe|Cher|1998|
Zombie|The Cranberries;Cranberries|1994|
Basket Case|Green Day|1994|
All Star|Smash Mouth|1999|
Say My Name|Destiny's Child;Destinys Child|2000|sQgd6MccwZc
Bye Bye Bye|NSYNC;*NSYNC;N Sync|2000|Eo-KmOd3i7s
Oops!... I Did It Again;Oops I Did It Again|Britney Spears;Britney|2000|
Toxic|Britney Spears;Britney|2004|LOZuxwVk7TU
Yellow|Coldplay|2000|yKNxeF4KMsY
Clocks|Coldplay|2003|
Viva la Vida|Coldplay|2008|dvgZkm1xWPE
In the End|Linkin Park|2001|eVTXPUF4Oz4
Numb|Linkin Park|2003|kXYiU_JCYtU
Lose Yourself|Eminem|2002|_Yhyp-_hX2s
Without Me|Eminem|2002|YVkUvmDQ3HY
Hey Ya!;Hey Ya|OutKast;Outkast|2003|PWgvGjAhvIw
Crazy in Love|Beyoncé + Jay-Z;Beyonce|2003|ViwtNLUqkMY
Irreplaceable|Beyoncé;Beyonce|2006|
Single Ladies (Put a Ring on It);Single Ladies;Put a Ring on It|Beyoncé;Beyonce|2008|4m1EFMoRFvY
Halo|Beyoncé;Beyonce|2009|bnVUHWCynig
Umbrella|Rihanna + Jay-Z|2007|CvBfHwUxHIk
Pon de Replay|Rihanna|2005|
Disturbia|Rihanna|2008|
Bad Romance|Lady Gaga;Gaga|2009|qrO4YZeyl0I
Poker Face|Lady Gaga;Gaga|2008|bESGLojNYSo
Just Dance|Lady Gaga + Colby O'Donis;Gaga|2008|2Abk1jAONjw
I Gotta Feeling|The Black Eyed Peas;Black Eyed Peas;BEP|2009|uSD4vsh1zDA
Where Is the Love?;Where Is the Love|The Black Eyed Peas;Black Eyed Peas;BEP|2003|WpYeekQkAdc
Yeah!;Yeah|Usher + Lil Jon + Ludacris|2004|GxBSyx85Kp8
Mr. Brightside;Mr Brightside|The Killers;Killers|2004|gGdGFtwCNBE
Since U Been Gone;Since You Been Gone|Kelly Clarkson|2004|R7UrFYvl5TE
Complicated|Avril Lavigne;Avril|2002|5NPBIwQyPWE
Sk8er Boi;Skater Boy;Sk8er Boy|Avril Lavigne;Avril|2002|TIy3n2b7V9k
Girlfriend|Avril Lavigne;Avril|2007|Bg59q4puhmg
Promiscuous|Nelly Furtado + Timbaland|2006|0J3vgcE5i2o
Hollaback Girl|Gwen Stefani|2005|Kgjkth6BRRY
Don't Cha;Dont Cha|The Pussycat Dolls;Pussycat Dolls|2005|YNSxNsr4wmA
Stronger|Kanye West;Kanye;Ye|2007|PsO6ZnUZI0g
Gold Digger|Kanye West + Jamie Foxx;Kanye;Ye|2005|6vwNcNOTVzY
Empire State of Mind|Jay-Z + Alicia Keys;Jay Z|2009|0UjsXo9l6I8
In da Club;In the Club|50 Cent;Fifty Cent|2003|5qm8PH4xAss
Hot in Herre;Hot in Here|Nelly|2002|GeZZr_p6vB8
Low|Flo Rida + T-Pain|2008|U2waT9TxPU0
TiK ToK;Tik Tok|Kesha;Ke$ha|2009|iP6XpLQM2Cs
I Kissed a Girl|Katy Perry|2008|tAp9BKosZXs
Hot n Cold;Hot and Cold|Katy Perry|2008|
Party in the U.S.A.;Party in the USA|Miley Cyrus;Miley|2009|M11SvDtPBhA
Love Story|Taylor Swift;Taylor|2008|8xg3vE8Ie_E
You Belong with Me|Taylor Swift;Taylor|2009|VuNIsY6JdUw
SexyBack;Sexy Back|Justin Timberlake + Timbaland;JT|2006|3gOHvDP_vCs
Cry Me a River|Justin Timberlake;JT|2002|DksSPZTZES0
Hips Don't Lie|Shakira + Wyclef Jean|2006|DUT5rEU6pqM
Boulevard of Broken Dreams|Green Day|2004|Soa3gO7tL-c
Californication|Red Hot Chili Peppers;RHCP;Chili Peppers|2000|YlUKcNNmywk
Bring Me to Life|Evanescence|2003|3YxaaGgTQYM
This Love|Maroon 5|2004|XPpTgCho5ZA
I'm Yours|Jason Mraz|2008|EkHTsc9PU2A
You're Beautiful|James Blunt|2006|oofSnsGkops
Fireflies|Owl City|2009|psuRGfAaju4
We Belong Together|Mariah Carey;Mariah|2005|0habxsuXW4g
Crazy|Gnarls Barkley|2006|
Hey There Delilah|Plain White T's;Plain White Ts|2007|
Apologize|Timbaland + OneRepublic;One Republic|2007|
Bleeding Love|Leona Lewis|2008|
Fallin'|Alicia Keys|2001|
No One|Alicia Keys|2007|
Lady Marmalade|Christina Aguilera + Lil' Kim + Mýa + P!nk;Pink;Mya|2001|
Get the Party Started|P!nk;Pink|2001|
Beautiful|Christina Aguilera|2002|
Rehab|Amy Winehouse|2007|
Seven Nation Army|The White Stripes;White Stripes|2003|
Chasing Cars|Snow Patrol|2006|
Love Song|Sara Bareilles|2007|
Bubbly|Colbie Caillat|2007|
Big Girls Don't Cry|Fergie|2007|
Hey, Soul Sister;Hey Soul Sister|Train|2010|kVpv8-5XWOI
Baby|Justin Bieber + Ludacris;Bieber|2010|kffacxfA7G4
Just the Way You Are|Bruno Mars|2010|LjhCEhWiKXk
Grenade|Bruno Mars|2010|
Locked Out of Heaven|Bruno Mars|2012|e-fA-gBCkj0
Treasure|Bruno Mars|2013|
Uptown Funk|Mark Ronson + Bruno Mars|2014|OPf0YbXqDm0
24K Magic|Bruno Mars|2016|UqyT8IEBkvY
That's What I Like|Bruno Mars|2017|PMivT7MJ41M
Rolling in the Deep|Adele|2011|rYEDA3JcQqw
Someone Like You|Adele|2011|
Hello|Adele|2015|YQHsXMglC9A
Easy on Me|Adele|2021|
Firework|Katy Perry|2010|QGJuMBdaqIw
California Gurls;California Girls|Katy Perry + Snoop Dogg|2010|F57P9C4SAW4
Teenage Dream|Katy Perry|2010|98WtmW-lfeE
Roar|Katy Perry|2013|CevxZvSJLk8
Dark Horse|Katy Perry + Juicy J|2013|0KSOMA3QBU0
Party Rock Anthem|LMFAO + Lauren Bennett + GoonRock|2011|KQ6zr6kCPj8
Call Me Maybe|Carly Rae Jepsen|2012|fWNaR-rxAic
Somebody That I Used to Know|Gotye + Kimbra|2012|8UVNT4wvIGY
We Found Love|Rihanna + Calvin Harris|2011|tg00YEETFzg
Diamonds|Rihanna|2012|lWA2pjMjpBs
Work|Rihanna + Drake|2016|HL1UzIK-flA
Moves Like Jagger|Maroon 5 + Christina Aguilera|2011|iEPTlhBmwRg
Payphone|Maroon 5 + Wiz Khalifa|2012|KRaWnd3LJfs
Sugar|Maroon 5|2015|09R8_2nJtjg
Girls Like You|Maroon 5 + Cardi B|2018|aJOTlE1K90k
Memories|Maroon 5|2019|SlPhMPnQ58k
Happy|Pharrell Williams;Pharrell|2014|ZbZSe6N_BXs
Get Lucky|Daft Punk + Pharrell Williams + Nile Rodgers;Pharrell|2013|5NV6Rdv1a3I
Royals|Lorde|2013|nlcIKh6sBtc
Can't Hold Us|Macklemore & Ryan Lewis + Ray Dalton;Macklemore|2013|2zNSgSzhBfM
We Are Young|fun. + Janelle Monáe;Fun;Janelle Monae|2012|Sv6dMFF_yts
Some Nights|fun.;Fun|2012|
Timber|Pitbull + Kesha;Ke$ha|2013|hHUbLv4ThOo
Give Me Everything|Pitbull + Ne-Yo + Afrojack + Nayer|2011|EPo5wWmKEaI
Love Me Like You Do|Ellie Goulding|2015|AJtDXIazrMo
Shake It Off|Taylor Swift;Taylor|2014|nfWlot6h_JM
Blank Space|Taylor Swift;Taylor|2014|e-ORhEE9VVg
We Are Never Ever Getting Back Together|Taylor Swift;Taylor|2012|WA4iX5D9Z64
Bad Blood|Taylor Swift + Kendrick Lamar;Taylor|2015|QcIy9NiNbmo
Look What You Made Me Do|Taylor Swift;Taylor|2017|3tmd-ClpJxA
Anti-Hero;Antihero|Taylor Swift;Taylor|2022|b1kbLwvqugk
Chandelier|Sia|2014|2vjPBrBU-TM
Cheap Thrills|Sia + Sean Paul|2016|
Titanium|David Guetta + Sia|2011|
All About That Bass|Meghan Trainor|2014|7PCkvCPvDXk
Counting Stars|OneRepublic;One Republic|2013|hT_nvWreIhg
Radioactive|Imagine Dragons|2013|ktvTqknDobU
Believer|Imagine Dragons|2017|7wtfhZwyrcc
Thunder|Imagine Dragons|2017|fKopy74weus
Wake Me Up|Avicii + Aloe Blacc|2013|IcrbM1l_BoI
Levels|Avicii|2011|_ovdm2yX4MA
Paradise|Coldplay|2011|1G4isv_Fylg
Something Just Like This|The Chainsmokers + Coldplay;Chainsmokers|2017|FM7MFYoylVs
Closer|The Chainsmokers + Halsey;Chainsmokers|2016|PT2_F-1esPk
Lean On|Major Lazer + DJ Snake + MØ;MO|2015|YqeW9_5kURI
Waka Waka (This Time for Africa);Waka Waka|Shakira|2010|pRpeEdMmmQ0
Love the Way You Lie|Eminem + Rihanna|2010|uelHwf8o7_U
Not Afraid|Eminem|2010|j5-yKhDd64s
Telephone|Lady Gaga + Beyoncé;Gaga;Beyonce|2010|EVBsypHzF3U
Shallow|Lady Gaga + Bradley Cooper;Gaga|2018|bo_efYhYU2A
Thinking Out Loud|Ed Sheeran|2014|lp-EO5I60KA
Shape of You|Ed Sheeran|2017|JGwWNGJdvx8
Perfect|Ed Sheeran|2017|2Vv-BfVoq4g
Bad Habits|Ed Sheeran|2021|orJSJGHjBLI
Shivers|Ed Sheeran|2021|
See You Again|Wiz Khalifa + Charlie Puth|2015|RgKAFK5djSk
Attention|Charlie Puth|2017|
Sorry|Justin Bieber;Bieber|2015|fRh_vgS2dFE
Love Yourself|Justin Bieber;Bieber|2015|oyEuk8j8imI
What Do You Mean?;What Do You Mean|Justin Bieber;Bieber|2015|DK_0jXPuIr0
Peaches|Justin Bieber + Daniel Caesar + Giveon;Bieber|2021|
Despacito|Luis Fonsi + Daddy Yankee + Justin Bieber|2017|kJQP7kiw5Fk
Gangnam Style|PSY;Psy|2012|9bZkp7q19f0
Blinding Lights|The Weeknd;Weeknd|2020|4NRXx6U8ABQ
Starboy|The Weeknd + Daft Punk;Weeknd|2016|34Na4j8AVgA
Can't Feel My Face|The Weeknd;Weeknd|2015|
Can't Stop the Feeling!;Can't Stop the Feeling|Justin Timberlake;JT|2016|ru0K8uYEZWw
Summer|Calvin Harris|2014|ebXbLfLACGM
This Is What You Came For|Calvin Harris + Rihanna|2016|kOkQ4T5WO9E
Rather Be|Clean Bandit + Jess Glynne|2014|m-M1AtrxztU
Problem|Ariana Grande + Iggy Azalea;Ariana|2014|iS1g8G_njx8
Bang Bang|Jessie J + Ariana Grande + Nicki Minaj;Ariana|2014|0HDdjwpPM3Y
thank u, next;Thank You Next|Ariana Grande;Ariana|2018|gl1aHhXnN1k
7 rings;Seven Rings|Ariana Grande;Ariana|2019|QYh6mYIJG2Y
bad guy|Billie Eilish;Billie|2019|DyDfgMOUjCI
Old Town Road|Lil Nas X + Billy Ray Cyrus|2019|
Circles|Post Malone|2019|wXhTHyIgQ_U
Sunflower|Post Malone + Swae Lee|2018|ApXoWvfEYVU
Hotline Bling|Drake|2015|uxpDa-c-4Mc
God's Plan;Gods Plan|Drake|2018|xpVfcZ0ZcFM
One Dance|Drake + Wizkid + Kyla|2016|
New Rules|Dua Lipa|2017|k2qgadSvNyU
Havana|Camila Cabello + Young Thug|2017|HCjNJDNzw8Y
Señorita;Senorita|Shawn Mendes + Camila Cabello|2019|Pkh8UtuejGw
Stay with Me|Sam Smith|2014|pB-5XG-DbAA
Take Me to Church|Hozier|2014|PVjiKRfKpPI
All of Me|John Legend|2013|450p7goxZqg
Someone You Loved|Lewis Capaldi|2019|zABLecsR5UE
Dance Monkey|Tones and I;Tones & I|2019|q0hyYWKXF0Q
Feel It Still|Portugal. The Man;Portugal the Man|2017|pBkHHoOIIn8
Stressed Out|Twenty One Pilots;21 Pilots|2015|pXRviuL6vMY
Shut Up and Dance|Walk the Moon|2014|6JCLY0Rlx6Q
Watch Me (Whip/Nae Nae);Watch Me;Whip Nae Nae|Silentó;Silento|2015|vjW8wmF5VWc
Wrecking Ball|Miley Cyrus;Miley|2013|My2FRPA3Gf8
Let It Go|Idina Menzel|2014|
Rude|MAGIC!;Magic|2014|
Fancy|Iggy Azalea + Charli XCX|2014|
Ho Hey|The Lumineers;Lumineers|2012|
Pompeii|Bastille|2013|
Pumped Up Kicks|Foster the People|2011|
Super Bass|Nicki Minaj|2011|
Starships|Nicki Minaj|2012|
Stereo Hearts|Gym Class Heroes + Adam Levine|2011|
Dynamite|Taio Cruz|2010|
OMG|Usher + will.i.am|2010|
Airplanes|B.o.B + Hayley Williams;BoB|2010|
Just Give Me a Reason|P!nk + Nate Ruess;Pink|2013|
Truth Hurts|Lizzo|2019|
About Damn Time|Lizzo|2022|
Sucker|Jonas Brothers;The Jonas Brothers|2019|
Happier|Marshmello + Bastille|2018|
Levitating|Dua Lipa|2020|TUVcZfQe-Kw
Don't Start Now|Dua Lipa|2019|oygrmJFKYZY
Watermelon Sugar|Harry Styles|2020|E07s5ZYygMg
As It Was|Harry Styles|2022|H5v3kku4y6Q
drivers license;Drivers License|Olivia Rodrigo|2021|ZmDBbnmKpqQ
good 4 u;Good for You|Olivia Rodrigo|2021|gNi_6U5Pm_o
vampire|Olivia Rodrigo|2023|
Heat Waves|Glass Animals|2021|mRD0-GxqHVo
Say So|Doja Cat|2020|pok8H_KF1FA
Paint the Town Red|Doja Cat|2023|
Stay|The Kid LAROI + Justin Bieber;Kid Laroi;Bieber|2021|kTJczUoc26U
Flowers|Miley Cyrus;Miley|2023|G7KNmW9a75Y
Dynamite|BTS|2020|gdZLi9oWNZg
Mood|24kGoldn + iann dior|2020|
Leave the Door Open|Silk Sonic;Bruno Mars;Anderson .Paak|2021|
Kill Bill|SZA|2023|
Unholy|Sam Smith + Kim Petras|2022|
Calm Down|Rema + Selena Gomez|2023|
Last Night|Morgan Wallen|2023|
Fast Car|Luke Combs|2023|
Espresso|Sabrina Carpenter|2024|
Please Please Please|Sabrina Carpenter|2024|
Lose Control|Teddy Swims|2024|
Beautiful Things|Benson Boone|2024|
Good Luck, Babe!;Good Luck Babe|Chappell Roan|2024|
A Bar Song (Tipsy);A Bar Song;Tipsy|Shaboozey|2024|
Birds of a Feather|Billie Eilish;Billie|2024|
Die with a Smile|Lady Gaga + Bruno Mars;Gaga|2024|
APT.;APT;Apartment|ROSÉ + Bruno Mars;Rose|2024|ekr2nIex040
Texas Hold 'Em;Texas Hold Em|Beyoncé;Beyonce|2024|
Abracadabra|Lady Gaga;Gaga|2025|
Ordinary|Alex Warren|2025|
Rock Around the Clock|Bill Haley & His Comets|1954
Maybellene|Chuck Berry|1955
Johnny B. Goode|Chuck Berry|1958
Tutti Frutti|Little Richard|1955
Long Tall Sally|Little Richard|1956
Only You (And You Alone)|The Platters|1955
The Great Pretender|The Platters|1955
Heartbreak Hotel|Elvis Presley|1956
Hound Dog|Elvis Presley|1956
Jailhouse Rock|Elvis Presley|1957
I Walk the Line|Johnny Cash|1956
Ring of Fire|Johnny Cash|1963
Blueberry Hill|Fats Domino|1956
That'll Be the Day|Buddy Holly & The Crickets|1957
Peggy Sue|Buddy Holly|1957
Great Balls of Fire|Jerry Lee Lewis|1957
Wake Up Little Susie|The Everly Brothers|1957
All I Have to Do Is Dream|The Everly Brothers|1958
La Bamba|Ritchie Valens|1958
Lollipop|The Chordettes|1958
Fever|Peggy Lee|1958
Beyond the Sea|Bobby Darin|1959
What'd I Say|Ray Charles|1959
Georgia on My Mind|Ray Charles|1960
Hit the Road Jack|Ray Charles|1961
The Twist|Chubby Checker|1960
Save the Last Dance for Me|The Drifters|1960
Will You Love Me Tomorrow|The Shirelles|1960
Please Mr. Postman|The Marvelettes|1961
Runaround Sue|Dion|1961
Sherry|The Four Seasons|1962
The Loco-Motion|Little Eva|1962
Be My Baby|The Ronettes|1963
Louie Louie|The Kingsmen|1963
Surfin' U.S.A.|The Beach Boys|1963
I Get Around|The Beach Boys|1964
Baby Love|The Supremes|1964
You Can't Hurry Love|The Supremes|1966
Dancing in the Street|Martha and the Vandellas|1964
You've Lost That Lovin' Feelin'|The Righteous Brothers|1964
Unchained Melody|The Righteous Brothers|1965
Papa Was a Rollin' Stone|The Temptations|1972
Fly Me to the Moon|Frank Sinatra|1964
My Way|Frank Sinatra|1969
Like a Rolling Stone|Bob Dylan|1965
Mr. Tambourine Man|The Byrds|1965
Bridge over Troubled Water|Simon & Garfunkel|1970
I Got You (I Feel Good)|James Brown|1965
When a Man Loves a Woman|Percy Sledge|1966
(You Make Me Feel Like) A Natural Woman|Aretha Franklin|1967
Somebody to Love|Jefferson Airplane|1967
Can't Take My Eyes Off You|Frankie Valli|1967
What's Going On|Marvin Gaye|1971
All Along the Watchtower|The Jimi Hendrix Experience|1968
Everyday People|Sly & the Family Stone|1968
Fortunate Son|Creedence Clearwater Revival|1969
I Want You Back|The Jackson 5|1969
ABC|The Jackson 5|1970
(They Long to Be) Close to You|The Carpenters|1970
It's Too Late|Carole King|1971
Me and Bobby McGee|Janis Joplin|1971
Isn't She Lovely|Stevie Wonder|1976
I Just Called to Say I Love You|Stevie Wonder|1984
Take It Easy|Eagles|1972
Bad, Bad Leroy Brown|Jim Croce|1973
Killing Me Softly with His Song|Roberta Flack|1973
Jolene|Dolly Parton|1973
9 to 5|Dolly Parton|1980
Uptown Girl|Billy Joel|1983
We Didn't Start the Fire|Billy Joel|1989
The Joker|Steve Miller Band|1973
Jungle Boogie|Kool & the Gang|1973
Can't Get Enough of Your Love, Babe|Barry White|1974
Shining Star|Earth, Wind & Fire|1975
That's the Way (I Like It)|KC and the Sunshine Band|1975
Walk This Way|Aerosmith|1975
I Don't Want to Miss a Thing|Aerosmith|1998
Rhinestone Cowboy|Glen Campbell|1975
Blitzkrieg Bop|Ramones|1976
Play That Funky Music|Wild Cherry|1976
I Feel Love|Donna Summer|1977
The Gambler|Kenny Rogers|1978
Hold the Line|Toto|1978
We Are Family|Sister Sledge|1979
Rapper's Delight|The Sugarhill Gang|1979
Don't Stop 'Til You Get Enough|Michael Jackson|1979
Bad|Michael Jackson|1987
Black or White|Michael Jackson|1991
Hit Me with Your Best Shot|Pat Benatar|1980
Jessie's Girl|Rick Springfield|1981
Bette Davis Eyes|Kim Carnes|1981
Endless Love|Diana Ross + Lionel Richie|1981
Private Eyes|Hall & Oates|1981
Jack & Diane|John Cougar|1982
All Night Long (All Night)|Lionel Richie|1983
Flashdance... What a Feeling|Irene Cara|1983
Maniac|Michael Sembello|1983
Purple Rain|Prince|1984
Kiss|Prince|1986
What's Love Got to Do with It|Tina Turner|1984
We Are the World|USA for Africa|1985
How Will I Know|Whitney Houston|1985
The Power of Love|Huey Lewis and the News|1985
We Built This City|Starship|1985
Broken Wings|Mr. Mister|1985
It's My Life|Bon Jovi|2000
Walk This Way|Run-DMC + Aerosmith|1986
(You Gotta) Fight for Your Right (To Party!)|Beastie Boys|1986
Nasty|Janet Jackson|1986
Rhythm Nation|Janet Jackson|1989
November Rain|Guns N' Roses|1991
(I've Had) The Time of My Life|Bill Medley + Jennifer Warnes|1987
Heaven Is a Place on Earth|Belinda Carlisle|1987
I Think We're Alone Now|Tiffany|1987
Right Here Waiting|Richard Marx|1989
Hold On|Wilson Phillips|1990
Vision of Love|Mariah Carey|1990
Achy Breaky Heart|Billy Ray Cyrus|1992
Nuthin' but a "G" Thang|Dr. Dre|1992
End of the Road|Boyz II Men|1992
I'll Make Love to You|Boyz II Men|1994
Buddy Holly|Weezer|1994
All I Wanna Do|Sheryl Crow|1993
Juicy|The Notorious B.I.G.|1994
Hold My Hand|Hootie & the Blowfish|1994
California Love|2Pac|1995
Don't Speak|No Doubt|1995
Un-Break My Heart|Toni Braxton|1996
Killing Me Softly|Fugees|1996
Men in Black|Will Smith|1997
Fly|Sugar Ray|1997
Womanizer|Britney Spears|2008
Doo Wop (That Thing)|Lauryn Hill|1998
The Boy Is Mine|Brandy + Monica|1998
Bills, Bills, Bills|Destiny's Child|1999
Survivor|Destiny's Child|2001
My Name Is|Eminem|1999
The Real Slim Shady|Eminem|2000
If You Had My Love|Jennifer Lopez|1999
Jenny from the Block|Jennifer Lopez|2002
Scar Tissue|Red Hot Chili Peppers|1999
Drops of Jupiter (Tell Me)|Train|2001
The Middle|Jimmy Eat World|2001
Get Ur Freak On|Missy Elliott|2001
Work It|Missy Elliott|2002
A Thousand Miles|Vanessa Carlton|2002
Don't Know Why|Norah Jones|2002
Formation|Beyoncé|2016
Cuff It|Beyoncé|2022
Goodies|Ciara + Petey Pablo|2004
Sugar, We're Goin Down|Fall Out Boy|2005
I Write Sins Not Tragedies|Panic! at the Disco|2005
Welcome to the Black Parade|My Chemical Romance|2006
Crank That (Soulja Boy)|Soulja Boy|2007
Cruel Summer|Taylor Swift|2019
The Fate of Ophelia|Taylor Swift|2025
Born This Way|Lady Gaga|2011
Use Somebody|Kings of Leon|2008
Forget You|Cee Lo Green|2010
Anaconda|Nicki Minaj|2014
Thrift Shop|Macklemore + Ryan Lewis|2012
positions|Ariana Grande|2020
Black Beatles|Rae Sremmurd|2016
HUMBLE.|Kendrick Lamar|2017
Not Like Us|Kendrick Lamar|2024
Bodak Yellow|Cardi B|2017
I Like It|Cardi B + Bad Bunny + J Balvin|2018
WAP|Cardi B + Megan Thee Stallion|2020
rockstar|Post Malone + 21 Savage|2017
I Had Some Help|Post Malone + Morgan Wallen|2024
This Is America|Childish Gambino|2018
SICKO MODE|Travis Scott|2018
MONTERO (Call Me By Your Name)|Lil Nas X|2021
Happier Than Ever|Billie Eilish|2021
What Was I Made For?|Billie Eilish|2023
Savage|Megan Thee Stallion|2020
Kiss Me More|Doja Cat + SZA|2021
Bad Habit|Steve Lacy|2022
First Class|Jack Harlow|2022
Manchild|Sabrina Carpenter|2025`;

DECK.kpop = `Gangnam Style;강남스타일|PSY;Psy;싸이|2012|9bZkp7q19f0
Gentleman;~젠틀맨|PSY;Psy;싸이|2013|ASO_zypdnsQ
Dynamite;~다이너마이트|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2020|gdZLi9oWNZg
Butter;~버터|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2021|WMweEpGlu_U
Boy With Luv;Boy with Love;작은 것들을 위한 시|BTS + Halsey;Bangtan Boys;방탄소년단|2019|XsX3ATc3FbA
DNA;~디엔에이|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2017|MBdVXkSdhwU
Fake Love;~페이크 러브|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2018|7C2z4GqqS5E
Blood Sweat & Tears;Blood Sweat and Tears;피 땀 눈물|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2016|hmE9f-TEutc
IDOL;~아이돌|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2018|pBuZEGYXA6E
Fire;불타오르네;~파이어|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2016|ALj5MKjy2BU
Spring Day;봄날|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2017|xEeFrLSkMm8
MIC Drop;Mic Drop;~마이크 드롭;~마잌드롭|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2017|kTlv5_Bs8aw
ON;~온|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2020|mPVDGOVjRQ0
Permission to Dance;~퍼미션 투 댄스|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2021|CuklIb9d3fI
Life Goes On;~라이프 고즈 온|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2020|
I Need U;~아이 니드 유|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2015|
Save Me;~세이브 미|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2016|
Not Today;~낫 투데이|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2017|
Yet to Come;~옛 투 컴|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2022|
Seven;~세븐|Jungkook + Latto;Jung Kook;정국|2023|QU9c0053UAU
Standing Next to You;~스탠딩 넥스트 투 유|Jungkook;Jung Kook;정국|2023|
Like Crazy;~라이크 크레이지|Jimin;지민|2023|
Who;~후|Jimin;지민|2024|
DDU-DU DDU-DU;Ddu Du Ddu Du;뚜두뚜두|BLACKPINK;Black Pink;블랙핑크|2018|IHNzOHi8sJs
How You Like That;~하우 유 라이크 댓|BLACKPINK;Black Pink;블랙핑크|2020|ioNng23DkIM
Kill This Love;~킬 디스 러브|BLACKPINK;Black Pink;블랙핑크|2019|2S24-y0Ij3Y
BOOMBAYAH;Boombayah;붐바야|BLACKPINK;Black Pink;블랙핑크|2016|bwmSjveL3Lc
WHISTLE;Whistle;휘파람|BLACKPINK;Black Pink;블랙핑크|2016|dISNgvVpWlo
As If It's Your Last;마지막처럼|BLACKPINK;Black Pink;블랙핑크|2017|Amq-qlqbjYA
Playing with Fire;불장난|BLACKPINK;Black Pink;블랙핑크|2016|
Lovesick Girls;~러브식 걸즈;~러브식 걸스|BLACKPINK;Black Pink;블랙핑크|2020|dyRsYk0LyA8
Pink Venom;~핑크 베놈|BLACKPINK;Black Pink;블랙핑크|2022|gQlMMD8auMs
Shut Down;~셧 다운|BLACKPINK;Black Pink;블랙핑크|2022|POe9SOEKotk
Ice Cream;~아이스크림|BLACKPINK + Selena Gomez;Black Pink;블랙핑크|2020|
JUMP;Jump;뛰어;~점프|BLACKPINK;Black Pink;블랙핑크|2025|
SOLO;Solo;~솔로|JENNIE;Jennie;제니|2018|b73BI9eUkjM
Mantra;~만트라|JENNIE;Jennie;제니|2024|
like JENNIE;Like Jennie;~라이크 제니|JENNIE;Jennie;제니|2025|
On The Ground;~온 더 그라운드|ROSÉ;Rose;로제|2021|CKZvWhCqx1s
APT.;APT;Apartment;아파트|ROSÉ + Bruno Mars;Rose;로제|2024|ekr2nIex040
LALISA;Lalisa;~라리사|LISA;Lisa;리사|2021|awkkyBH2zEo
MONEY;Money;~머니|LISA;Lisa;리사|2021|
ROCKSTAR;Rockstar;~락스타|LISA;Lisa;리사|2024|
FLOWER;Flower;꽃|JISOO;Jisoo;지수|2023|
TT;~티티|TWICE;Twice;트와이스|2016|ePpPVE-GGJw
CHEER UP;Cheer Up;~치어 업|TWICE;Twice;트와이스|2016|c7rCyll5AeY
LIKEY;Likey;~라이키|TWICE;Twice;트와이스|2017|V2hlQkVJZhE
What is Love?;What is Love;~왓 이즈 러브|TWICE;Twice;트와이스|2018|i0p1bmr0EmE
FANCY;Fancy;~팬시|TWICE;Twice;트와이스|2019|kOHB85vDuow
Feel Special;~필 스페셜|TWICE;Twice;트와이스|2019|3ymwOvzhwHs
SIGNAL;Signal;~시그널|TWICE;Twice;트와이스|2017|
KNOCK KNOCK;Knock Knock;~낙낙|TWICE;Twice;트와이스|2017|
Dance The Night Away;~댄스 더 나잇 어웨이|TWICE;Twice;트와이스|2018|
The Feels;~더 필즈|TWICE;Twice;트와이스|2021|
Talk that Talk;~톡 댓 톡|TWICE;Twice;트와이스|2022|
Red Flavor;빨간 맛|Red Velvet;레드벨벳|2017|WyiIGEHQP8o
Psycho;~사이코|Red Velvet;레드벨벳|2019|uR8Mrt1IpXg
Bad Boy;~배드 보이|Red Velvet;레드벨벳|2018|J_CFBjAyPWE
Russian Roulette;러시안 룰렛|Red Velvet;레드벨벳|2016|QslJYDX3o8s
Dumb Dumb;~덤덤|Red Velvet;레드벨벳|2015|
Feel My Rhythm;~필 마이 리듬|Red Velvet;레드벨벳|2022|
Growl;으르렁|EXO;엑소|2013|I3dezFzsNss
Call Me Baby;~콜 미 베이비|EXO;엑소|2015|yWfsla_Uh80
Love Me Right;~러브 미 라잇|EXO;엑소|2015|
Monster;~몬스터|EXO;엑소|2016|
Love Shot;~러브 샷|EXO;엑소|2018|pSudEWBAYRE
FANTASTIC BABY;Fantastic Baby;~판타스틱 베이비|BIGBANG;Big Bang;빅뱅|2012|AAbokV76tkU
BANG BANG BANG;Bang Bang Bang;뱅뱅뱅|BIGBANG;Big Bang;빅뱅|2015|2ips2mM7Zqw
Haru Haru;하루하루|BIGBANG;Big Bang;빅뱅|2008|
Lies;거짓말|BIGBANG;Big Bang;빅뱅|2007|
Crooked;삐딱하게|G-DRAGON;G Dragon;GD;지드래곤|2013|RKhsHGfrFmY
Eyes, Nose, Lips;Eyes Nose Lips;눈,코,입|TAEYANG;Taeyang;태양|2014|
Gee;지|Girls' Generation;Girls Generation;SNSD;소녀시대|2009|U7mPqycQ0tQ
Genie;Tell Me Your Wish;소원을 말해봐|Girls' Generation;Girls Generation;SNSD;소녀시대|2009|6SwiSpudKWI
I Got a Boy;~아이 갓 어 보이|Girls' Generation;Girls Generation;SNSD;소녀시대|2013|wq7ftOZBy0E
Lion Heart;~라이언 하트|Girls' Generation;Girls Generation;SNSD;소녀시대|2015|
I Am the Best;I'm the Best;내가 제일 잘 나가|2NE1;투애니원|2011|j7_lSP8Vc3o
Fire;~파이어|2NE1;투애니원|2009|
Tell Me;~텔 미|Wonder Girls;원더걸스|2007|
Nobody;~노바디|Wonder Girls;원더걸스|2008|
Sorry, Sorry;Sorry Sorry;~쏘리 쏘리|Super Junior;Suju;슈퍼주니어|2009|x6QA3m58DQw
Ring Ding Dong;링딩동|SHINee;Shinee;샤이니|2009|roughtzsCDI
Lucifer;~루시퍼|SHINee;Shinee;샤이니|2010|
View;~뷰|SHINee;Shinee;샤이니|2015|
Mister;미스터|KARA;Kara;카라|2009|
Electric Shock;~일렉트릭 쇼크|f(x);fx;에프엑스|2012|
DALLA DALLA;Dalla Dalla;달라달라|ITZY;Itzy;있지|2019|pNfTK39k55U
ICY;Icy;~아이씨|ITZY;Itzy;있지|2019|
WANNABE;Wannabe;~워너비|ITZY;Itzy;있지|2020|fE2h3lGlOsk
LOCO;Loco;~로코|ITZY;Itzy;있지|2021|
Next Level;~넥스트 레벨|aespa;Aespa;에스파|2021|4TWR90KJl84
Savage;~새비지|aespa;Aespa;에스파|2021|WPdWvnAAurg
Spicy;~스파이시|aespa;Aespa;에스파|2023|
Supernova;~슈퍼노바|aespa;Aespa;에스파|2024|phuiiNCxRMg
Armageddon;~아마겟돈|aespa;Aespa;에스파|2024|
Whiplash;~위플래시|aespa;Aespa;에스파|2024|
Hype Boy;~하입보이|NewJeans;New Jeans;뉴진스|2022|11cta61wi0g
Attention;~어텐션|NewJeans;New Jeans;뉴진스|2022|js1CtxSY38I
Ditto;~디토|NewJeans;New Jeans;뉴진스|2022|pSUydWEqKwE
OMG;~오엠지|NewJeans;New Jeans;뉴진스|2023|sVTy_wmn5SU
Super Shy;~슈퍼 샤이|NewJeans;New Jeans;뉴진스|2023|ArmDp-zijuc
ETA;~이티에이|NewJeans;New Jeans;뉴진스|2023|
How Sweet;~하우 스위트|NewJeans;New Jeans;뉴진스|2024|
ELEVEN;Eleven;~일레븐|IVE;Ive;아이브|2021|--FmExEAsM8
LOVE DIVE;Love Dive;~러브 다이브|IVE;Ive;아이브|2022|Y8JFxS1HlDo
After LIKE;After Like;~애프터 라이크|IVE;Ive;아이브|2022|
I AM;I Am;~아이 엠|IVE;Ive;아이브|2023|6ZUIwj3FgUY
FEARLESS;Fearless;~피어리스|LE SSERAFIM;Le Sserafim;르세라핌|2022|4vbDFu0PUew
ANTIFRAGILE;Antifragile;~안티프래자일|LE SSERAFIM;Le Sserafim;르세라핌|2022|pyf8cbqyfPs
UNFORGIVEN;Unforgiven;~언포기븐|LE SSERAFIM;Le Sserafim;르세라핌|2023|
EASY;Easy;~이지|LE SSERAFIM;Le Sserafim;르세라핌|2024|
LATATA;Latata;~라타타|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2018|
TOMBOY;Tomboy;~톰보이|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2022|Jh4QFaPmdss
Nxde;Nude;~누드|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2022|
Queencard;Queen Card;퀸카|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2023|7HDeem-JaSY
God's Menu;Gods Menu;神메뉴|Stray Kids;SKZ;스트레이 키즈|2020|TQTlCHxyuu8
Thunderous;소리꾼|Stray Kids;SKZ;스트레이 키즈|2021|
MANIAC;Maniac;~매니악|Stray Kids;SKZ;스트레이 키즈|2022|OvioeS1ZZ7o
S-Class;특|Stray Kids;SKZ;스트레이 키즈|2023|JsOOis4bBFg
LALALALA;Lalalala;락|Stray Kids;SKZ;스트레이 키즈|2023|
Very Nice;Very Nice;아주 NICE|SEVENTEEN;Seventeen;SVT;세븐틴|2016|J-wFp43XOrA
Don't Wanna Cry;울고 싶지 않아|SEVENTEEN;Seventeen;SVT;세븐틴|2017|
HOT;Hot;~핫|SEVENTEEN;Seventeen;SVT;세븐틴|2022|
Super;손오공|SEVENTEEN;Seventeen;SVT;세븐틴|2023|-GQg25oP0S4
Cherry Bomb;~체리밤|NCT 127;NCT|2017|
Kick It;영웅|NCT 127;NCT|2020|2OvyA2__Eas
Hot Sauce;맛|NCT DREAM;NCT Dream;NCT|2021|
Good Day;좋은 날|IU;아이유|2010|jeqdYqsrsA0
Palette;팔레트|IU;아이유|2017|
Blueming;블루밍|IU;아이유|2019|D1PvIWdJ8xo
Celebrity;~셀러브리티|IU;아이유|2021|
LILAC;Lilac;라일락|IU;아이유|2021|
Starry Night;별이 빛나는 밤|MAMAMOO;Mamamoo;마마무|2018|
HIP;Hip;~힙|MAMAMOO;Mamamoo;마마무|2019|KhTeiaCezwM
Gashina;가시나|SUNMI;Sunmi;선미|2017|
Magnetic;~마그네틱|ILLIT;Illit;아일릿|2024|Vk5-c_v4gMU
Cupid;~큐피드|FIFTY FIFTY;Fifty Fifty;피프티피프티|2023|Qc7_zRjH808
SHEESH;Sheesh;~쉬시|BABYMONSTER;Baby Monster;베이비몬스터|2024|
Golden;~골든|HUNTR/X + EJAE + Audrey Nuna + REI AMI;Huntrix;Huntr x;KPop Demon Hunters|2025|
Soda Pop;~소다팝|Saja Boys;KPop Demon Hunters|2025|
Crown;어느날 머리에서 뿔이 자랐다|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2019|
Sugar Rush Ride;~슈가 러쉬 라이드|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2023|
Wonderland;~원더랜드|ATEEZ;Ateez;에이티즈|2019|
BOUNCY;Bouncy;~바운시|ATEEZ;Ateez;에이티즈|2023|
Very Very Very;너무너무너무|I.O.I;IOI;아이오아이|2016|
PICK ME;Pick Me;~픽미|PRODUCE 101;Produce 101|2016|
Abracadabra;아브라카다브라|Brown Eyed Girls;브라운아이드걸스|2009|
Ah-Choo;Ah Choo;~아츄|Lovelyz;러블리즈|2015|
Rough;시간을 달려서|GFRIEND;Gfriend;G-Friend;여자친구|2016|
Up & Down;Up and Down;위아래|EXID|2014|
NoNoNo;No No No;~노노노|Apink;A Pink;에이핑크|2013|
Bad Girl Good Girl;~배드 걸 굿 걸|miss A;Miss A;미쓰에이|2010|
Hands Up;~핸즈 업|2PM|2011|
LOVE SCENARIO;Love Scenario;사랑을 했다|iKON;Ikon;아이콘|2018|
REALLY REALLY;Really Really;~릴리 릴리|WINNER;Winner;위너|2017|
BBoom BBoom;Bboom Bboom;뿜뿜|MOMOLAND;Momoland;모모랜드|2018|
Bubble Pop!;Bubble Pop;~버블팝|HyunA;Hyuna;현아|2011|
Roller Coaster;~롤러코스터|CHUNG HA;Chungha;청하|2017|
Come Back to Busan Port;돌아와요 부산항에|Cho Yong-pil;조용필|1976
Short Hair;단발머리|Cho Yong-pil;조용필|1979
To J;J에게|Lee Sun-hee;이선희|1984
That's My World;그것만이 내 세상|Deulgukhwa;들국화|1985
Pierrot Smiles at Us;삐에로는 우릴 보고 웃지|Kim Wan-sun;김완선|1990
Nan Arayo;난 알아요|Seo Taiji and Boys;Seo Taiji;서태지;서태지와 아이들|1992
Hayeoga;하여가|Seo Taiji and Boys;Seo Taiji;서태지;서태지와 아이들|1993
Classroom Idea;교실 이데아|Seo Taiji and Boys;Seo Taiji;서태지;서태지와 아이들|1994
Come Back Home;~컴백홈|Seo Taiji and Boys;Seo Taiji;서태지;서태지와 아이들|1995
Excuse;핑계|Kim Gun-mo;김건모|1993
Wrongful Encounter;잘못된 만남|Kim Gun-mo;김건모|1995
In the Summer;여름 안에서|Deux;듀스|1994
Angel Who Lost Wings;날개 잃은 천사|Roo'Ra;Roora;룰라|1995
Kung Ddari Sha Bah Rah;꿍따리 샤바라|Clon;클론|1996
Candy;~캔디|H.O.T.;HOT;에이치오티|1996
Warrior's Descendant;전사의 후예|H.O.T.;HOT;에이치오티|1996
We Are the Future;~위 아 더 퓨처|H.O.T.;HOT;에이치오티|1997
I Yah!;아이야!|H.O.T.;HOT;에이치오티|1999
I'm Your Girl;~아임 유어 걸|S.E.S.;SES;에스이에스|1997
Dreams Come True;~드림스 컴 트루|S.E.S.;SES;에스이에스|1998
Love;~러브|S.E.S.;SES;에스이에스|1999
Woman on the Beach;해변의 여인|Cool;쿨|1997
Couple;커플|Sechs Kies;젝스키스|1998
To My Boyfriend;내 남자친구에게|Fin.K.L;FinKL;핑클|1998
Eternal Love;영원한 사랑|Fin.K.L;FinKL;핑클|1999
Now;~나우|Fin.K.L;FinKL;핑클|2000
Na Na Na;~나나나|Yoo Seung-jun;유승준|1998
Poison;~포이즌|Uhm Jung-hwa;엄정화|1998
Festival;~페스티벌|Uhm Jung-hwa;엄정화|1999
Wa;와|Lee Jung-hyun;이정현|1999
Pure Love;순정|Koyote;코요태|1998
Get Up;~겟 업|Baby V.O.X.;Baby Vox;베이비복스|1999
To Mother;어머님께|g.o.d;god;지오디|1999
Road;길|g.o.d;god;지오디|2001
T.O.P.;~티오피|Shinhwa;신화|1999
Wild Eyes;~와일드 아이즈|Shinhwa;신화|2001
Perfect Man;~퍼펙트 맨|Shinhwa;신화|2002
Brand New;~브랜드 뉴|Shinhwa;신화|2004
Run to You;~런 투 유|DJ DOC;디제이 디오씨|2000
Coming of Age Ceremony;성인식|Park Ji-yoon;박지윤|2000
I Believe;~아이 빌리브|Shin Seung-hun;신승훈|2001
No.1;~넘버 원|BoA;보아|2002
Atlantis Princess;아틀란티스 소녀|BoA;보아|2003
My Name;~마이 네임|BoA;보아|2004
Champion;~챔피언|PSY;Psy;싸이|2002
Bad Guy;나쁜 남자|Rain;비|2002
It's Raining;~잇츠 레이닝|Rain;비|2004
Rainism;~레이니즘|Rain;비|2008
10 Minutes;~텐미닛;~텐 미닛|Lee Hyori;이효리|2003
Get Ya;~겟 챠|Lee Hyori;이효리|2005
U-Go-Girl;~유고걸|Lee Hyori;이효리|2008
Come Back to Me;와줘|Se7en;세븐|2003
Timeless;~타임리스|SG Wannabe;SG워너비|2004
Because You're My Woman;내 여자라니까|Lee Seung-gi;이승기|2004
Eomeona;어머나|Jang Yoon-jeong;장윤정|2004
Hug;~허그|TVXQ;TVXQ!;DBSK;Tohoshinki;동방신기|2004
Rising Sun;~라이징 선|TVXQ;TVXQ!;DBSK;Tohoshinki;동방신기|2005
O-Jung.Ban.Hap.;~오정반합|TVXQ;TVXQ!;DBSK;Tohoshinki;동방신기|2006
Mirotic;주문|TVXQ;TVXQ!;DBSK;Tohoshinki;동방신기|2008
Coward;겁쟁이|Buzz;버즈|2005
Fly;~플라이|Epik High;에픽하이|2005
Superstar;~슈퍼스타|Jewelry;쥬얼리|2005
Twins (Knock Out);~트윈스|Super Junior;Suju;슈퍼주니어|2005
U;~유|Super Junior;Suju;슈퍼주니어|2006
Mr. Simple;~미스터 심플|Super Junior;Suju;슈퍼주니어|2011
So Hot;~쏘 핫|Wonder Girls;원더걸스|2008
Last Farewell;마지막 인사|BIGBANG;Big Bang;빅뱅|2007
Loser;~루저|BIGBANG;Big Bang;빅뱅|2015
Into the New World;다시 만난 세계|Girls' Generation;Girls Generation;SNSD;소녀시대|2007
Oh!;~오|Girls' Generation;Girls Generation;SNSD;소녀시대|2010
The Boys;~더 보이즈|Girls' Generation;Girls Generation;SNSD;소녀시대|2011
Love and War;사랑과 전쟁|Davichi;다비치|2008
Replay;누난 너무 예뻐|SHINee;Shinee;샤이니|2008
Sherlock;셜록|SHINee;Shinee;샤이니|2012
Lupin;~루팡|KARA;Kara;카라|2010
I Don't Care;~아이 돈 케어|2NE1;투애니원|2009
Lonely;~론리|2NE1;투애니원|2011
Bo Peep Bo Peep;~보핍보핍|T-ara;티아라|2009
Roly-Poly;~롤리폴리|T-ara;티아라|2011
Because of You;너 때문에|After School;애프터스쿨|2009
Again & Again;~어게인 앤 어게인|2PM|2009
Hot Issue;~핫이슈|4Minute;4minute;포미닛|2009
Saturday Night;토요일 밤에|Son Dam-bi;손담비|2009
Heartbreaker;~하트브레이커|G-DRAGON;G Dragon;GD;지드래곤|2009
Wedding Dress;~웨딩드레스|TAEYANG;Taeyang;태양|2009
You and I;너랑 나|IU;아이유|2011
Through the Night;밤편지|IU;아이유|2017
Love wins all;~러브 윈스 올|IU;아이유|2024
I'm a Loner;외톨이야|CNBLUE;씨엔블루|2010
Nu ABO;~누 예삐오|f(x);fx;에프엑스|2010
Hot Summer;~핫 썸머|f(x);fx;에프엑스|2011
Fiction;~픽션|BEAST;B2ST;비스트|2011
Alone;~나혼자;나 혼자|SISTAR;Sistar;씨스타|2012
Touch My Body;~터치 마이 바디|SISTAR;Sistar;씨스타|2014
That That;~댓댓|PSY + SUGA;Psy;싸이;슈가|2022
Cherry Blossom Ending;벚꽃 엔딩|Busker Busker;버스커 버스커|2012
The Chaser;추격자|INFINITE;Infinite;인피니트|2012
Heaven;~헤븐|Ailee;에일리|2012
1, 2, 3, 4;~원 투 쓰리 포|LEE HI;Lee Hi;이하이|2012
Overdose;중독|EXO;엑소|2014
Ko Ko Bop;~코코밥|EXO;엑소|2017
Bar Bar Bar;빠빠빠|Crayon Pop;크레용팝|2013
Spring Spring Spring;봄봄봄|Roy Kim;로이킴|2013
Bounce;~바운스|Cho Yong-pil;조용필|2013
No More Dream;~노 모어 드림|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2013
Mr. Chu;~미스터 츄|Apink;A Pink;에이핑크|2014
Some;썸|Soyou + Junggigo;소유;정기고|2014
Yanghwa Bridge;양화대교|Zion.T;자이언티|2014
Wi Ing Wi Ing;위잉위잉|HYUKOH;Hyukoh;혁오|2014
200%;~이백 퍼센트|AKMU;Akdong Musician;악동뮤지션;악뮤|2014
How Can I Love the Heartbreak, You're the One I Love;어떻게 이별까지 사랑하겠어, 널 사랑하는 거지;어떻게 이별까지 사랑하겠어|AKMU;Akdong Musician;악동뮤지션;악뮤|2019
Empty;공허해|WINNER;Winner;위너|2014
Happiness;행복|Red Velvet;레드벨벳|2014
Ice Cream Cake;~아이스크림 케이크|Red Velvet;레드벨벳|2015
Mr. Ambiguous;Mr.애매모호|MAMAMOO;Mamamoo;마마무|2014
I;~아이|TAEYEON;Taeyeon;태연|2015
Fine;~파인|TAEYEON;Taeyeon;태연|2017
Me Gustas Tu;오늘부터 우리는|GFRIEND;Gfriend;G-Friend;여자친구|2015
Like Ooh-Ahh;OOH-AHH하게|TWICE;Twice;트와이스|2015
Rhythm Ta;~리듬 타|iKON;Ikon;아이콘|2015
Everytime;~에브리타임|Chen + Punch;첸;펀치|2016
Always;~올웨이즈|Yoon Mi-rae;윤미래|2016
Stay With Me;~스테이 위드 미|Chanyeol + Punch;찬열;펀치|2016
Galaxy;우주를 줄게|BOL4;Bolbbalgan4;볼빨간사춘기|2016
Energetic;~에너제틱|Wanna One;워너원|2017
Rollin';~롤린|Brave Girls;브레이브걸스|2017
You Were Beautiful;예뻤어|DAY6;Day6;데이식스|2017
Time of Our Life;한 페이지가 될 수 있게|DAY6;Day6;데이식스|2019
Welcome to the Show;~웰컴 투 더 쇼|DAY6;Day6;데이식스|2024
La Vie en Rose;라비앙로즈|IZ*ONE;IZONE;아이즈원|2018
Every Day, Every Moment;모든 날, 모든 순간|Paul Kim;폴킴|2018
Gotta Go;벌써 12시|CHUNG HA;Chungha;청하|2019
For Lovers Who Hesitate;주저하는 연인들을 위해|Jannabi;잔나비|2019
Any Song;아무노래|ZICO;Zico;지코|2020
Beach Again;다시 여기 바닷가|SSAK3;싹쓰리|2020
Maria;마리아|Hwasa;화사|2020
Black Mamba;~블랙맘바|aespa;Aespa;에스파|2020
Dirty Work;~더티 워크|aespa;Aespa;에스파|2025
Traffic Light;신호등|Lee Mu-jin;Lee Mujin;이무진|2021
ASAP;~에이셉|STAYC;스테이씨|2021
Perfect Night;~퍼펙트 나이트|LE SSERAFIM;Le Sserafim;르세라핌|2023
Get A Guitar;~겟 어 기타|RIIZE;라이즈|2023
Power;~파워|G-DRAGON;G Dragon;GD;지드래곤|2024
Camellia Lady;동백아가씨|Lee Mi-ja;이미자|1964
With My Love;님과 함께|Nam Jin;남진|1972
The Beauty;미인|Shin Joong-hyun & Yup Juns;신중현과 엽전들|1974
Already Now;아니 벌써|Sanulrim;산울림|1977
The Man Back Then;그때 그 사람|Sim Soo-bong;심수봉|1978
A Million Roses;백만송이 장미|Sim Soo-bong;심수봉|1997
Woman Outside the Window;창밖의 여자|Cho Yong-pil;조용필|1980
Let's Go on a Trip;여행을 떠나요|Cho Yong-pil;조용필|1985
Mona Lisa;모나리자|Cho Yong-pil;조용필|1988
You, Whom I Met by Chance;어쩌다 마주친 그대|Songgolmae;송골매|1982
The Forgotten Season;잊혀진 계절|Lee Yong;이용|1982
Paper Crane;종이학|Jeon Young-rok;전영록|1982
The Unbloomed Flower;못다 핀 꽃 한송이|Kim Soo-chul;김수철|1983
Round and Round;빙글빙글|Nami;나미|1984
Sad Fate;슬픈 인연|Nami;나미|1985
Heenari;희나리|Goo Chang-mo;구창모|1985
Ah! The Good Old Days;아! 옛날이여|Lee Sun-hee;이선희|1985
Fate;인연|Lee Sun-hee;이선희|2005
Like Rain, Like Music;비처럼 음악처럼|Kim Hyun-sik;김현식|1986
My Love by My Side;내 사랑 내 곁에|Kim Hyun-sik;김현식|1991
Story of Rain and You;비와 당신의 이야기|Boohwal;부활|1986
The More I Love;사랑할수록|Boohwal;부활|1993
Never Ending Story;네버엔딩 스토리|Boohwal;부활|2002
Because I Love You;사랑하기 때문에|Yoo Jae-ha;유재하|1987
When Love Passes By;사랑이 지나가면|Lee Moon-sae;이문세|1987
Sunset Glow;붉은 노을|Lee Moon-sae;이문세|1988
Dance in the Rhythm;리듬 속의 그 춤을|Kim Wan-sun;김완선|1987
Last Night's Story;어젯밤 이야기|Sobangcha;소방차|1987
To You;그대에게|Infinite Track;무한궤도|1988
Damdadi;담다디|Lee Sang-eun;Lee Tzsche;이상은|1988
As Time Goes By;세월이 가면|Choi Ho-sub;최호섭|1988
Wishes;희망사항|Byun Jin-sub;변진섭|1989
Missing You;널 그리며|Park Nam-jung;박남정|1989
Girls' Generation;소녀시대|Lee Seung-chul;이승철|1989
Long Day;긴 하루|Lee Seung-chul;이승철|2004
No One Else;그런 사람 또 없습니다|Lee Seung-chul;이승철|2009
My Love;~마이 러브|Lee Seung-chul;이승철|2013
Encounter;만남|Noh Sa-yeon;노사연|1989
Okgyeong;옥경이|Tae Jin-ah;태진아|1989
Violet Fragrance;보랏빛 향기|Kang Susie;강수지|1990
Reflection of You in Your Smile;미소 속에 비친 그대|Shin Seung-hun;신승훈|1990
Invisible Love;보이지 않는 사랑|Shin Seung-hun;신승훈|1991
Very Old Couples;아주 오래된 연인들|015B;공일오비|1992
You in My Faded Memory;흐린 기억 속의 그대|Hyun Jin-young;현진영|1992
After Everyone Falls Asleep;모두 잠든 후에|Kim Won-jun;김원준|1992
Show;쇼|Kim Won-jun;김원준|1996
You in the Fantasy;환상 속의 그대|Seo Taiji and Boys;Seo Taiji;서태지;서태지와 아이들|1992
Dreaming of Balhae;발해를 꿈꾸며|Seo Taiji and Boys;Seo Taiji;서태지;서태지와 아이들|1994
Around Thirty;서른 즈음에|Kim Kwang-seok;김광석|1994
Look Back at Me;나를 돌아봐|Deux;듀스|1993
The World Is Strange;세상은 요지경|Shin Shin-ae;신신애|1993
Magic Castle;마법의 성|The Classic;더 클래식|1994
Cocktail Love;칵테일 사랑|Marronnier;마로니에|1994
One and a Half;일과 이분의 일|Two Two;투투|1994
Don't Leave Me;날 떠나지마|J.Y. Park;JYP;Park Jin-young;박진영|1994
She Was Pretty;그녀는 예뻤다|J.Y. Park;JYP;Park Jin-young;박진영|1997
Honey;~허니|J.Y. Park;JYP;Park Jin-young;박진영|1998
Etude of Memory;기억의 습작|Exhibition;전람회|1994
Snail;달팽이|Panic;패닉|1995
Left-Handed;왼손잡이|Panic;패닉|1995
Farewell Formula;이별공식|R.ef;알이에프|1995
Holding the End of This Night;이 밤의 끝을 잡고|Solid;솔리드|1995
Destiny;천생연분|Solid;솔리드|1996
Eve's Warning;이브의 경고|Park Mi-kyung;박미경|1995
Murphy's Law;머피의 법칙|DJ DOC;디제이 디오씨|1995
Summer Story;여름 이야기|DJ DOC;디제이 디오씨|1996
Dance with DOC;DOC와 춤을|DJ DOC;디제이 디오씨|1997
Black Cat Nero;검은 고양이|Turbo;터보|1995
Twist King;트위스트 킹|Turbo;터보|1996
For a Thousand Days;천일동안|Lee Seung-hwan;이승환|1995
About Romance;낭만에 대하여|Choi Baek-ho;최백호|1995
Speed;스피드|Kim Gun-mo;김건모|1996
3! 4!;쓰리 포|Roo'Ra;Roora;룰라|1996
Affection;정|Young Turks Club;영턱스클럽|1996
Drunken Confession;취중진담|Kim Dong-ryul;김동률|1996
Like a Child;아이처럼|Kim Dong-ryul;김동률|2008
Tell Me;말해줘;~텔 미|Jinusean;지누션|1997
Phone Number;전화번호|Jinusean;지누션|2004
Rose of Betrayal;배반의 장미|Uhm Jung-hwa;엄정화|1997
Invitation;초대|Uhm Jung-hwa;엄정화|1998
I Don't Know;몰라|Uhm Jung-hwa;엄정화|1999
D.I.S.C.O;~디스코|Uhm Jung-hwa;엄정화|2008
Pomsaengpomsa;폼생폼사|Sechs Kies;젝스키스|1997
School Song;학원별곡|Sechs Kies;젝스키스|1997
Full of Happiness;행복|H.O.T.;HOT;에이치오티|1997
Hope;빛|H.O.T.;HOT;에이치오티|1998
Hey Hey Hey;~헤이 헤이 헤이|Jaurim;자우림|1997
Magic Carpet Ride;매직 카펫 라이드|Jaurim;자우림|2000
Hahaha Song;하하하쏭|Jaurim;자우림|2004
Twenty-Five, Twenty-One;스물다섯, 스물하나|Jaurim;자우림|2013
The Day After We Broke Up;헤어진 다음날|Lee Hyun-woo;이현우|1997
Chau Chau;챠우챠우|Delispice;델리스파이스|1997
Confession;고백|Delispice;델리스파이스|2003
Once Again;그때 또 다시|Im Chang-jung;임창정|1997
A Glass of Soju;소주 한 잔|Im Chang-jung;임창정|2003
A Goose's Dream;거위의 꿈|Carnival;카니발|1997
I Love You;너를 사랑해|S.E.S.;SES;에스이에스|1998
Be Natural;~비 내추럴|S.E.S.;SES;에스이에스|2000
Ruby;루비|Fin.K.L;FinKL;핑클|1998
White;화이트|Fin.K.L;FinKL;핑클|1999
Sad Love;애상|Cool;쿨|1998
Aloha;아로하|Cool;쿨|2001
To Heaven;~투 헤븐|Jo Sung-mo;Cho Sung-mo;조성모|1998
Do You Know;아시나요|Jo Sung-mo;Cho Sung-mo;조성모|2000
Thorn Tree;가시나무|Jo Sung-mo;Cho Sung-mo;조성모|2000
1TYM;~원타임|1TYM;원타임|1998
One Love;~원 러브|1TYM;원타임|2000
Hot;Hot 뜨거;핫 뜨거|1TYM;원타임|2003
Things I Can't Do for You;해줄 수 없는 일|Park Hyo-shin;박효신|1999
Snow Flower;눈의 꽃|Park Hyo-shin;박효신|2004
Wild Flower;야생화|Park Hyo-shin;박효신|2014
Choice;선택|Baek Ji-young;Baek Z Young;백지영|1999
Dash;~대쉬;~대시|Baek Ji-young;Baek Z Young;백지영|2000
Don't Love;사랑 안해|Baek Ji-young;Baek Z Young;백지영|2006
Like Being Hit by a Bullet;총 맞은 것처럼|Baek Ji-young;Baek Z Young;백지영|2008
That Woman;그 여자|Baek Ji-young;Baek Z Young;백지영|2010
Habit;습관|Roller Coaster;롤러코스터|1999
Killer;~킬러|Baby V.O.X.;Baby Vox;베이비복스|1999
Coincidence;우연|Baby V.O.X.;Baby Vox;베이비복스|2002
Arcade;오락실|Hans Band;한스밴드|1999
Do You Still Shine;여전히 아름다운지|Toy;토이|1999
Good Person;좋은 사람|Toy;토이|2001
Passionate Goodbye;뜨거운 안녕|Toy;토이|2007
Lies;거짓말|g.o.d;god;지오디|2000
One Candle;촛불 하나|g.o.d;god;지오디|2000
Sky Blue Balloon;하늘색 풍선|g.o.d;god;지오디|2000
Give It to Me;줄래|Lee Jung-hyun;이정현|2000
Shaken Friendship;흔들린 우정|Hong Kyung-min;홍경민|2000
Oppa;오빠|Wax;왁스|2000
Fixing My Makeup;화장을 고치고|Wax;왁스|2001
Bruise;멍|Kim Hyun-jung;김현정|2000
First Love;초련|Clon;클론|2000
For You;너를 위해|Yim Jae-beom;Lim Jae-beom;임재범|2000
Please;제발|Lee So-ra;이소라|2000
The Wind Blows;바람이 분다|Lee So-ra;이소라|2004
ID Peace B;~아이디 피스비|BoA;보아|2000
Girls on Top;~걸스 온 탑|BoA;보아|2005
Only One;~온리 원|BoA;보아|2012
Bird;새|PSY;Psy;싸이|2001
Entertainer;연예인|PSY;Psy;싸이|2006
It's Art;예술이야|PSY;Psy;싸이|2010
Right Now;~라잇 나우|PSY;Psy;싸이|2010
Daddy;~대디|PSY;Psy;싸이|2015
Napal Baji;나팔바지|PSY;Psy;싸이|2015
New Face;~뉴 페이스|PSY;Psy;싸이|2017
My Lips Like Warm Coffee;내 입술... 따뜻한 커피처럼;내 입술 따뜻한 커피처럼|S#arp;Sharp;샵|2001
Already One Year;벌써 일년;벌써 1년|Brown Eyes;브라운 아이즈|2001
Deep in the Night;밤이 깊었네|Crying Nut;크라잉넛|2001
Good Life;~굿 라이프|Drunken Tiger;드렁큰 타이거|2001
It Would Be Good;좋을텐데|Sung Si-kyung;성시경|2002
On the Street;거리에서|Sung Si-kyung;성시경|2006
In a Dream;꿈에|Lena Park;Park Jung-hyun;박정현|2002
Can't I;안되나요|Wheesung;휘성|2002
With Me;~위드 미|Wheesung;휘성|2003
Insomnia;불면증;~인썸니아|Wheesung;휘성|2009
Romantic Cat;낭만고양이|Cherry Filter;체리필터|2002
Flying Duck;오리 날다|Cherry Filter;체리필터|2003
Sweet Dream;~스위트 드림|Jang Na-ra;장나라|2002
I Miss You;보고 싶다|Kim Bum-soo;Kim Beom-soo;김범수|2002
Goodbye for a Moment;잠시만 안녕|MC the Max;M.C the Max;엠씨더맥스|2002
How to Avoid the Sun;태양을 피하는 방법|Rain;비|2003
Gang;깡|Rain;비|2017
Break Away;~브레이크 어웨이|Big Mama;빅마마|2003
Resignation;체념|Big Mama;빅마마|2003
Was It True Love;정말 사랑했을까|Brown Eyed Soul;브라운 아이드 소울|2003
If You Come Back;그대 돌아오면|Gummy;거미|2003
Memory Loss;기억상실|Gummy;거미|2004
You Are My Everything;~유 아 마이 에브리띵|Gummy;거미|2016
Run to the Sky;하늘을 달리다|Lee Juck;이적|2003
Thank Goodness;다행이다|Lee Juck;이적|2007
Loveholic;~러브홀릭|Loveholic;Loveholics;러브홀릭|2003
Butterfly;~버터플라이|Loveholic;Loveholics;러브홀릭|2008
I Really Like You;니가 참 좋아|Jewelry;쥬얼리|2003
One More Time;~원 모어 타임|Jewelry;쥬얼리|2008
Goodbye;안녕|Park Hye-kyung;박혜경|2003
Y;~와이|Freestyle;프리스타일|2004
Two of Us;둘이서|Chae Yeon;채연|2004
One Man;한 남자|Kim Jong-kook;김종국|2004
Lovely;사랑스러워|Kim Jong-kook;김종국|2005
Balloons;풍선|TVXQ;TVXQ!;DBSK;Tohoshinki;동방신기|2006
Keep Your Head Down;왜|TVXQ;TVXQ!;DBSK;Tohoshinki;동방신기|2011
Will You Marry Me;결혼해 줄래|Lee Seung-gi;이승기|2009
Return;되돌리다|Lee Seung-gi;이승기|2012
Thorn;가시|Buzz;버즈|2005
You Don't Know Men;남자를 몰라|Buzz;버즈|2006
As I Live;살다가|SG Wannabe;SG워너비|2005
My Person;내 사람|SG Wannabe;SG워너비|2006
Lalala;라라라|SG Wannabe;SG워너비|2008
She Is;~쉬 이즈|Clazziquai Project;Clazziquai;클래지콰이|2005
I Have a Lover;애인... 있어요;애인 있어요|Lee Eun-mi;이은미|2005
Unconditional;무조건|Park Sang-cheol;박상철|2005
Go Back;고백|Dynamic Duo;다이나믹 듀오|2005
Attendance Check;출첵|Dynamic Duo;다이나믹 듀오|2007
BAAAM;~뱀|Dynamic Duo;다이나믹 듀오|2013
Clown;광대|Leessang;리쌍|2005
I'm Not Laughing;내가 웃는게 아니야|Leessang;리쌍|2005
Girl Who Can't Break Up, Boy Who Can't Leave;헤어지지 못하는 여자, 떠나가지 못하는 남자|Leessang;리쌍|2009
Turned Off the TV;TV를 껐네;티비를 껐네|Leessang;리쌍|2011
Flying Butterfly;나는 나비|YB;Yoon Do-hyun Band;윤도현 밴드;윤도현밴드|2006
A Woman's Scent;여인의 향기|Seeya;씨야|2006
Sister's Dream;누나의 꿈|Hyun Young;현영|2006
Shabang Shabang;샤방샤방|Park Hyun-bin;박현빈|2008
Fan;~팬|Epik High;에픽하이|2007
Love Love Love;~러브 러브 러브|Epik High;에픽하이|2007
One;~원|Epik High;에픽하이|2008
Umbrella;우산|Epik High;에픽하이|2008
Happen Ending;헤픈엔딩|Epik High;에픽하이|2014
Love Story;연애소설|Epik High;에픽하이|2017
Sonata of Temptation;유혹의 소나타|Ivy;아이비|2007
Lovesick;사랑앓이|FT Island;F.T. Island;FTISLAND;FT아일랜드|2007
Hawaiian Couple;하와이안 커플|Humming Urban Stereo;허밍어반스테레오|2007
Password 486;비밀번호 486|Younha;윤하|2007
Oort Cloud;오르트구름|Younha;윤하|2021
Event Horizon;사건의 지평선|Younha;윤하|2022
A Goose's Dream;거위의 꿈|Insooni;인순이|2007
Irony;아이러니|Wonder Girls;원더걸스|2007
Be My Baby;~비 마이 베이비|Wonder Girls;원더걸스|2011
Like This;~라이크 디스|Wonder Girls;원더걸스|2012
Why So Lonely;~와이 소 론리|Wonder Girls;원더걸스|2016
Kissing You;~키싱 유|Girls' Generation;Girls Generation;SNSD;소녀시대|2008
Run Devil Run;~런 데빌 런|Girls' Generation;Girls Generation;SNSD;소녀시대|2010
Hoot;훗|Girls' Generation;Girls Generation;SNSD;소녀시대|2010
Mr.Mr.;~미스터 미스터|Girls' Generation;Girls Generation;SNSD;소녀시대|2014
Party;~파티|Girls' Generation;Girls Generation;SNSD;소녀시대|2015
Holiday Night;~홀리데이 나이트|Girls' Generation;Girls Generation;SNSD;소녀시대|2017
FOREVER 1;Forever One;~포에버 원|Girls' Generation;Girls Generation;SNSD;소녀시대|2022
Twinkle;~트윙클|Girls' Generation-TTS;TaeTiSeo;TTS;태티서|2012
Sunset Glow;붉은 노을|BIGBANG;Big Bang;빅뱅|2008
Tonight;~투나잇|BIGBANG;Big Bang;빅뱅|2011
Blue;~블루|BIGBANG;Big Bang;빅뱅|2012
Bae Bae;~베베|BIGBANG;Big Bang;빅뱅|2015
If You;~이프 유|BIGBANG;Big Bang;빅뱅|2015
Sober;맨정신|BIGBANG;Big Bang;빅뱅|2015
We Like 2 Party;~위 라이크 투 파티|BIGBANG;Big Bang;빅뱅|2015
FXXK IT;에라 모르겠다|BIGBANG;Big Bang;빅뱅|2016
Flower Road;꽃 길|BIGBANG;Big Bang;빅뱅|2018
Still Life;봄여름가을겨울|BIGBANG;Big Bang;빅뱅|2022
High High;~하이 하이|GD & TOP;지디 앤 탑;지디앤탑|2010
One of a Kind;~원 오브 어 카인드|G-DRAGON;G Dragon;GD;지드래곤|2012
Untitled, 2014;Untitled;무제|G-DRAGON;G Dragon;GD;지드래곤|2017
Home Sweet Home;~홈 스위트 홈|G-DRAGON;G Dragon;GD;지드래곤|2024
Too Bad;~투 배드|G-DRAGON;G Dragon;GD;지드래곤|2025
Look Only at Me;나만 바라봐|TAEYANG;Taeyang;태양|2008
Ringa Linga;링가 링가|TAEYANG;Taeyang;태양|2013
VIBE;~바이브|TAEYANG;Taeyang;태양|2023
Look at Me, Gwisoon;날 봐, 귀순;날 봐 귀순|Daesung;대성|2008
Can't Nobody;~캔트 노바디|2NE1;투애니원|2010
Ugly;~어글리|2NE1;투애니원|2011
Falling in Love;~폴링 인 러브|2NE1;투애니원|2013
Missing You;그리워해요|2NE1;투애니원|2013
Come Back Home;~컴백홈|2NE1;투애니원|2014
The Baddest Female;나쁜 기집애|CL;씨엘|2013
L.O.V.E;~러브|Brown Eyed Girls;브라운아이드걸스|2008
How Come;어쩌다|Brown Eyed Girls;브라운아이드걸스|2008
Sign;~사인|Brown Eyed Girls;브라운아이드걸스|2009
Sixth Sense;식스 센스|Brown Eyed Girls;브라운아이드걸스|2011
Irreversible;돌이킬 수 없는|Gain;Ga-In;가인|2010
Bloom;피어나|Gain;Ga-In;가인|2012
Crazy;미쳤어|Son Dam-bi;손담비|2008
Cinderella;신데렐라|Seo In-young;서인영|2008
Circus;서커스|MC Mong;MC몽|2008
Time Walking on Memory;기억을 걷는 시간|Nell;넬|2008
Cheap Coffee;싸구려 커피|Kiha & The Faces;Jang Kiha and the Faces;장기하와 얼굴들|2008
Just That Kind of Relationship;그렇고 그런 사이|Kiha & The Faces;Jang Kiha and the Faces;장기하와 얼굴들|2011
Antifreeze;~안티프리즈|The Black Skirts;검정치마|2008
EVERYTHING;~에브리띵|The Black Skirts;검정치마|2016
10 Points Out of 10;10점 만점에 10점|2PM|2008
Heartbeat;~하트비트|2PM|2009
My House;우리집|2PM|2015
This Song;이 노래|2AM|2008
Can't Let You Go Even If I Die;죽어도 못 보내|2AM|2010
Juliette;줄리엣|SHINee;Shinee;샤이니|2009
Hello;~헬로|SHINee;Shinee;샤이니|2010
Dream Girl;~드림 걸|SHINee;Shinee;샤이니|2013
Everybody;~에브리바디|SHINee;Shinee;샤이니|2013
Good Evening;데리러 가|SHINee;Shinee;샤이니|2018
Don't Call Me;~돈 콜 미|SHINee;Shinee;샤이니|2021
MOVE;~무브|TAEMIN;Taemin;태민|2017
Guilty;~길티|TAEMIN;Taemin;태민|2023
Pretty Girl;~프리티 걸|KARA;Kara;카라|2008
Honey;~허니|KARA;Kara;카라|2009
Jumping;점핑|KARA;Kara;카라|2010
STEP;~스텝|KARA;Kara;카라|2011
Rokkugo;로꾸거!!!;로꾸거|Super Junior-T;Super Junior T;슈퍼주니어-T|2007
Bonamana;미인아|Super Junior;Suju;슈퍼주니어|2010
Sexy, Free & Single;~섹시 프리 앤 싱글|Super Junior;Suju;슈퍼주니어|2012
Devil;~데빌|Super Junior;Suju;슈퍼주니어|2015
8282;~팔이팔이|Davichi;다비치|2009
Don't Say Goodbye;안녕이라고 말하지마|Davichi;다비치|2011
This Love;이 사랑|Davichi;다비치|2016
Battery of Love;사랑의 배터리|Hong Jin-young;홍진영|2009
Thumb Up;엄지 척|Hong Jin-young;홍진영|2016
Naengmyeon;냉면|Park Myung-soo & Jessica;박명수 & 제시카;박명수;제시카|2009
Tears Falling;눈물이 뚝뚝|K.Will;KWill;케이윌|2009
My Heart Beating;가슴이 뛴다|K.Will;KWill;케이윌|2011
Please Don't;이러지마 제발|K.Will;KWill;케이윌|2012
Without a Heart;심장이 없어|8Eight;에이트|2009
Man Man Ha Ni;만만하니|U-KISS;UKISS;유키스|2009
Oh Yeah;~오 예|MBLAQ;엠블랙|2009
Because I'm Stupid;내 머리가 나빠서|SS501;더블에스오공일|2009
Love Like This;네게로|SS501;더블에스오공일|2009
LA chA TA;라차타|f(x);fx;에프엑스|2009
Pinocchio;Danger;피노키오|f(x);fx;에프엑스|2011
Rum Pum Pum Pum;첫 사랑니|f(x);fx;에프엑스|2013
4 Walls;~포 월즈|f(x);fx;에프엑스|2015
You Drive Me Crazy;너 때문에 미쳐|T-ara;티아라|2010
Cry Cry;~크라이 크라이|T-ara;티아라|2011
Lovey-Dovey;~러비더비|T-ara;티아라|2012
Sexy Love;~섹시 러브|T-ara;티아라|2012
Number Nine;No. 9;넘버나인|T-ara;티아라|2013
Trouble Maker;~트러블메이커|Trouble Maker;트러블메이커|2011
Now;내일은 없어;~나우|Trouble Maker;트러블메이커|2013
Ice Cream;~아이스크림|HyunA;Hyuna;현아|2012
Red;빨개요|HyunA;Hyuna;현아|2014
Huh;~허|4Minute;4minute;포미닛|2010
Mirror Mirror;거울아 거울아|4Minute;4minute;포미닛|2011
Volume Up;~볼륨 업|4Minute;4minute;포미닛|2012
What's Your Name?;What's Your Name;이름이 뭐예요?;이름이 뭐예요|4Minute;4minute;포미닛|2013
Crazy;미쳐|4Minute;4minute;포미닛|2015
Magic;~매직|Secret;시크릿|2010
Madonna;마돈나|Secret;시크릿|2010
Shy Boy;샤이보이|Secret;시크릿|2011
Starlight Moonlight;별빛달빛|Secret;시크릿|2011
Breathe;~브리드|miss A;Miss A;미쓰에이|2010
Good-bye Baby;~굿바이 베이비|miss A;Miss A;미쓰에이|2011
I Don't Need a Man;남자 없이 잘 살아|miss A;Miss A;미쓰에이|2012
Hush;~허쉬|miss A;Miss A;미쓰에이|2013
Only You;다른 남자 말고 너|miss A;Miss A;미쓰에이|2015
Magic Girl;마법소녀|Orange Caramel;오렌지캬라멜|2010
Lipstick;립스틱|Orange Caramel;오렌지캬라멜|2012
Catallena;까탈레나|Orange Caramel;오렌지캬라멜|2014
Bang!;~뱅|After School;애프터스쿨|2010
Flashback;~플래시백|After School;애프터스쿨|2012
Ma Boy;~마 보이|Sistar19;씨스타19|2011
Gone Not Around Any Longer;있다 없으니까|Sistar19;씨스타19|2013
So Cool;~쏘 쿨|SISTAR;Sistar;씨스타|2011
Loving U;~러빙 유|SISTAR;Sistar;씨스타|2012
Give It to Me;~기브 잇 투 미|SISTAR;Sistar;씨스타|2013
I Swear;~아이 스웨어|SISTAR;Sistar;씨스타|2014
Shake It;~쉐이크 잇|SISTAR;Sistar;씨스타|2015
Twinkle Twinkle;반짝반짝|Girl's Day;Girls Day;걸스데이|2011
Expectation;기대해|Girl's Day;Girls Day;걸스데이|2013
Something;~썸씽|Girl's Day;Girls Day;걸스데이|2014
Darling;~달링|Girl's Day;Girls Day;걸스데이|2014
Ring My Bell;링마벨|Girl's Day;Girls Day;걸스데이|2015
Miniskirt;짧은 치마|AOA;에이오에이|2014
Short Hair;단발머리|AOA;에이오에이|2014
Like a Cat;사뿐사뿐|AOA;에이오에이|2014
Heart Attack;심쿵해|AOA;에이오에이|2015
Ah Yeah;아예|EXID|2015
Hot Pink;핫핑크|EXID|2015
DDD;덜덜덜|EXID|2017
I Don't Know;몰라요|Apink;A Pink;에이핑크|2011
My My;~마이 마이|Apink;A Pink;에이핑크|2011
LUV;~러브|Apink;A Pink;에이핑크|2014
Remember;~리멤버|Apink;A Pink;에이핑크|2015
I'm So Sick;1도 없어|Apink;A Pink;에이핑크|2018
Dumhdurum;덤더럼|Apink;A Pink;에이핑크|2020
Shock;쇼크|BEAST;B2ST;비스트|2010
On Rainy Days;비가 오는 날엔|BEAST;B2ST;비스트|2011
Beautiful Night;아름다운 밤이야|BEAST;B2ST;비스트|2012
Good Luck;~굿 럭|BEAST;B2ST;비스트|2014
12:30;12시 30분|BEAST;B2ST;비스트|2014
Plz Don't Be Sad;얼굴 찌푸리지 말아요|Highlight;하이라이트|2017
Be Mine;내꺼하자|INFINITE;Infinite;인피니트|2011
Man in Love;남자가 사랑할 때|INFINITE;Infinite;인피니트|2013
Last Romeo;~라스트 로미오|INFINITE;Infinite;인피니트|2014
Bad;~배드|INFINITE;Infinite;인피니트|2015
Miss Right;긴 생머리 그녀|TEEN TOP;Teen Top;틴탑|2013
Rocking;장난아냐|TEEN TOP;Teen Top;틴탑|2013
Nillili Mambo;닐리리맘보|Block B;블락비|2012
Very Good;~베리 굿|Block B;블락비|2013
HER;~허|Block B;블락비|2014
Toy;~토이|Block B;블락비|2016
YESTERDAY;~예스터데이|Block B;블락비|2017
Warrior;워리어|B.A.P;BAP;비에이피|2012
One Shot;~원 샷|B.A.P;BAP;비에이피|2013
What's Happening?;What's Happening;이게 무슨 일이야|B1A4;비원에이포|2013
Lonely;없구나;~론리|B1A4;비원에이포|2014
Mazeltov;~마젤토브|ZE:A;ZEA;제국의아이들|2010
Aftermath;후유증|ZE:A;ZEA;제국의아이들|2012
On and On;다칠 준비가 돼 있어|VIXX;빅스|2013
Voodoo Doll;저주인형|VIXX;빅스|2013
Shangri-La;도원경|VIXX;빅스|2017
It's Okay;괜찮아요|BTOB;비투비|2015
Missing You;그리워하다|BTOB;비투비|2017
Only One for Me;너 없인 안 된다|BTOB;비투비|2018
A;~에이|GOT7;갓세븐|2014
Just Right;딱 좋아|GOT7;갓세븐|2015
If You Do;니가 하면|GOT7;갓세븐|2015
Hard Carry;하드캐리|GOT7;갓세븐|2016
Lullaby;~럴러바이|GOT7;갓세븐|2018
FACE;~페이스|NU'EST;NUEST;뉴이스트|2012
Boo;~부|IU;아이유|2009
Nagging;잔소리|IU;아이유|2010
Hold My Hand;내 손을 잡아|IU;아이유|2011
Every End of the Day;하루 끝|IU;아이유|2012
The Red Shoes;분홍신|IU;아이유|2013
Friday;금요일에 만나요|IU;아이유|2013
My Old Story;나의 옛날이야기|IU;아이유|2014
The Meaning of You;너의 의미|IU;아이유|2014
Twenty-Three;스물셋|IU;아이유|2015
Heart;마음|IU;아이유|2015
BBIBBI;삐삐|IU;아이유|2018
Love Poem;~러브 포엠|IU;아이유|2019
eight;에잇|IU;아이유|2020
strawberry moon;~스트로베리 문|IU;아이유|2021
Holssi;홀씨|IU;아이유|2024
Never Ending Story;네버엔딩 스토리|IU;아이유|2025
Not Spring, Love, or Cherry Blossoms;봄 사랑 벚꽃 말고|HIGH4 + IU;High4;하이포;아이유|2014
Americano;아메리카노|10cm;10CM;십센치|2010
What the Spring??;What the Spring;봄이 좋냐??;봄이 좋냐|10cm;10CM;십센치|2016
Phonecert;폰서트|10cm;10CM;십센치|2017
To Reach You;너에게 닿기를|10cm;10CM;십센치|2025
Yeosu Night Sea;여수 밤바다|Busker Busker;버스커 버스커|2012
Love, at First;처음엔 사랑이란게|Busker Busker;버스커 버스커|2013
Beautiful Night;아름다운 밤|Ulala Session;울랄라세션|2012
Hello;~헬로|Huh Gak;허각|2011
You Look Good;좋아보여|Verbal Jint;버벌진트|2011
Memory of the Wind;바람기억|Naul;나얼|2012
See Through;씨스루|Primary;프라이머리|2012
I'll Show You;보여줄게|Ailee;에일리|2012
U&I;U and I;~유앤아이|Ailee;에일리|2013
I Will Go to You Like the First Snow;첫눈처럼 너에게 가겠다|Ailee;에일리|2017
Chitty Chitty Bang Bang;~치티 치티 뱅뱅|Lee Hyori;이효리|2010
Bad Girls;배드걸|Lee Hyori;이효리|2013
Miss Korea;미스코리아|Lee Hyori;이효리|2013
What About My Age;내 나이가 어때서|Oh Seung-keun;Oh Seung-geun;오승근|2012
Amor Fati;아모르 파티|Kim Yon-ja;Kim Yeon-ja;김연자|2013
JOAH;좋아|Jay Park;박재범|2013
MOMMAE;몸매|Jay Park;박재범|2015
All I Wanna Do;~올 아이 워너 두|Jay Park;박재범|2016
GANADARA;가나다라|Jay Park;박재범|2022
Stupid in Love;착해 빠졌어|Mad Clown + Soyou;Mad Clown;매드클라운;소유|2013
Rose;~로즈|LEE HI;Lee Hi;이하이|2013
Breathe;한숨|LEE HI;Lee Hi;이하이|2016
HOLO;홀로|LEE HI;Lee Hi;이하이|2020
Boy in Luv;상남자|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2014
Dope;쩔어|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2015
Run;~런|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2015
Go Go;고민보다 Go;고민보다 고|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2017
Euphoria;~유포리아|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2018
Black Swan;~블랙 스완|BTS;Bangtan Boys;Bangtan Sonyeondan;방탄소년단|2020
Daechwita;대취타|Agust D;SUGA;Suga;슈가;어거스트 디|2020
Haegeum;해금|Agust D;SUGA;Suga;슈가;어거스트 디|2023
Super Tuna;슈퍼 참치|Jin;진|2021
The Astronaut;~디 애스트로넛|Jin;진|2022
Running Wild;~러닝 와일드|Jin;진|2024
Slow Dancing;~슬로우 댄싱|V;뷔|2023
Love Me Again;~러브 미 어게인|V;뷔|2023
FRI(END)S;Friends;~프렌즈|V;뷔|2024
MORE;~모어|j-hope;J-Hope;제이홉|2022
Wild Flower;들꽃놀이|RM;Rap Monster;알엠|2022
3D;~쓰리디|Jungkook;Jung Kook;정국|2023
STAY;~스테이|BLACKPINK;Black Pink;블랙핑크|2016
Forever Young;~포에버 영|BLACKPINK;Black Pink;블랙핑크|2018
Pretty Savage;~프리티 새비지|BLACKPINK;Black Pink;블랙핑크|2020
Gone;~곤|ROSÉ;Rose;로제|2021
number one girl;~넘버 원 걸|ROSÉ;Rose;로제|2024
toxic till the end;~톡식 틸 디 엔드|ROSÉ;Rose;로제|2024
You & Me;You and Me;~유 앤 미|JENNIE;Jennie;제니|2023
ZEN;~젠|JENNIE;Jennie;제니|2025
New Woman;~뉴 우먼|LISA;Lisa;리사|2024
earthquake;~어스퀘이크|JISOO;Jisoo;지수|2025
MAMA;~마마|EXO;엑소|2012
Wolf;늑대와 미녀|EXO;엑소|2013
Miracles in December;12월의 기적|EXO;엑소|2013
The First Snow;첫 눈|EXO;엑소|2013
Power;~파워|EXO;엑소|2017
Tempo;~템포|EXO;엑소|2018
Cream Soda;~크림 소다|EXO;엑소|2023
UN Village;~유엔 빌리지|Baekhyun;백현|2019
Candy;~캔디|Baekhyun;백현|2020
Mmmh;음|KAI;Kai;카이|2020
Rover;~로버|KAI;Kai;카이|2023
Dream;~드림|Suzy + Baekhyun;수지;백현|2016
If;만약에|TAEYEON;Taeyeon;태연|2008
Rain;~레인|TAEYEON;Taeyeon;태연|2016
Why;~와이|TAEYEON;Taeyeon;태연|2016
Four Seasons;사계|TAEYEON;Taeyeon;태연|2019
Spark;불티|TAEYEON;Taeyeon;태연|2019
Weekend;~위켄드|TAEYEON;Taeyeon;태연|2021
INVU;~아이엔비유|TAEYEON;Taeyeon;태연|2022
To. X;~투 엑스|TAEYEON;Taeyeon;태연|2023
One of These Nights;7월 7일|Red Velvet;레드벨벳|2016
Peek-A-Boo;피카부|Red Velvet;레드벨벳|2017
Power Up;~파워 업|Red Velvet;레드벨벳|2018
Zimzalabim;짐살라빔|Red Velvet;레드벨벳|2019
Umpah Umpah;음파음파|Red Velvet;레드벨벳|2019
Queendom;~퀸덤|Red Velvet;레드벨벳|2021
Cosmic;~코스믹|Red Velvet;레드벨벳|2024
24 Hours;24시간이 모자라|SUNMI;Sunmi;선미|2013
Full Moon;보름달|SUNMI;Sunmi;선미|2014
Heroine;주인공|SUNMI;Sunmi;선미|2018
Siren;사이렌|SUNMI;Sunmi;선미|2018
LALALAY;날라리|SUNMI;Sunmi;선미|2019
pporappippam;보라빛 밤|SUNMI;Sunmi;선미|2020
Um Oh Ah Yeh;음오아예|MAMAMOO;Mamamoo;마마무|2015
You're the Best;넌 is 뭔들;넌 이즈 뭔들|MAMAMOO;Mamamoo;마마무|2016
Décalcomanie;Decalcomanie;데칼코마니|MAMAMOO;Mamamoo;마마무|2016
Yes I Am;나로 말할 것 같으면|MAMAMOO;Mamamoo;마마무|2017
gogobebe;고고베베|MAMAMOO;Mamamoo;마마무|2019
Dingga;딩가딩가|MAMAMOO;Mamamoo;마마무|2020
AYA;~아야|MAMAMOO;Mamamoo;마마무|2020
TWIT;멍청이|Hwasa;화사|2019
I Love My Body;~아이 러브 마이 바디|Hwasa;화사|2023
Good Goodbye;~굿 굿바이|Hwasa;화사|2025
Glass Bead;유리구슬|GFRIEND;Gfriend;G-Friend;여자친구|2015
Time for the Moon Night;밤|GFRIEND;Gfriend;G-Friend;여자친구|2018
Navillera;너 그리고 나|GFRIEND;Gfriend;G-Friend;여자친구|2016
Fingertip;~핑거팁|GFRIEND;Gfriend;G-Friend;여자친구|2017
Love Whisper;귀를 기울이면|GFRIEND;Gfriend;G-Friend;여자친구|2017
Sunrise;해야|GFRIEND;Gfriend;G-Friend;여자친구|2019
MAGO;~마고|GFRIEND;Gfriend;G-Friend;여자친구|2020
Secret Garden;비밀정원|OH MY GIRL;오마이걸|2018
Remember Me;불꽃놀이|OH MY GIRL;오마이걸|2018
The Fifth Season;다섯 번째 계절|OH MY GIRL;오마이걸|2019
Nonstop;살짝 설렜어|OH MY GIRL;오마이걸|2020
Dolphin;~돌핀|OH MY GIRL;오마이걸|2020
Dun Dun Dance;던 던 댄스|OH MY GIRL;오마이걸|2021
Destiny;나의 지구|Lovelyz;러블리즈|2016
Now, We;지금, 우리;지금 우리|Lovelyz;러블리즈|2017
Secret;비밀이야|WJSN;Cosmic Girls;우주소녀|2016
Save Me, Save You;부탁해|WJSN;Cosmic Girls;우주소녀|2018
As You Wish;이루리|WJSN;Cosmic Girls;우주소녀|2019
Hi High;~하이 하이|LOONA;이달의 소녀|2018
Butterfly;~버터플라이|LOONA;이달의 소녀|2019
So What;~쏘 왓|LOONA;이달의 소녀|2020
PTT (Paint the Town);PTT;Paint the Town|LOONA;이달의 소녀|2021
Dream Girls;~드림 걸스|I.O.I;IOI;아이오아이|2016
Downpour;소나기|I.O.I;IOI;아이오아이|2017
Never;~네버|Wanna One;워너원|2017
Beautiful;~뷰티풀|Wanna One;워너원|2017
I Promise You;약속해요|Wanna One;워너원|2018
Spring Breeze;봄바람|Wanna One;워너원|2018
It's Me;Pick Me;나야 나|PRODUCE 101 Season 2;Produce 101;프로듀스 101 시즌2;프로듀스 101|2017
Heart Shaker;~하트 셰이커|TWICE;Twice;트와이스|2017
YES or YES;~예스 오어 예스|TWICE;Twice;트와이스|2018
MORE & MORE;More and More;~모어 앤 모어|TWICE;Twice;트와이스|2020
I CAN'T STOP ME;~아이 캔트 스톱 미|TWICE;Twice;트와이스|2020
Alcohol-Free;~알콜 프리|TWICE;Twice;트와이스|2021
SCIENTIST;~사이언티스트|TWICE;Twice;트와이스|2021
SET ME FREE;~셋 미 프리|TWICE;Twice;트와이스|2023
MOONLIGHT SUNRISE;~문라이트 선라이즈|TWICE;Twice;트와이스|2023
ONE SPARK;~원 스파크|TWICE;Twice;트와이스|2024
Strategy;~스트래티지|TWICE;Twice;트와이스|2024
POP!;~팝|NAYEON;Nayeon;나연|2022
ABCD;~에이비씨디|NAYEON;Nayeon;나연|2024
Killin' Me Good;~킬링 미 굿|JIHYO;Jihyo;지효|2023
BIRTHDAY;~벌스데이|SOMI;Jeon Somi;전소미|2019
DUMB DUMB;~덤덤|SOMI;Jeon Somi;전소미|2021
Fast Forward;~패스트 포워드|SOMI;Jeon Somi;전소미|2023
Not Shy;~낫 샤이|ITZY;Itzy;있지|2020
In the morning;마.피.아. In the morning;마피아|ITZY;Itzy;있지|2021
SNEAKERS;~스니커즈|ITZY;Itzy;있지|2022
CAKE;~케이크|ITZY;Itzy;있지|2023
UNTOUCHABLE;~언터처블|ITZY;Itzy;있지|2024
Girls;~걸스|aespa;Aespa;에스파|2022
Better Things;~베터 띵스|aespa;Aespa;에스파|2023
Drama;~드라마|aespa;Aespa;에스파|2023
Rich Man;~리치 맨|aespa;Aespa;에스파|2025
Cookie;~쿠키|NewJeans;New Jeans;뉴진스|2022
Cool With You;~쿨 위드 유|NewJeans;New Jeans;뉴진스|2023
Bubble Gum;~버블검|NewJeans;New Jeans;뉴진스|2024
Supernatural;~슈퍼내추럴|NewJeans;New Jeans;뉴진스|2024
Kitsch;~키치|IVE;Ive;아이브|2023
Either Way;~이더 웨이|IVE;Ive;아이브|2023
Off The Record;~오프 더 레코드|IVE;Ive;아이브|2023
Baddie;~배디|IVE;Ive;아이브|2023
HEYA;해야|IVE;Ive;아이브|2024
REBEL HEART;~레블 하트|IVE;Ive;아이브|2025
ATTITUDE;~애티튜드|IVE;Ive;아이브|2025
Eve, Psyche & the Bluebeard's wife;Eve Psyche;이브 프시케 그리고 푸른 수염의 아내;이브 프시케|LE SSERAFIM;Le Sserafim;르세라핌|2023
Smart;~스마트|LE SSERAFIM;Le Sserafim;르세라핌|2024
CRAZY;~크레이지|LE SSERAFIM;Le Sserafim;르세라핌|2024
HOT;~핫|LE SSERAFIM;Le Sserafim;르세라핌|2025
SPAGHETTI;~스파게티|LE SSERAFIM;Le Sserafim;르세라핌|2025
HANN (Alone);HANN;한|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2018
Uh-Oh;~어 오|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2019
LION;~라이언|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2019
Oh my god;~오 마이 갓|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2020
DUMDi DUMDi;덤디덤디|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2020
HWAA;화|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2021
Super Lady;~슈퍼 레이디|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2024
Fate;나는 아픈 건 딱 질색이니까|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2024
Klaxon;클락션|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2024
Good Thing;~굿 띵|(G)I-DLE;G I-DLE;GIDLE;Idle;i-dle;여자아이들|2025
District 9;~디스트릭트 나인|Stray Kids;SKZ;스트레이 키즈|2018
MIROH;미로|Stray Kids;SKZ;스트레이 키즈|2019
Back Door;~백 도어|Stray Kids;SKZ;스트레이 키즈|2020
CASE 143;~케이스 143|Stray Kids;SKZ;스트레이 키즈|2022
Chk Chk Boom;~칙칙붐|Stray Kids;SKZ;스트레이 키즈|2024
CEREMONY;~세리머니|Stray Kids;SKZ;스트레이 키즈|2025
Adore U;아낀다|SEVENTEEN;Seventeen;SVT;세븐틴|2015
Mansae;만세|SEVENTEEN;Seventeen;SVT;세븐틴|2015
Pretty U;예쁘다|SEVENTEEN;Seventeen;SVT;세븐틴|2016
Clap;박수|SEVENTEEN;Seventeen;SVT;세븐틴|2017
Oh My!;Oh My;어쩌나|SEVENTEEN;Seventeen;SVT;세븐틴|2018
Home;~홈|SEVENTEEN;Seventeen;SVT;세븐틴|2019
HIT;~힛|SEVENTEEN;Seventeen;SVT;세븐틴|2019
Left & Right;Left and Right;~레프트 앤 라이트|SEVENTEEN;Seventeen;SVT;세븐틴|2020
Rock with you;~락 위드 유|SEVENTEEN;Seventeen;SVT;세븐틴|2021
_WORLD;World;~월드|SEVENTEEN;Seventeen;SVT;세븐틴|2022
F*ck My Life;Fuck My Life;~퍽 마이 라이프|SEVENTEEN;Seventeen;SVT;세븐틴|2023
God of Music;음악의 신|SEVENTEEN;Seventeen;SVT;세븐틴|2023
MAESTRO;~마에스트로|SEVENTEEN;Seventeen;SVT;세븐틴|2024
THUNDER;~썬더|SEVENTEEN;Seventeen;SVT;세븐틴|2025
Fighting;파이팅 해야지|BSS;BooSeokSoon;부석순|2023
The 7th Sense;일곱 번째 감각|NCT U;NCT;엔시티 유|2016
BOSS;~보스|NCT U;NCT;엔시티 유|2018
Make A Wish;Make a Wish (Birthday Song);~메이크 어 위시|NCT U;NCT;엔시티 유|2020
Baggy Jeans;~배기진스|NCT U;NCT;엔시티 유|2023
Fire Truck;소방차|NCT 127;NCT|2016
Touch;~터치|NCT 127;NCT|2018
Sticker;~스티커|NCT 127;NCT|2021
2 Baddies;질주|NCT 127;NCT|2022
Fact Check;불가사의|NCT 127;NCT|2023
Chewing Gum;~츄잉검|NCT DREAM;NCT Dream;NCT|2016
We Go Up;~위 고 업|NCT DREAM;NCT Dream;NCT|2018
BOOM;~붐|NCT DREAM;NCT Dream;NCT|2019
Glitch Mode;버퍼링|NCT DREAM;NCT Dream;NCT|2022
Candy;~캔디|NCT DREAM;NCT Dream;NCT|2022
ISTJ;~아이에스티제이|NCT DREAM;NCT Dream;NCT|2023
Smoothie;~스무디|NCT DREAM;NCT Dream;NCT|2024
Run Away;9와 4분의 3 승강장에서 너를 기다려|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2019
Blue Hour;5시 53분의 하늘에서 발견한 너와 나|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2020
0X1=LOVESONG;Lovesong;~제로 바이 원 러브송|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2021
LO$ER=LO♡ER;Loser Lover;~루저 러버|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2021
Good Boy Gone Bad;~굿 보이 곤 배드|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2022
Chasing That Feeling;~체이싱 댓 필링|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2023
Deja Vu;~데자뷔|TXT;TOMORROW X TOGETHER;Tomorrow by Together;투모로우바이투게더|2024
Pirate King;해적왕|ATEEZ;Ateez;에이티즈|2018
Say My Name;~세이 마이 네임|ATEEZ;Ateez;에이티즈|2019
Guerrilla;~게릴라|ATEEZ;Ateez;에이티즈|2022
HALAZIA;~할라지아|ATEEZ;Ateez;에이티즈|2022
Crazy Form;미친 폼|ATEEZ;Ateez;에이티즈|2023
WORK;~워크|ATEEZ;Ateez;에이티즈|2024
Given-Taken;~기븐 테이큰|ENHYPEN;엔하이픈|2020
Drunk-Dazed;~드렁크 데이즈드|ENHYPEN;엔하이픈|2021
FEVER;~피버|ENHYPEN;엔하이픈|2021
Polaroid Love;~폴라로이드 러브|ENHYPEN;엔하이픈|2022
Bite Me;~바이트 미|ENHYPEN;엔하이픈|2023
Sweet Venom;~스위트 베놈|ENHYPEN;엔하이픈|2023
XO (Only If You Say Yes);XO|ENHYPEN;엔하이픈|2024
DRAMARAMA;~드라마라마|MONSTA X;몬스타엑스|2017
Shoot Out;~슛 아웃|MONSTA X;몬스타엑스|2018
Alligator;~엘리게이터|MONSTA X;몬스타엑스|2019
Love Killa;~러브 킬라|MONSTA X;몬스타엑스|2020
My Type;취향저격|iKON;Ikon;아이콘|2015
Killing Me;죽겠다|iKON;Ikon;아이콘|2018
Goodbye Road;이별길|iKON;Ikon;아이콘|2018
Island;~아일랜드|WINNER;Winner;위너|2017
EVERYDAY;~에브리데이|WINNER;Winner;위너|2018
MILLIONS;~밀리언즈|WINNER;Winner;위너|2018
The Stealer;~더 스틸러|THE BOYZ;The Boyz;더보이즈|2020
THRILL RIDE;~스릴 라이드|THE BOYZ;The Boyz;더보이즈|2021
Beautiful Beautiful;~뷰티풀 뷰티풀|ONF;온앤오프|2021
Baby;~베이비|ASTRO;아스트로|2017
Shine;빛나리|PENTAGON;펜타곤|2018
BOY;~보이|TREASURE;트레저|2020
JIKJIN;직진|TREASURE;트레저|2022
In Bloom;~인 블룸|ZEROBASEONE;ZB1;제로베이스원|2023
Love 119;~러브 119|RIIZE;라이즈|2024
Boom Boom Bass;~붐붐베이스|RIIZE;라이즈|2024
Fly Up;~플라이 업|RIIZE;라이즈|2025
plot twist;첫 만남은 계획대로 되지 않아|TWS;투어스|2024
If I'm S, Can You Be My N?;If I'm S Can You Be My N;내가 S면 넌 나의 N이 되어줘|TWS;투어스|2024
But Sometimes;뭣 같아|BOYNEXTDOOR;보이넥스트도어|2023
Earth, Wind & Fire;Earth Wind and Fire;~어스 윈드 앤 파이어|BOYNEXTDOOR;보이넥스트도어|2024
IF I SAY, I LOVE YOU;If I Say I Love You;오늘만 I LOVE YOU;오늘만 아이 러브 유|BOYNEXTDOOR;보이넥스트도어|2025
WAY 4 LUV;~웨이 포 러브|PLAVE;플레이브|2024
Dash;~대쉬|PLAVE;플레이브|2025
GO!;~고|CORTIS;코르티스|2025
FaSHioN;~패션|CORTIS;코르티스|2025
FAMOUS;~페이머스|ALLDAY PROJECT;올데이 프로젝트|2025
WICKED;~위키드|ALLDAY PROJECT;올데이 프로젝트|2025
The Chase;~더 체이스|Hearts2Hearts;하츠투하츠|2025
STYLE;~스타일|Hearts2Hearts;하츠투하츠|2025
FOCUS;~포커스|Hearts2Hearts;하츠투하츠|2025
I DO ME;~아이 두 미|KiiiKiii;키키|2025
Lucky Girl Syndrome;~럭키 걸 신드롬|ILLIT;Illit;아일릿|2024
Cherish (My Love);Cherish;~체리시|ILLIT;Illit;아일릿|2024
Do the Dance;빌려온 고양이|ILLIT;Illit;아일릿|2025
BATTER UP;~배러 업|BABYMONSTER;Baby Monster;베이비몬스터|2023
FOREVER;~포에버|BABYMONSTER;Baby Monster;베이비몬스터|2024
DRIP;~드립|BABYMONSTER;Baby Monster;베이비몬스터|2024
Midas Touch;~마이다스 터치|KISS OF LIFE;키스오브라이프|2024
Sticky;~스티키|KISS OF LIFE;키스오브라이프|2024
MEOW;~미야오|MEOVV;미야오|2024
HANDS UP;~핸즈 업|MEOVV;미야오|2025
Touch;~터치|KATSEYE;캣츠아이|2024
Gnarly;~날리|KATSEYE;캣츠아이|2025
LOVE BOMB;~러브밤|fromis_9;프로미스나인|2018
DM;~디엠|fromis_9;프로미스나인|2022
Supersonic;~슈퍼소닉|fromis_9;프로미스나인|2024
SO BAD;~쏘 배드|STAYC;스테이씨|2020
STEREOTYPE;색안경|STAYC;스테이씨|2021
Teddy Bear;~테디 베어|STAYC;스테이씨|2023
Bubble;~버블|STAYC;스테이씨|2023
WA DA DA;~와다다|Kep1er;케플러|2022
O.O;~오오|NMIXX;엔믹스|2022
Love Me Like This;~러브 미 라이크 디스|NMIXX;엔믹스|2023
DASH;~대쉬|NMIXX;엔믹스|2024
Blue Valentine;~블루 발렌타인|NMIXX;엔믹스|2025
Violeta;비올레타|IZ*ONE;IZONE;아이즈원|2019
FIESTA;~피에스타|IZ*ONE;IZONE;아이즈원|2020
Panorama;~파노라마|IZ*ONE;IZONE;아이즈원|2020
Girls Never Die;~걸스 네버 다이|tripleS;트리플에스|2024
Pookie;~푸키|FIFTY FIFTY;Fifty Fifty;피프티피프티|2025
GingaMingaYo (the strange world);GingaMingaYo;긴가민가요|Billlie;빌리|2022
BAAM;~배앰|MOMOLAND;Momoland;모모랜드|2018
Love U;~러브 유|CHUNG HA;Chungha;청하|2018
Snapping;~스내핑|CHUNG HA;Chungha;청하|2019
Underwater;~언더워터|Kwon Eunbi;Kwon Eun-bi;권은비|2022
The Flash;~더 플래시|Kwon Eunbi;Kwon Eun-bi;권은비|2023
SMILEY;~스마일리|YENA;Choi Yena;최예나|2022
I don't like your Girlfriend;~아이 돈 라이크 유어 걸프렌드|Weki Meki;위키미키|2017
Hola Hola;~올라 올라|KARD;카드|2017
Jopping;~쟈핑|SuperM;슈퍼엠|2019
2U;~투 유|KANG DANIEL;Kang Daniel;강다니엘|2020
How It's Done;~하우 잇츠 던|HUNTR/X + EJAE + Audrey Nuna + REI AMI;Huntrix;Huntr x;KPop Demon Hunters;헌트릭스|2025
Takedown;~테이크다운|HUNTR/X + EJAE + Audrey Nuna + REI AMI;Huntrix;Huntr x;KPop Demon Hunters;헌트릭스|2025
What It Sounds Like;~왓 잇 사운즈 라이크|HUNTR/X + EJAE + Audrey Nuna + REI AMI;Huntrix;Huntr x;KPop Demon Hunters;헌트릭스|2025
Your Idol;~유어 아이돌|Saja Boys;KPop Demon Hunters|2025
Eat;꺼내 먹어요|Zion.T;자이언티|2015
No Make Up;노메이크업|Zion.T;자이언티|2015
Snow;눈|Zion.T;자이언티|2017
Boys and Girls;~보이즈 앤 걸스|ZICO;Zico;지코|2015
Artist;~아티스트|ZICO;Zico;지코|2017
New Thing;새삥|ZICO;Zico;지코|2022
SPOT!;~스팟|ZICO;Zico;지코|2024
Across the Universe;우주를 건너|Baek Yerin;Baek Ye-rin;백예린|2015
Square;Square (2017);~스퀘어|Baek Yerin;Baek Ye-rin;백예린|2019
Wa-ri Ga-ri;와리가리|HYUKOH;Hyukoh;혁오|2015
TOMBOY;톰보이|HYUKOH;Hyukoh;혁오|2017
RE-BYE;~리바이|AKMU;Akdong Musician;악동뮤지션;악뮤|2016
Last Goodbye;오랜 날 오랜 밤|AKMU;Akdong Musician;악동뮤지션;악뮤|2017
DINOSAUR;~다이너소어|AKMU;Akdong Musician;악동뮤지션;악뮤|2017
NAKKA;낙하|AKMU;Akdong Musician;악동뮤지션;악뮤|2021
Love Lee;~러브 리|AKMU;Akdong Musician;악동뮤지션;악뮤|2023
Fry's Dream;후라이의 꿈|AKMU;Akdong Musician;악동뮤지션;악뮤|2023
Beautiful;~뷰티풀|Crush;크러쉬|2016
Don't Forget;잊어버리지마|Crush;크러쉬|2016
Rush Hour;~러시 아워|Crush;크러쉬|2022
You, Clouds, Rain;비도 오고 그래서|Heize;헤이즈|2017
Don't Know You;널 너무 모르고|Heize;헤이즈|2017
HAPPEN;헤픈 우연|Heize;헤이즈|2021
instagram;~인스타그램|DEAN;딘|2017
I Don't Love You;널 사랑하지 않아|Urban Zakapa;어반자카파|2016
Making a New Ending for This Story;이 소설의 끝을 다시 써보려 해|Han Dong-geun;한동근|2014
Tell Me You Love Me;좋다고 말해|BOL4;Bolbbalgan4;볼빨간사춘기|2016
Some;썸 탈꺼야|BOL4;Bolbbalgan4;볼빨간사춘기|2017
To My Youth;나의 사춘기에게|BOL4;Bolbbalgan4;볼빨간사춘기|2017
Travel;여행|BOL4;Bolbbalgan4;볼빨간사춘기|2018
Bom;나만, 봄;나만 봄|BOL4;Bolbbalgan4;볼빨간사춘기|2019
Workaholic;워커홀릭|BOL4;Bolbbalgan4;볼빨간사춘기|2019
Like It;좋니|Yoon Jong-shin;윤종신|2017
Gift;선물|MeloMance;Melomance;멜로망스|2017
Love, Maybe;사랑인가 봐|MeloMance;Melomance;멜로망스|2022
Good Old Days;그날처럼|Jang Deok-cheol;장덕철|2017
About You;지나오다|Nilo;닐로|2017
Summer;뜨거운 여름밤은 가고 남은 건 볼품없지만|Jannabi;잔나비|2017
Me After You;너를 만나|Paul Kim;폴킴|2018
Love, ing;열애중|Ben;벤|2018
180 Degree;180도|Ben;벤|2018
Love Love Love;~러브 러브 러브|Roy Kim;로이킴|2013
Only Then;그때 헤어지면 돼|Roy Kim;로이킴|2018
If You Ask Me What Love Is;내게 사랑이 뭐냐고 물어본다면|Roy Kim;로이킴|2024
I Like You;좋아합니다|DAY6;Day6;데이식스|2017
Zombie;~좀비|DAY6;Day6;데이식스|2020
HAPPY;~해피|DAY6;Day6;데이식스|2024
Melt Down;녹아내려요|DAY6;Day6;데이식스|2024
Jjiniya;찐이야|Young Tak;Youngtak;영탁|2020
Trust in Me;이제 나만 믿어요|Lim Young-woong;Im Hero;임영웅|2020
My Starry Love;별빛 같은 나의 사랑아|Lim Young-woong;Im Hero;임영웅|2021
Love Always Runs Away;사랑은 늘 도망가|Lim Young-woong;Im Hero;임영웅|2021
Brother Tes!;테스형!;테스형|Na Hoon-a;나훈아|2020
Redevelopment of Love;사랑의 재개발|Yoo San-seul;Yoo Jae-suk;유산슬;유재석|2019
DON'T TOUCH ME;~돈 터치 미|Refund Sisters;환불원정대|2020
Foolish Love;바라만 본다|MSG Wannabe;MSG워너비|2021
As I Say;말하는 대로|Sagging Snail;처진 달팽이|2011
Oh My God;맙소사|Hwang Tae-ji;Hwangtaeji;황태지|2015
Diamond;돌덩이|Ha Hyun-woo;하현우|2020
Start Over;시작|Gaho;가호|2020
Aloha;아로하|Cho Jung-seok;Jo Jung-suk;조정석|2020
Shiny Star;밤하늘의 별을|KyoungSeo;Kyoungseo;경서|2020
Siren;사이렌|Homies;호미들|2020
METEOR;~메테오|CHANGMO;Changmo;창모|2019
Counting Stars;~카운팅 스타|BE'O;BEO;비오|2021
Beyond Love;정이라고 하자|BIG Naughty;빅나티;서동현|2022
Small Girl;~스몰 걸|Lee Young-ji;Lee Youngji;이영지|2024
Drunken Confession;취중고백|Kim Min-seok;MeloMance;김민석;멜로망스|2021
Episode;에피소드|Lee Mu-jin;Lee Mujin;이무진|2022
Let's Say Goodbye;헤어지자 말해요|Parc Jae-jung;Park Jae-jung;박재정|2023
NUNU NANA;눈누난나|Jessi;제시|2020
What Type of X;어떤X|Jessi;제시|2021
ZOOM;~줌|Jessi;제시|2022
Bam Yang Gang;밤양갱|BIBI;비비|2024
T.B.H;고민중독|QWER;큐더블유이알|2024
My Name Is Malguem;내 이름 맑음|QWER;큐더블유이알|2024
I Am a Firefly;나는 반딧불|Hwang Karam;Hwang Ka-ram;황가람|2024
Sudden Shower;소나기|ECLIPSE;이클립스;변우석|2024
Don't You Know;모르시나요|Jo Jjaz;Zo Zazz;조째즈|2025
Drowning;~드라우닝|WOODZ;Cho Seung-youn;우즈;조승연|2023`;

/* Korean spellings that also count as right answers, so "비틀즈" or "헤이 주드" typed on a Korean keyboard scores. */
const readPairs = s => new Map(s.split("\n").map(l => { const i = l.lastIndexOf("="); return [l.slice(0, i), l.slice(i + 1).split(";")]; }));
const ARTIST_KO = readPairs(`The Beatles=비틀스;비틀즈
The Rolling Stones=롤링 스톤스;롤링스톤즈
The Temptations=템테이션스
Aretha Franklin=아레사 프랭클린
Marvin Gaye=마빈 게이
Tammi Terrell=타미 테럴
The Beach Boys=비치 보이스
Ben E. King=벤 이 킹
Simon & Garfunkel=사이먼 앤 가펑클
The Archies=아치스
Elvis Presley=엘비스 프레슬리;엘비스
Sonny & Cher=소니 앤 셰어
Van Morrison=밴 모리슨
Creedence Clearwater Revival=크리던스 클리어워터 리바이벌
Steppenwolf=스테픈울프
The Doors=도어스
The Mamas & the Papas=마마스 앤 파파스
The Supremes=슈프림스;다이애나 로스
Otis Redding=오티스 레딩
The Monkees=몽키스
Roy Orbison=로이 오비슨
The Foundations=파운데이션스
Queen=퀸
ABBA=아바
Bee Gees=비지스
Village People=빌리지 피플
Earth, Wind & Fire=어스 윈드 앤 파이어
Gloria Gaynor=글로리아 게이너
Eagles=이글스
Fleetwood Mac=플리트우드 맥
Stevie Wonder=스티비 원더
Chic=시크
John Lennon=존 레논
Don McLean=돈 매클레인
Lynyrd Skynyrd=레너드 스키너드
Bruce Springsteen=브루스 스프링스틴
Billy Joel=빌리 조엘
Elton John=엘튼 존
Bill Withers=빌 위더스
Al Green=앨 그린
Carl Douglas=칼 더글러스
Donna Summer=도나 서머
John Denver=존 덴버
Boston=보스턴
Aerosmith=에어로스미스
Blondie=블론디
The Knack=낵
Michael Jackson=마이클 잭슨
a-ha=아하
Rick Astley=릭 애스틀리
Toto=토토
Journey=저니
Survivor=서바이버
Bon Jovi=본 조비
Guns N' Roses=건스 앤 로지스
Whitney Houston=휘트니 휴스턴
Cyndi Lauper=신디 로퍼
Madonna=마돈나
Prince=프린스
Tears for Fears=티어스 포 피어스
Europe=유럽
Bonnie Tyler=보니 타일러
Wham!=왬
George Michael=조지 마이클;왬
Kenny Loggins=케니 로긴스
Ray Parker Jr.=레이 파커 주니어
Van Halen=밴 헤일런
The Bangles=뱅글스
Whitesnake=화이트스네이크
Def Leppard=데프 레파드
The Police=폴리스;스팅
Simple Minds=심플 마인즈
Berlin=베를린
Joan Jett & the Blackhearts=조앤 제트
Olivia Newton-John=올리비아 뉴튼 존
Kool & the Gang=쿨 앤 더 갱
Pink Floyd=핑크 플로이드
Soft Cell=소프트 셀
Dexys Midnight Runners=덱시스 미드나이트 러너스
Culture Club=컬처 클럽;보이 조지
Rick James=릭 제임스
Salt-N-Pepa=솔트 앤 페파
Bobby McFerrin=바비 맥퍼린
Tom Petty=톰 페티
The B-52's=비 피프티투스
Paula Abdul=폴라 압둘
INXS=인엑세스
Nirvana=너바나
Mariah Carey=머라이어 캐리
Britney Spears=브리트니 스피어스
Spice Girls=스파이스 걸스
Backstreet Boys=백스트리트 보이즈
Christina Aguilera=크리스티나 아길레라
Ricky Martin=리키 마틴
Santana=산타나
Rob Thomas=롭 토머스
TLC=티엘씨
Coolio=쿨리오
Alanis Morissette=앨라니스 모리셋
Hanson=핸슨
Oasis=오아시스
Vanilla Ice=바닐라 아이스
MC Hammer=엠씨 해머
Kris Kross=크리스 크로스
Sir Mix-a-Lot=서 믹스 어 랏
Tag Team=태그 팀
Los del Río=로스 델 리오
Natalie Imbruglia=나탈리 임브룰리아
Celine Dion=셀린 디온
Savage Garden=새비지 가든
Puff Daddy=퍼프 대디
Faith Evans=페이스 에번스
R.E.M.=알이엠
Red Hot Chili Peppers=레드 핫 칠리 페퍼스
Metallica=메탈리카
Third Eye Blind=서드 아이 블라인드
Goo Goo Dolls=구 구 돌스
The Verve=버브
Lou Bega=루 베가
Eiffel 65=에펠 65
Aqua=아쿠아
Haddaway=해드웨이
Blackstreet=블랙스트리트
Dr. Dre=닥터 드레
Seal=실
Cher=셰어
The Cranberries=크랜베리스
Green Day=그린 데이
Smash Mouth=스매시 마우스
Destiny's Child=데스티니스 차일드
NSYNC=엔싱크
Coldplay=콜드플레이
Linkin Park=린킨 파크
Eminem=에미넴
OutKast=아웃캐스트
Beyoncé=비욘세
Jay-Z=제이지
Rihanna=리한나
Lady Gaga=레이디 가가
Colby O'Donis=콜비 오도니스
The Black Eyed Peas=블랙 아이드 피스
Usher=어셔
Lil Jon=릴 존
Ludacris=루다크리스
The Killers=킬러스
Kelly Clarkson=켈리 클락슨
Avril Lavigne=에이브릴 라빈
Nelly Furtado=넬리 퍼타도
Timbaland=팀발랜드
Gwen Stefani=그웬 스테파니
The Pussycat Dolls=푸시캣 돌스
Kanye West=카니예 웨스트;칸예
Jamie Foxx=제이미 폭스
Alicia Keys=얼리샤 키스;앨리샤 키스
50 Cent=피프티 센트
Nelly=넬리
Flo Rida=플로 라이다
T-Pain=티페인
Kesha=케샤
Katy Perry=케이티 페리
Miley Cyrus=마일리 사이러스
Taylor Swift=테일러 스위프트
Justin Timberlake=저스틴 팀버레이크
Shakira=샤키라
Wyclef Jean=와이클리프 진
Evanescence=에반에센스
Maroon 5=마룬 파이브;마룬5
Jason Mraz=제이슨 므라즈
James Blunt=제임스 블런트
Owl City=아울 시티
Gnarls Barkley=날스 바클리
Plain White T's=플레인 화이트 티스
OneRepublic=원리퍼블릭
Leona Lewis=리오나 루이스
Lil' Kim=릴 킴
P!nk=핑크
Amy Winehouse=에이미 와인하우스
The White Stripes=화이트 스트라이프스
Snow Patrol=스노 패트롤
Sara Bareilles=세라 버렐리스
Colbie Caillat=콜비 카레이
Fergie=퍼기
Train=트레인
Justin Bieber=저스틴 비버
Bruno Mars=브루노 마스
Mark Ronson=마크 론슨
Adele=아델
Snoop Dogg=스눕 독
Juicy J=주시 제이
LMFAO=엘엠에프에이오
Carly Rae Jepsen=칼리 레이 젭슨
Gotye=고티에
Kimbra=킴브라
Calvin Harris=캘빈 해리스
Drake=드레이크
Wiz Khalifa=위즈 칼리파
Cardi B=카디 비
Pharrell Williams=퍼렐 윌리엄스;퍼렐
Daft Punk=다프트 펑크
Nile Rodgers=나일 로저스
Lorde=로드
Macklemore & Ryan Lewis=맥클모어 앤 라이언 루이스;맥클모어
fun.=펀
Janelle Monáe=자넬 모네
Pitbull=핏불
Ne-Yo=니요
Afrojack=아프로잭
Ellie Goulding=엘리 굴딩
Kendrick Lamar=켄드릭 라마
Sia=시아
Sean Paul=숀 폴
David Guetta=데이비드 게타
Meghan Trainor=메건 트레이너
Imagine Dragons=이매진 드래곤스
Avicii=아비치
Aloe Blacc=알로에 블라크
The Chainsmokers=체인스모커스
Halsey=할시
Major Lazer=메이저 레이저
DJ Snake=디제이 스네이크
Bradley Cooper=브래들리 쿠퍼
Ed Sheeran=에드 시런
Charlie Puth=찰리 푸스
Daniel Caesar=대니얼 시저
Giveon=기브온
Luis Fonsi=루이스 폰시
Daddy Yankee=대디 양키
PSY=싸이
BTS=방탄소년단
ROSÉ=로제
The Weeknd=위켄드
Clean Bandit=클린 밴딧
Jess Glynne=제스 글린
Ariana Grande=아리아나 그란데
Iggy Azalea=이기 아잘레아
Jessie J=제시 제이
Nicki Minaj=니키 미나즈
Billie Eilish=빌리 아일리시
Lil Nas X=릴 나스 엑스
Billy Ray Cyrus=빌리 레이 사이러스
Post Malone=포스트 말론
Swae Lee=스웨이 리
Wizkid=위즈키드
Dua Lipa=두아 리파
Camila Cabello=카밀라 카베요
Young Thug=영 서그
Shawn Mendes=숀 멘데스
Sam Smith=샘 스미스
Hozier=호지어
John Legend=존 레전드
Lewis Capaldi=루이스 카팔디
Tones and I=톤스 앤 아이
Portugal. The Man=포르투갈 더 맨
Twenty One Pilots=트웬티 원 파일럿츠
Walk the Moon=워크 더 문
Silentó=사일렌토
Idina Menzel=이디나 멘젤
MAGIC!=매직
Charli XCX=찰리 엑스시엑스
The Lumineers=루미니어스
Bastille=바스틸
Foster the People=포스터 더 피플
Gym Class Heroes=짐 클래스 히어로스
Adam Levine=애덤 리바인
Taio Cruz=타이오 크루즈
will.i.am=윌아이엠
B.o.B=비오비
Hayley Williams=헤일리 윌리엄스
Nate Ruess=네이트 루스
Lizzo=리조
Jonas Brothers=조나스 브라더스
Marshmello=마시멜로
Harry Styles=해리 스타일스
Olivia Rodrigo=올리비아 로드리고
Glass Animals=글래스 애니멀스
Doja Cat=도자 캣
The Kid LAROI=키드 라로이
24kGoldn=트웬티포케이 골든
iann dior=이안 디올
Silk Sonic=실크 소닉
SZA=시저
Kim Petras=킴 페트라스
Rema=레마
Selena Gomez=셀레나 고메즈
Morgan Wallen=모건 월렌
Luke Combs=루크 콤스
Sabrina Carpenter=사브리나 카펜터
Teddy Swims=테디 스윔스
Benson Boone=벤슨 분
Chappell Roan=채플 론
Shaboozey=샤부지
Alex Warren=알렉스 워런
Latto=라토
HUNTR/X=헌트릭스
EJAE=이재
Audrey Nuna=오드리 누나
REI AMI=레이 아미
Saja Boys=사자 보이즈
112=원트웰브
Mýa=마야
L.V.=엘브이
Kyla=카일라
Ray Dalton=레이 돌턴
MØ=모
Nayer=네이어
Lauren Bennett=로런 베넷
BLACKPINK=블랙핑크
IU=아이유
aespa=에스파
TWICE=트와이스
Red Velvet=레드벨벳
Girls' Generation=소녀시대
BIGBANG=빅뱅
SHINee=샤이니
NewJeans=뉴진스
EXO=엑소
Super Junior=슈퍼주니어
2NE1=2NE1
f(x)=f(x)
Wonder Girls=원더걸스
Stray Kids=스트레이 키즈
Mamamoo=마마무
MAMAMOO=마마무
LE SSERAFIM=르세라핌
IVE=아이브
ITZY=있지
(G)I-DLE=(여자)아이들
iKON=아이콘
Winner=위너
WINNER=위너
Taeyang=태양
TAEYANG=태양
Seventeen=세븐틴
SEVENTEEN=세븐틴
Kara=카라
KARA=카라
GFRIEND=여자친구
G-DRAGON=지드래곤
Apink=에이핑크
miss A=미쓰에이
TXT=투모로우바이투게더
Sunmi=선미
SUNMI=선미
NCT 127=NCT 127
NCT Dream=NCT 드림
NCT DREAM=NCT 드림
Momoland=모모랜드
MOMOLAND=모모랜드
Lisa=리사
LISA=리사
Jung Kook=정국
Jungkook=정국
Jisoo=지수
JISOO=지수
Jimin=지민
Jennie=제니
JENNIE=제니
ILLIT=아일릿
I.O.I=아이오아이
HyunA=현아
FIFTY FIFTY=피프티피프티
EXID=EXID
Cool=쿨
Chungha=청하
CHUNG HA=청하
Brown Eyed Girls=브라운아이드걸스
BABYMONSTER=베이비몬스터
2PM=2PM
ATEEZ=에이티즈
PRODUCE 101=프로듀스 101
Lovelyz=러블리즈
Bill Haley & His Comets=빌 헤일리
Chuck Berry=척 베리
Little Richard=리틀 리처드
The Platters=플래터스
Johnny Cash=조니 캐시
Fats Domino=패츠 도미노
Buddy Holly & The Crickets=버디 홀리
Buddy Holly=버디 홀리
Jerry Lee Lewis=제리 리 루이스
The Everly Brothers=에벌리 브라더스
Ritchie Valens=리치 밸런스
The Chordettes=코데츠
Peggy Lee=페기 리
Bobby Darin=바비 대린
Ray Charles=레이 찰스
Chubby Checker=처비 체커
The Drifters=드리프터스
The Shirelles=셔렐스
The Marvelettes=마벨레츠
Dion=디온
The Four Seasons=포 시즌스
Little Eva=리틀 에바
The Ronettes=로네츠
The Kingsmen=킹스멘
Martha and the Vandellas=마사 앤 더 반델라스
The Righteous Brothers=라이처스 브라더스
Frank Sinatra=프랭크 시나트라
Bob Dylan=밥 딜런
The Byrds=버즈
James Brown=제임스 브라운
Percy Sledge=퍼시 슬레지
Jefferson Airplane=제퍼슨 에어플레인
Frankie Valli=프랭키 밸리
The Jimi Hendrix Experience=지미 헨드릭스
Sly & the Family Stone=슬라이 앤 더 패밀리 스톤
The Jackson 5=잭슨 파이브;잭슨5
The Carpenters=카펜터스
Carole King=캐롤 킹
Janis Joplin=재니스 조플린
Jim Croce=짐 크로치
Roberta Flack=로버타 플랙
Dolly Parton=돌리 파튼
Steve Miller Band=스티브 밀러 밴드
Barry White=배리 화이트
KC and the Sunshine Band=케이시 앤 더 선샤인 밴드
Glen Campbell=글렌 캠벨
Ramones=라몬즈
Wild Cherry=와일드 체리
Kenny Rogers=케니 로저스
Sister Sledge=시스터 슬레지
The Sugarhill Gang=슈거힐 갱
Pat Benatar=팻 베네타
Rick Springfield=릭 스프링필드
Kim Carnes=킴 칸스
Diana Ross=다이애나 로스
Lionel Richie=라이오넬 리치
Hall & Oates=홀 앤 오츠
John Cougar=존 쿠거 멜렌캠프
Irene Cara=아이린 카라
Michael Sembello=마이클 셈벨로
Tina Turner=티나 터너
USA for Africa=유에스에이 포 아프리카
Huey Lewis and the News=휴이 루이스 앤 더 뉴스
Starship=스타십
Mr. Mister=미스터 미스터
Run-DMC=런 디엠씨
Beastie Boys=비스티 보이즈
Janet Jackson=자넷 잭슨
Bill Medley=빌 메들리
Jennifer Warnes=제니퍼 원스
Belinda Carlisle=벨린다 칼라일
Tiffany=티파니
Richard Marx=리처드 막스
Wilson Phillips=윌슨 필립스
Boyz II Men=보이즈 투 맨
Weezer=위저
Sheryl Crow=셰릴 크로우
The Notorious B.I.G.=노토리어스 비아이지;비기
Hootie & the Blowfish=후티 앤 더 블로피시
2Pac=투팍
No Doubt=노 다웃
Toni Braxton=토니 브랙스턴
Fugees=푸지스
Will Smith=윌 스미스
Sugar Ray=슈가 레이
Lauryn Hill=로린 힐
Brandy=브랜디
Monica=모니카
Jennifer Lopez=제니퍼 로페즈;제이로
Jimmy Eat World=지미 잇 월드
Missy Elliott=미시 엘리엇
Vanessa Carlton=바네사 칼튼
Norah Jones=노라 존스
Ciara=시아라
Petey Pablo=피티 파블로
Fall Out Boy=폴 아웃 보이
Panic! at the Disco=패닉 앳 더 디스코
My Chemical Romance=마이 케미컬 로맨스
Soulja Boy=솔자 보이
Kings of Leon=킹스 오브 리온
Cee Lo Green=씨로 그린
Macklemore=맥클모어
Ryan Lewis=라이언 루이스
Rae Sremmurd=레이 스레머드
Bad Bunny=배드 버니
J Balvin=제이 발빈
Megan Thee Stallion=메건 디 스탤리언
21 Savage=트웨니원 새비지
Childish Gambino=차일디시 감비노
Travis Scott=트래비스 스콧
Steve Lacy=스티브 레이시
Jack Harlow=잭 할로우`);
const TITLE_KO = readPairs(`Hey Jude=헤이 주드
Let It Be=렛 잇 비
Here Comes the Sun=히어 컴스 더 선
I Want to Hold Your Hand=아이 원 투 홀드 유어 핸드
(I Can't Get No) Satisfaction=새티스팩션
My Girl=마이 걸
Respect=리스펙트
Ain't No Mountain High Enough=에인트 노 마운틴 하이 이너프
I Heard It Through the Grapevine=아이 허드 잇 스루 더 그레이프바인
Good Vibrations=굿 바이브레이션스
Stand by Me=스탠드 바이 미
The Sound of Silence=사운드 오브 사일런스;침묵의 소리
Mrs. Robinson=미세스 로빈슨
Sugar, Sugar=슈가 슈가
Can't Help Falling in Love=캔트 헬프 폴링 인 러브
Suspicious Minds=서스피셔스 마인즈
I Got You Babe=아이 갓 유 베이브
Brown Eyed Girl=브라운 아이드 걸
Proud Mary=프라우드 메리
Born to Be Wild=본 투 비 와일드
Light My Fire=라이트 마이 파이어
California Dreamin'=캘리포니아 드리밍
Stop! In the Name of Love=스톱 인 더 네임 오브 러브
(Sittin' On) The Dock of the Bay=도크 오브 더 베이
I'm a Believer=아임 어 빌리버
Oh, Pretty Woman=오 프리티 우먼;프리티 우먼
Build Me Up Buttercup=빌드 미 업 버터컵
Bohemian Rhapsody=보헤미안 랩소디
Don't Stop Me Now=돈 스톱 미 나우
Another One Bites the Dust=어나더 원 바이츠 더 더스트
We Will Rock You=위 윌 록 유
Dancing Queen=댄싱 퀸
Stayin' Alive=스테잉 얼라이브
Night Fever=나이트 피버
Y.M.C.A.=와이엠씨에이
September=셉템버
I Will Survive=아이 윌 서바이브
Hotel California=호텔 캘리포니아
Dreams=드림스
Go Your Own Way=고 유어 오운 웨이
Superstition=슈퍼스티션
Sir Duke=서 듀크
Le Freak=르 프리크
Imagine=이매진
American Pie=아메리칸 파이
Sweet Home Alabama=스위트 홈 앨라배마
Born to Run=본 투 런
Piano Man=피아노 맨
Tiny Dancer=타이니 댄서
Rocket Man=로켓 맨
Crocodile Rock=크로커다일 록
Lean on Me=린 온 미
Ain't No Sunshine=에인트 노 선샤인
Let's Stay Together=레츠 스테이 투게더
Kung Fu Fighting=쿵푸 파이팅
Hot Stuff=핫 스터프
Take Me Home, Country Roads=테이크 미 홈 컨트리 로드;컨트리 로드
More Than a Feeling=모어 댄 어 필링
Dream On=드림 온
Heart of Glass=하트 오브 글래스
My Sharona=마이 샤로나
Billie Jean=빌리 진
Beat It=빗 잇
Take On Me=테이크 온 미
Never Gonna Give You Up=네버 고너 기브 유 업
Africa=아프리카
Don't Stop Believin'=돈 스톱 빌리빙
Eye of the Tiger=아이 오브 더 타이거
Livin' on a Prayer=리빙 온 어 프레이어
Sweet Child O' Mine=스위트 차일드 오 마인
I Wanna Dance with Somebody (Who Loves Me)=아이 워너 댄스 위드 섬바디
Girls Just Want to Have Fun=걸스 저스트 원트 투 해브 펀
Like a Prayer=라이크 어 프레이어
Like a Virgin=라이크 어 버진
Material Girl=머티리얼 걸
When Doves Cry=웬 도브스 크라이
Everybody Wants to Rule the World=에브리바디 원츠 투 룰 더 월드
The Final Countdown=파이널 카운트다운
Total Eclipse of the Heart=토털 이클립스 오브 더 하트
Wake Me Up Before You Go-Go=웨이크 미 업 비포 유 고고
Careless Whisper=케어리스 위스퍼
Footloose=풋루스
Ghostbusters=고스트버스터즈
Jump=점프
Born in the U.S.A.=본 인 더 유에스에이
Dancing in the Dark=댄싱 인 더 다크
Walk Like an Egyptian=워크 라이크 언 이집션
Faith=페이스
Here I Go Again=히어 아이 고 어게인
Pour Some Sugar on Me=푸어 섬 슈거 온 미
Every Breath You Take=에브리 브레스 유 테이크
Don't You (Forget About Me)=돈 츄;돈 유
Take My Breath Away=테이크 마이 브레스 어웨이
Danger Zone=데인저 존
I Love Rock 'n' Roll=아이 러브 로큰롤
Physical=피지컬
Celebration=셀레브레이션
Call Me=콜 미
Another Brick in the Wall=어나더 브릭 인 더 월
Tainted Love=테인티드 러브
Come On Eileen=컴 온 아일린
Karma Chameleon=카마 카멜레온
Super Freak=슈퍼 프릭
Push It=푸시 잇
Don't Worry, Be Happy=돈 워리 비 해피
Free Fallin'=프리 폴링
Love Shack=러브 섁
Straight Up=스트레이트 업
Need You Tonight=니드 유 투나잇
Smells Like Teen Spirit=스멜스 라이크 틴 스피릿
Vogue=보그
I Will Always Love You=아이 윌 올웨이즈 러브 유
All I Want for Christmas Is You=올 아이 원트 포 크리스마스 이즈 유
Hero=히어로
Fantasy=판타지
...Baby One More Time=베이비 원 모어 타임
Wannabe=워너비
I Want It That Way=아이 원트 잇 댓 웨이
Everybody (Backstreet's Back)=에브리바디
Genie in a Bottle=지니 인 어 보틀
Livin' la Vida Loca=리빙 라 비다 로카
Smooth=스무스
Waterfalls=워터폴스
No Scrubs=노 스크럽스
Creep=크립
Gangsta's Paradise=갱스터스 파라다이스
Ironic=아이러닉
MMMBop=음밥
Wonderwall=원더월
Ice Ice Baby=아이스 아이스 베이비
U Can't Touch This=유 캔트 터치 디스
Baby Got Back=베이비 갓 백
Whoomp! (There It Is)=움프 데어 잇 이즈
Macarena=마카레나
Torn=톤
My Heart Will Go On=마이 하트 윌 고 온
Truly Madly Deeply=트룰리 매들리 딥플리
I'll Be Missing You=아일 비 미싱 유
Losing My Religion=루징 마이 릴리전
Under the Bridge=언더 더 브리지
Enter Sandman=엔터 샌드맨
Semi-Charmed Life=세미 참드 라이프
Iris=아이리스
Bitter Sweet Symphony=비터 스위트 심포니
Mambo No. 5=맘보 넘버 파이브
Blue (Da Ba Dee)=블루
Barbie Girl=바비 걸
What Is Love=왓 이즈 러브
No Diggity=노 디기티
Kiss from a Rose=키스 프롬 어 로즈
Believe=빌리브
Zombie=좀비
Basket Case=바스켓 케이스
All Star=올 스타
Say My Name=세이 마이 네임
Bye Bye Bye=바이 바이 바이
Oops!... I Did It Again=웁스 아이 디드 잇 어게인;웁스
Toxic=톡식
Yellow=옐로우;옐로
Clocks=클락스
Viva la Vida=비바 라 비다
In the End=인 디 엔드
Numb=넘
Lose Yourself=루즈 유어셀프
Without Me=위드아웃 미
Hey Ya!=헤이 야
Crazy in Love=크레이지 인 러브
Irreplaceable=이리플레이서블
Single Ladies (Put a Ring on It)=싱글 레이디스
Halo=헤일로
Umbrella=엄브렐라
Pon de Replay=폰 데 리플레이
Disturbia=디스터비아
Bad Romance=배드 로맨스
Poker Face=포커 페이스
Just Dance=저스트 댄스
I Gotta Feeling=아이 가러 필링
Where Is the Love?=웨어 이즈 더 러브
Yeah!=예
Mr. Brightside=미스터 브라이트사이드
Since U Been Gone=신스 유 빈 곤
Complicated=컴플리케이티드
Sk8er Boi=스케이터 보이
Girlfriend=걸프렌드
Promiscuous=프로미스큐어스
Hollaback Girl=홀라백 걸
Don't Cha=돈 차
Stronger=스트롱거
Gold Digger=골드 디거
Empire State of Mind=엠파이어 스테이트 오브 마인드
In da Club=인 다 클럽
Hot in Herre=핫 인 히어
Low=로우;로
TiK ToK=틱톡
I Kissed a Girl=아이 키스드 어 걸
Hot n Cold=핫 앤 콜드
Party in the U.S.A.=파티 인 더 유에스에이
Love Story=러브 스토리
You Belong with Me=유 빌롱 위드 미
SexyBack=섹시 백
Cry Me a River=크라이 미 어 리버
Hips Don't Lie=힙스 돈 라이
Boulevard of Broken Dreams=불러바드 오브 브로큰 드림스
Californication=캘리포니케이션
Bring Me to Life=브링 미 투 라이프
This Love=디스 러브
I'm Yours=아임 유어스
You're Beautiful=유어 뷰티풀
Fireflies=파이어플라이스
We Belong Together=위 빌롱 투게더
Crazy=크레이지
Hey There Delilah=헤이 데어 딜라일라
Apologize=어폴로자이즈
Bleeding Love=블리딩 러브
Fallin'=폴링
No One=노 원
Lady Marmalade=레이디 마멀레이드
Get the Party Started=겟 더 파티 스타티드
Beautiful=뷰티풀
Rehab=리햅
Seven Nation Army=세븐 네이션 아미
Chasing Cars=체이싱 카스
Love Song=러브 송
Bubbly=버블리
Big Girls Don't Cry=빅 걸스 돈 크라이
Hey, Soul Sister=헤이 소울 시스터
Baby=베이비
Just the Way You Are=저스트 더 웨이 유 아
Grenade=그러네이드;그레네이드
Locked Out of Heaven=락드 아웃 오브 헤븐
Treasure=트레저
Uptown Funk=업타운 펑크
24K Magic=트웬티포 캐럿 매직;24K 매직
That's What I Like=댓츠 왓 아이 라이크
Rolling in the Deep=롤링 인 더 딥
Someone Like You=섬원 라이크 유
Hello=헬로
Easy on Me=이지 온 미
Firework=파이어워크
California Gurls=캘리포니아 걸스
Teenage Dream=틴에이지 드림
Roar=로어
Dark Horse=다크 호스
Party Rock Anthem=파티 록 앤섬
Call Me Maybe=콜 미 메이비
Somebody That I Used to Know=섬바디 댓 아이 유스드 투 노우
We Found Love=위 파운드 러브
Diamonds=다이아몬드;다이아몬즈
Work=워크
Moves Like Jagger=무브스 라이크 재거
Payphone=페이폰
Sugar=슈가
Girls Like You=걸스 라이크 유
Memories=메모리즈
Happy=해피
Get Lucky=겟 럭키
Royals=로열스
Can't Hold Us=캔트 홀드 어스
We Are Young=위 아 영
Some Nights=썸 나이츠;섬 나이츠
Timber=팀버
Give Me Everything=기브 미 에브리싱
Love Me Like You Do=러브 미 라이크 유 두
Shake It Off=셰이크 잇 오프
Blank Space=블랭크 스페이스
We Are Never Ever Getting Back Together=위 아 네버 에버 게팅 백 투게더
Bad Blood=배드 블러드
Look What You Made Me Do=룩 왓 유 메이드 미 두
Anti-Hero=안티 히어로
Chandelier=샹들리에
Cheap Thrills=칩 스릴스
Titanium=타이타늄
All About That Bass=올 어바웃 댓 베이스
Counting Stars=카운팅 스타스
Radioactive=레이디오액티브
Believer=빌리버
Thunder=썬더
Wake Me Up=웨이크 미 업
Levels=레벨스
Paradise=파라다이스
Something Just Like This=썸싱 저스트 라이크 디스
Closer=클로저
Lean On=린 온
Waka Waka (This Time for Africa)=와카 와카
Love the Way You Lie=러브 더 웨이 유 라이
Not Afraid=낫 어프레이드
Telephone=텔레폰
Shallow=쉘로우;섈로
Thinking Out Loud=씽킹 아웃 라우드
Shape of You=셰이프 오브 유;쉐이프 오브 유
Perfect=퍼펙트
Bad Habits=배드 해빗
Shivers=시버스
See You Again=씨 유 어게인
Attention=어텐션
Sorry=쏘리
Love Yourself=러브 유어셀프
What Do You Mean?=왓 두 유 민
Peaches=피치스
Despacito=데스파시토
Gangnam Style=강남스타일
Blinding Lights=블라인딩 라이츠
Starboy=스타보이
Can't Feel My Face=캔트 필 마이 페이스
Can't Stop the Feeling!=캔트 스톱 더 필링
Summer=썸머
This Is What You Came For=디스 이즈 왓 유 케임 포
Rather Be=래더 비
Problem=프라블럼
Bang Bang=뱅 뱅
thank u, next=땡큐 넥스트
7 rings=세븐 링스
bad guy=배드 가이
Old Town Road=올드 타운 로드
Circles=서클스
Sunflower=선플라워
Hotline Bling=핫라인 블링
God's Plan=갓스 플랜
One Dance=원 댄스
New Rules=뉴 룰스
Havana=하바나
Señorita=세뇨리타
Stay with Me=스테이 위드 미
Take Me to Church=테이크 미 투 처치
All of Me=올 오브 미
Someone You Loved=섬원 유 러브드
Dance Monkey=댄스 몽키
Feel It Still=필 잇 스틸
Stressed Out=스트레스드 아웃
Shut Up and Dance=셧 업 앤 댄스
Watch Me (Whip/Nae Nae)=워치 미
Wrecking Ball=레킹 볼
Let It Go=렛 잇 고
Rude=루드
Fancy=팬시
Ho Hey=호 헤이
Pompeii=폼페이
Pumped Up Kicks=펌프드 업 킥스
Super Bass=슈퍼 베이스
Starships=스타십스
Stereo Hearts=스테레오 하츠
Dynamite=다이너마이트
OMG=오엠지
Airplanes=에어플레인스
Just Give Me a Reason=저스트 기브 미 어 리즌
Truth Hurts=트루스 허츠
About Damn Time=어바웃 댐 타임
Sucker=써커;서커
Happier=해피어
Levitating=레비테이팅
Don't Start Now=돈 스타트 나우
Watermelon Sugar=워터멜론 슈가
As It Was=애즈 잇 워즈
drivers license=드라이버스 라이선스
good 4 u=굿 포 유
vampire=뱀파이어
Heat Waves=히트 웨이브스
Say So=세이 소
Paint the Town Red=페인트 더 타운 레드
Stay=스테이
Flowers=플라워스
Mood=무드
Leave the Door Open=리브 더 도어 오픈
Kill Bill=킬 빌
Unholy=언홀리
Calm Down=캄 다운
Last Night=라스트 나이트
Fast Car=패스트 카
Espresso=에스프레소
Please Please Please=플리즈 플리즈 플리즈
Lose Control=루즈 컨트롤
Beautiful Things=뷰티풀 띵스
Good Luck, Babe!=굿 럭 베이브
A Bar Song (Tipsy)=바 송;팁시
Birds of a Feather=버즈 오브 어 페더
Die with a Smile=다이 위드 어 스마일
APT.=아파트
Texas Hold 'Em=텍사스 홀덤
Abracadabra=아브라카다브라
Ordinary=오디너리
Rock Around the Clock=록 어라운드 더 클락
Maybellene=메이블린
Johnny B. Goode=조니 비 굿
Tutti Frutti=투티 프루티
Long Tall Sally=롱 톨 샐리
Only You (And You Alone)=온리 유
The Great Pretender=그레이트 프리텐더
Heartbreak Hotel=하트브레이크 호텔
Hound Dog=하운드 독
Jailhouse Rock=제일하우스 록
I Walk the Line=아이 워크 더 라인
Ring of Fire=링 오브 파이어
Blueberry Hill=블루베리 힐
That'll Be the Day=댓일 비 더 데이
Peggy Sue=페기 수
Great Balls of Fire=그레이트 볼스 오브 파이어
Wake Up Little Susie=웨이크 업 리틀 수지
All I Have to Do Is Dream=올 아이 해브 투 두 이즈 드림
La Bamba=라 밤바
Lollipop=롤리팝
Fever=피버
Beyond the Sea=비욘드 더 시
What'd I Say=왓드 아이 세이
Georgia on My Mind=조지아 온 마이 마인드
Hit the Road Jack=힛 더 로드 잭
The Twist=트위스트
Save the Last Dance for Me=세이브 더 라스트 댄스 포 미
Will You Love Me Tomorrow=윌 유 러브 미 투모로우
Please Mr. Postman=플리즈 미스터 포스트맨
Runaround Sue=런어라운드 수
Sherry=셰리
The Loco-Motion=로코모션
Be My Baby=비 마이 베이비
Louie Louie=루이 루이
Surfin' U.S.A.=서핀 유에스에이
I Get Around=아이 겟 어라운드
Baby Love=베이비 러브
You Can't Hurry Love=유 캔트 허리 러브
Dancing in the Street=댄싱 인 더 스트리트
You've Lost That Lovin' Feelin'=유브 로스트 댓 러빙 필링
Unchained Melody=언체인드 멜로디
Papa Was a Rollin' Stone=파파 워즈 어 롤링 스톤
Fly Me to the Moon=플라이 미 투 더 문
My Way=마이 웨이
Like a Rolling Stone=라이크 어 롤링 스톤
Mr. Tambourine Man=미스터 탬버린 맨
Bridge over Troubled Water=브리지 오버 트러블드 워터;험한 세상에 다리가 되어
I Got You (I Feel Good)=아이 갓 유;아이 필 굿
When a Man Loves a Woman=웬 어 맨 러브즈 어 우먼
(You Make Me Feel Like) A Natural Woman=내추럴 우먼
Somebody to Love=섬바디 투 러브
Can't Take My Eyes Off You=캔트 테이크 마이 아이즈 오프 유
What's Going On=왓츠 고잉 온
All Along the Watchtower=올 얼롱 더 워치타워
Everyday People=에브리데이 피플
Fortunate Son=포춘에이트 선
I Want You Back=아이 원트 유 백
ABC=에이비씨
(They Long to Be) Close to You=클로즈 투 유
It's Too Late=잇츠 투 레이트
Me and Bobby McGee=미 앤 바비 맥기
Isn't She Lovely=이즌 쉬 러블리
I Just Called to Say I Love You=아이 저스트 콜드 투 세이 아이 러브 유
Take It Easy=테이크 잇 이지
Bad, Bad Leroy Brown=배드 배드 리로이 브라운
Killing Me Softly with His Song=킬링 미 소프틀리
Jolene=졸린
9 to 5=나인 투 파이브
Uptown Girl=업타운 걸
We Didn't Start the Fire=위 디든트 스타트 더 파이어
The Joker=조커
Jungle Boogie=정글 부기
Can't Get Enough of Your Love, Babe=캔트 겟 이너프 오브 유어 러브 베이브
Shining Star=샤이닝 스타
That's the Way (I Like It)=댓츠 더 웨이
Walk This Way=워크 디스 웨이
I Don't Want to Miss a Thing=아이 돈 원트 투 미스 어 띵
Rhinestone Cowboy=라인스톤 카우보이
Blitzkrieg Bop=블리츠크리그 밥
Play That Funky Music=플레이 댓 펑키 뮤직
I Feel Love=아이 필 러브
The Gambler=갬블러
Hold the Line=홀드 더 라인
We Are Family=위 아 패밀리
Rapper's Delight=래퍼스 딜라이트
Don't Stop 'Til You Get Enough=돈 스톱 틸 유 겟 이너프
Bad=배드
Black or White=블랙 오어 화이트
Hit Me with Your Best Shot=힛 미 위드 유어 베스트 샷
Jessie's Girl=제시스 걸
Bette Davis Eyes=베티 데이비스 아이즈
Endless Love=엔들리스 러브
Private Eyes=프라이빗 아이즈
Jack & Diane=잭 앤 다이앤
All Night Long (All Night)=올 나이트 롱
Flashdance... What a Feeling=플래시댄스;왓 어 필링
Maniac=매니악
Purple Rain=퍼플 레인
Kiss=키스
What's Love Got to Do with It=왓츠 러브 갓 투 두 위드 잇
We Are the World=위 아 더 월드
How Will I Know=하우 윌 아이 노우
The Power of Love=파워 오브 러브
We Built This City=위 빌트 디스 시티
Broken Wings=브로큰 윙스
It's My Life=잇츠 마이 라이프
(You Gotta) Fight for Your Right (To Party!)=파이트 포 유어 라이트
Nasty=내스티
Rhythm Nation=리듬 네이션
November Rain=노벰버 레인
(I've Had) The Time of My Life=더 타임 오브 마이 라이프
Heaven Is a Place on Earth=헤븐 이즈 어 플레이스 온 어스
I Think We're Alone Now=아이 띵크 위어 얼론 나우
Right Here Waiting=라이트 히어 웨이팅
Hold On=홀드 온
Vision of Love=비전 오브 러브
Achy Breaky Heart=에이키 브레이키 하트
Nuthin' but a "G" Thang=너띵 벗 어 지 땡
End of the Road=엔드 오브 더 로드
I'll Make Love to You=아일 메이크 러브 투 유
Buddy Holly=버디 홀리
All I Wanna Do=올 아이 워너 두
Juicy=쥬시
Hold My Hand=홀드 마이 핸드
California Love=캘리포니아 러브
Don't Speak=돈 스피크
Un-Break My Heart=언브레이크 마이 하트
Killing Me Softly=킬링 미 소프틀리
Men in Black=맨 인 블랙
Fly=플라이
Womanizer=우머나이저
Doo Wop (That Thing)=두왑
The Boy Is Mine=더 보이 이즈 마인
Bills, Bills, Bills=빌스 빌스 빌스
Survivor=서바이버
My Name Is=마이 네임 이즈
The Real Slim Shady=리얼 슬림 셰이디
If You Had My Love=이프 유 해드 마이 러브
Jenny from the Block=제니 프롬 더 블록
Scar Tissue=스카 티슈
Drops of Jupiter (Tell Me)=드롭스 오브 주피터
The Middle=더 미들
Get Ur Freak On=겟 유어 프릭 온
Work It=워크 잇
A Thousand Miles=어 사우전드 마일즈
Don't Know Why=돈 노우 와이
Formation=포메이션
Cuff It=커프 잇
Goodies=구디스
Sugar, We're Goin Down=슈가 위어 고잉 다운
I Write Sins Not Tragedies=아이 라이트 신스 낫 트래지디스
Welcome to the Black Parade=웰컴 투 더 블랙 퍼레이드
Crank That (Soulja Boy)=크랭크 댓
Cruel Summer=크루얼 서머
The Fate of Ophelia=더 페이트 오브 오필리아
Born This Way=본 디스 웨이
Use Somebody=유즈 섬바디
Forget You=포겟 유
Anaconda=아나콘다
Thrift Shop=스리프트 샵
positions=포지션스
Black Beatles=블랙 비틀즈
HUMBLE.=험블
Not Like Us=낫 라이크 어스
Bodak Yellow=보닥 옐로우
I Like It=아이 라이크 잇
WAP=왑
rockstar=락스타
I Had Some Help=아이 해드 섬 헬프
This Is America=디스 이즈 아메리카
SICKO MODE=시코 모드
MONTERO (Call Me By Your Name)=몬테로;콜 미 바이 유어 네임
Happier Than Ever=해피어 댄 에버
What Was I Made For?=왓 워즈 아이 메이드 포
Savage=새비지
Kiss Me More=키스 미 모어
Bad Habit=배드 해빗
First Class=퍼스트 클래스
Manchild=맨차일드`);
// artists shown by their Korean name when the game is in Korean
const KOREAN_ACTS = new Map([["BTS", "방탄소년단"], ["BLACKPINK", "블랙핑크"], ["IU", "아이유"], ["aespa", "에스파"], ["TWICE", "트와이스"], ["Red Velvet", "레드벨벳"], ["Girls' Generation", "소녀시대"], ["BIGBANG", "빅뱅"], ["SHINee", "샤이니"], ["NewJeans", "뉴진스"], ["EXO", "엑소"], ["Super Junior", "슈퍼주니어"], ["PSY", "싸이"], ["Wonder Girls", "원더걸스"], ["Stray Kids", "스트레이 키즈"], ["Mamamoo", "마마무"], ["MAMAMOO", "마마무"], ["LE SSERAFIM", "르세라핌"], ["IVE", "아이브"], ["ITZY", "있지"], ["(G)I-DLE", "(여자)아이들"], ["iKON", "아이콘"], ["Winner", "위너"], ["WINNER", "위너"], ["Taeyang", "태양"], ["TAEYANG", "태양"], ["Seventeen", "세븐틴"], ["SEVENTEEN", "세븐틴"], ["Kara", "카라"], ["KARA", "카라"], ["GFRIEND", "여자친구"], ["G-DRAGON", "지드래곤"], ["Apink", "에이핑크"], ["miss A", "미쓰에이"], ["TXT", "투모로우바이투게더"], ["Sunmi", "선미"], ["SUNMI", "선미"], ["ROSÉ", "로제"], ["NCT Dream", "NCT 드림"], ["NCT DREAM", "NCT 드림"], ["Momoland", "모모랜드"], ["MOMOLAND", "모모랜드"], ["Lisa", "리사"], ["LISA", "리사"], ["Jung Kook", "정국"], ["Jungkook", "정국"], ["Jisoo", "지수"], ["JISOO", "지수"], ["Jimin", "지민"], ["Jennie", "제니"], ["JENNIE", "제니"], ["ILLIT", "아일릿"], ["I.O.I", "아이오아이"], ["HyunA", "현아"], ["FIFTY FIFTY", "피프티피프티"], ["Cool", "쿨"], ["Chungha", "청하"], ["CHUNG HA", "청하"], ["Brown Eyed Girls", "브라운아이드걸스"], ["BABYMONSTER", "베이비몬스터"], ["ATEEZ", "에이티즈"], ["PRODUCE 101", "프로듀스 101"], ["Lovelyz", "러블리즈"], ["HUNTR/X", "헌트릭스"], ["Saja Boys", "사자 보이즈"], ["Lee Mi-ja", "이미자"], ["Nam Jin", "남진"], ["Shin Joong-hyun & Yup Juns", "신중현과 엽전들"], ["Sanulrim", "산울림"], ["Sim Soo-bong", "심수봉"], ["Cho Yong-pil", "조용필"], ["Songgolmae", "송골매"], ["Lee Yong", "이용"], ["Jeon Young-rok", "전영록"], ["Kim Soo-chul", "김수철"], ["Nami", "나미"], ["Goo Chang-mo", "구창모"], ["Lee Sun-hee", "이선희"], ["Kim Hyun-sik", "김현식"], ["Boohwal", "부활"], ["Yoo Jae-ha", "유재하"], ["Lee Moon-sae", "이문세"], ["Kim Wan-sun", "김완선"], ["Sobangcha", "소방차"], ["Infinite Track", "무한궤도"], ["Lee Sang-eun", "이상은"], ["Choi Ho-sub", "최호섭"], ["Byun Jin-sub", "변진섭"], ["Park Nam-jung", "박남정"], ["Lee Seung-chul", "이승철"], ["Noh Sa-yeon", "노사연"], ["Tae Jin-ah", "태진아"], ["Kang Susie", "강수지"], ["Shin Seung-hun", "신승훈"], ["015B", "공일오비"], ["Hyun Jin-young", "현진영"], ["Kim Won-jun", "김원준"], ["Seo Taiji and Boys", "서태지"], ["Kim Kwang-seok", "김광석"], ["Deux", "듀스"], ["Shin Shin-ae", "신신애"], ["The Classic", "더 클래식"], ["Marronnier", "마로니에"], ["Two Two", "투투"], ["J.Y. Park", "박진영"], ["Exhibition", "전람회"], ["Panic", "패닉"], ["R.ef", "알이에프"], ["Solid", "솔리드"], ["Park Mi-kyung", "박미경"], ["DJ DOC", "디제이 디오씨"], ["Turbo", "터보"], ["Lee Seung-hwan", "이승환"], ["Choi Baek-ho", "최백호"], ["Kim Gun-mo", "김건모"], ["Roo'Ra", "룰라"], ["Young Turks Club", "영턱스클럽"], ["Kim Dong-ryul", "김동률"], ["Jinusean", "지누션"], ["Uhm Jung-hwa", "엄정화"], ["Sechs Kies", "젝스키스"], ["H.O.T.", "에이치오티"], ["Jaurim", "자우림"], ["Lee Hyun-woo", "이현우"], ["Delispice", "델리스파이스"], ["Im Chang-jung", "임창정"], ["Carnival", "카니발"], ["S.E.S.", "에스이에스"], ["Fin.K.L", "핑클"], ["Jo Sung-mo", "조성모"], ["1TYM", "원타임"], ["Park Hyo-shin", "박효신"], ["Baek Ji-young", "백지영"], ["Roller Coaster", "롤러코스터"], ["Baby V.O.X.", "베이비복스"], ["Hans Band", "한스밴드"], ["Toy", "토이"], ["g.o.d", "지오디"], ["Lee Jung-hyun", "이정현"], ["Hong Kyung-min", "홍경민"], ["Wax", "왁스"], ["Kim Hyun-jung", "김현정"], ["Clon", "클론"], ["Yim Jae-beom", "임재범"], ["Lee So-ra", "이소라"], ["BoA", "보아"], ["S#arp", "샵"], ["Brown Eyes", "브라운 아이즈"], ["Crying Nut", "크라잉넛"], ["Drunken Tiger", "드렁큰 타이거"], ["Sung Si-kyung", "성시경"], ["Lena Park", "박정현"], ["Wheesung", "휘성"], ["Cherry Filter", "체리필터"], ["Jang Na-ra", "장나라"], ["Kim Bum-soo", "김범수"], ["MC the Max", "엠씨더맥스"], ["Rain", "비"], ["Big Mama", "빅마마"], ["Brown Eyed Soul", "브라운 아이드 소울"], ["Gummy", "거미"], ["Lee Juck", "이적"], ["Loveholic", "러브홀릭"], ["Jewelry", "쥬얼리"], ["Park Hye-kyung", "박혜경"], ["Freestyle", "프리스타일"], ["Chae Yeon", "채연"], ["Kim Jong-kook", "김종국"], ["TVXQ", "동방신기"], ["Lee Seung-gi", "이승기"], ["Buzz", "버즈"], ["SG Wannabe", "SG워너비"], ["Clazziquai Project", "클래지콰이"], ["Lee Eun-mi", "이은미"], ["Park Sang-cheol", "박상철"], ["Dynamic Duo", "다이나믹 듀오"], ["Leessang", "리쌍"], ["YB", "윤도현 밴드"], ["Seeya", "씨야"], ["Hyun Young", "현영"], ["Park Hyun-bin", "박현빈"], ["Epik High", "에픽하이"], ["Ivy", "아이비"], ["FT Island", "FT아일랜드"], ["Humming Urban Stereo", "허밍어반스테레오"], ["Younha", "윤하"], ["Insooni", "인순이"], ["Girls' Generation-TTS", "태티서"], ["GD & TOP", "지디 앤 탑"], ["Daesung", "대성"], ["2NE1", "투애니원"], ["CL", "씨엘"], ["Gain", "가인"], ["Son Dam-bi", "손담비"], ["Seo In-young", "서인영"], ["MC Mong", "MC몽"], ["Nell", "넬"], ["Kiha & The Faces", "장기하와 얼굴들"], ["The Black Skirts", "검정치마"], ["TAEMIN", "태민"], ["Super Junior-T", "슈퍼주니어-T"], ["Davichi", "다비치"], ["Hong Jin-young", "홍진영"], ["Park Myung-soo & Jessica", "박명수 & 제시카"], ["K.Will", "케이윌"], ["8Eight", "에이트"], ["U-KISS", "유키스"], ["MBLAQ", "엠블랙"], ["SS501", "더블에스오공일"], ["f(x)", "에프엑스"], ["T-ara", "티아라"], ["Trouble Maker", "트러블메이커"], ["4Minute", "포미닛"], ["Secret", "시크릿"], ["Orange Caramel", "오렌지캬라멜"], ["After School", "애프터스쿨"], ["Sistar19", "씨스타19"], ["SISTAR", "씨스타"], ["Girl's Day", "걸스데이"], ["AOA", "에이오에이"], ["BEAST", "비스트"], ["Highlight", "하이라이트"], ["INFINITE", "인피니트"], ["TEEN TOP", "틴탑"], ["Block B", "블락비"], ["B.A.P", "비에이피"], ["B1A4", "비원에이포"], ["ZE:A", "제국의아이들"], ["VIXX", "빅스"], ["BTOB", "비투비"], ["GOT7", "갓세븐"], ["NU'EST", "뉴이스트"], ["10cm", "십센치"], ["Busker Busker", "버스커 버스커"], ["Ulala Session", "울랄라세션"], ["Huh Gak", "허각"], ["Verbal Jint", "버벌진트"], ["Naul", "나얼"], ["Primary", "프라이머리"], ["Ailee", "에일리"], ["Lee Hyori", "이효리"], ["Oh Seung-keun", "오승근"], ["Kim Yon-ja", "김연자"], ["Jay Park", "박재범"], ["LEE HI", "이하이"], ["Agust D", "슈가"], ["Jin", "진"], ["V", "뷔"], ["j-hope", "제이홉"], ["RM", "알엠"], ["Baekhyun", "백현"], ["KAI", "카이"], ["TAEYEON", "태연"], ["Hwasa", "화사"], ["OH MY GIRL", "오마이걸"], ["WJSN", "우주소녀"], ["LOONA", "이달의 소녀"], ["Wanna One", "워너원"], ["PRODUCE 101 Season 2", "프로듀스 101 시즌2"], ["NAYEON", "나연"], ["JIHYO", "지효"], ["SOMI", "전소미"], ["BSS", "부석순"], ["NCT U", "엔시티 유"], ["ENHYPEN", "엔하이픈"], ["MONSTA X", "몬스타엑스"], ["THE BOYZ", "더보이즈"], ["ONF", "온앤오프"], ["ASTRO", "아스트로"], ["PENTAGON", "펜타곤"], ["TREASURE", "트레저"], ["ZEROBASEONE", "제로베이스원"], ["RIIZE", "라이즈"], ["TWS", "투어스"], ["BOYNEXTDOOR", "보이넥스트도어"], ["PLAVE", "플레이브"], ["CORTIS", "코르티스"], ["ALLDAY PROJECT", "올데이 프로젝트"], ["Hearts2Hearts", "하츠투하츠"], ["KiiiKiii", "키키"], ["KISS OF LIFE", "키스오브라이프"], ["MEOVV", "미야오"], ["KATSEYE", "캣츠아이"], ["fromis_9", "프로미스나인"], ["STAYC", "스테이씨"], ["Kep1er", "케플러"], ["NMIXX", "엔믹스"], ["IZ*ONE", "아이즈원"], ["tripleS", "트리플에스"], ["Billlie", "빌리"], ["Kwon Eunbi", "권은비"], ["YENA", "최예나"], ["Weki Meki", "위키미키"], ["KARD", "카드"], ["SuperM", "슈퍼엠"], ["KANG DANIEL", "강다니엘"], ["Zion.T", "자이언티"], ["ZICO", "지코"], ["Baek Yerin", "백예린"], ["HYUKOH", "혁오"], ["AKMU", "악동뮤지션"], ["Crush", "크러쉬"], ["Heize", "헤이즈"], ["DEAN", "딘"], ["Urban Zakapa", "어반자카파"], ["Han Dong-geun", "한동근"], ["BOL4", "볼빨간사춘기"], ["Yoon Jong-shin", "윤종신"], ["MeloMance", "멜로망스"], ["Jang Deok-cheol", "장덕철"], ["Nilo", "닐로"], ["Jannabi", "잔나비"], ["Paul Kim", "폴킴"], ["Ben", "벤"], ["Roy Kim", "로이킴"], ["DAY6", "데이식스"], ["Young Tak", "영탁"], ["Lim Young-woong", "임영웅"], ["Na Hoon-a", "나훈아"], ["Yoo San-seul", "유산슬"], ["Refund Sisters", "환불원정대"], ["MSG Wannabe", "MSG워너비"], ["Sagging Snail", "처진 달팽이"], ["Hwang Tae-ji", "황태지"], ["Ha Hyun-woo", "하현우"], ["Gaho", "가호"], ["Cho Jung-seok", "조정석"], ["KyoungSeo", "경서"], ["Homies", "호미들"], ["CHANGMO", "창모"], ["BE'O", "비오"], ["BIG Naughty", "빅나티"], ["Lee Young-ji", "이영지"], ["Kim Min-seok", "김민석"], ["Lee Mu-jin", "이무진"], ["Parc Jae-jung", "박재정"], ["Jessi", "제시"], ["BIBI", "비비"], ["QWER", "큐더블유이알"], ["Hwang Karam", "황가람"], ["ECLIPSE", "이클립스"], ["Jo Jjaz", "조째즈"], ["WOODZ", "우즈"], ["Deulgukhwa", "들국화"], ["Yoo Seung-jun", "유승준"], ["Koyote", "코요태"], ["Shinhwa", "신화"], ["Park Ji-yoon", "박지윤"], ["Se7en", "세븐"], ["Jang Yoon-jeong", "장윤정"], ["CNBLUE", "씨엔블루"], ["Crayon Pop", "크레용팝"], ["Yoon Mi-rae", "윤미래"], ["Brave Girls", "브레이브걸스"], ["SSAK3", "싹쓰리"], ["Soyou", "소유"], ["Junggigo", "정기고"], ["Chen", "첸"], ["Punch", "펀치"], ["Chanyeol", "찬열"], ["Suzy", "수지"], ["HIGH4", "하이포"]]);

const DECKS = {
  usa:  { get name() { return L("USA Hits", "미국 히트곡"); }, get short() { return L("USA", "미국"); }, get blurb() { return L("Big American hits from the 1950s to now", "1950년대부터 지금까지 미국에서 크게 히트한 노래"); } },
  kpop: { name: "K-pop", short: "K-pop", get blurb() { return L("Korean hits from the 1960s to now", "1960년대 가요부터 최신 K-pop까지"); } }
};

const MODES = {
  split: {
    get name() { return L("Split Second", "딱 1초"); }, color: "var(--m-split)", min: 1, max: 12, get ppl() { return L("1–12 players · everyone for themselves", "1~12명 · 개인전"); },
    get pitch() { return L("Hear one second of a hit. Name the artist, the song and the year, or hold your nerve for more.", "히트곡을 딱 1초만 들어요. 가수, 제목, 연도를 맞히거나, 참고 더 들어 보세요."); },
    get rules() { return [
      L("Everyone hears <b>1 second</b> of a big hit.", "모두 함께 히트곡을 <b>1초</b> 들어요."),
      L("Type the artist, the song and the year and lock in, or wait to hear more.", "가수, 제목, 연도를 적어 제출하거나, 기다렸다가 더 들으세요."),
      L("Next comes <b>2 seconds</b> from a different part of the song, then <b>3 seconds</b>. After that it's answer time.", "다음에는 노래의 다른 부분을 <b>2초</b>, 그다음에는 <b>3초</b> 들려줘요. 3초까지 들으면 답을 내야 해요."),
      L("Score 1 for the artist, 1 for the song and 1 for the exact year (½ if you're within 2 years).", "가수 1점, 제목 1점, 정확한 연도 1점이에요. 연도가 2년 이내로 빗나가면 ½점이에요."),
      L("Lock in after 1 second to score <b>×3</b>, after 2 seconds for <b>×2</b>. Most points wins.", "1초만 듣고 맞히면 점수가 <b>×3</b>, 2초 듣고 맞히면 <b>×2</b>예요. 점수가 가장 높은 사람이 이겨요.")
    ]; }
  },
  timeline: {
    get name() { return L("Timeline", "타임라인"); }, color: "var(--m-time)", min: 1, max: 12, get ppl() { return L("1–12 players · versus, teams or co-op", "1~12명 · 개인전, 팀전, 협동"); },
    get pitch() { return L("Hear a hit and slot it into your timeline of years. First to fill their timeline wins.", "노래를 듣고 내 타임라인에서 맞는 연도 자리에 넣으세요. 먼저 다 채우면 이겨요."); },
    get rules() { return [
      L("Everyone starts with one song in their timeline, year showing.", "모두 연도가 적힌 노래 카드 한 장으로 시작해요."),
      L("On your turn, listen to a new song and put it where you think it belongs: before, between or after your cards.", "내 차례가 오면 새 노래를 듣고, 내 카드들 앞이나 사이나 뒤 가운데 맞는 자리에 넣으세요."),
      L("Right spot? You keep the card. Wrong spot? It's gone.", "자리가 맞으면 카드를 갖고, 틀리면 카드를 잃어요."),
      L("Name the artist and the song too to earn a <b>★</b>. Spend a ★ to skip a song you don't know.", "가수와 제목까지 맞히면 <b>★</b>을 받아요. ★ 하나를 쓰면 모르는 노래를 넘길 수 있어요."),
      L("First to fill their timeline wins. Teams share one timeline.", "타임라인을 먼저 채우면 이겨요. 팀전에서는 팀이 타임라인 하나를 같이 채워요."),
      L("In <b>co-op</b>, everyone fills one timeline together. A wrong spot costs a life, and the game ends when you run out.", "<b>협동</b>은 모두 함께 타임라인 하나를 채워요. 자리를 틀리면 목숨을 하나 잃고, 다 잃으면 끝나요.")
    ]; }
  }
};
