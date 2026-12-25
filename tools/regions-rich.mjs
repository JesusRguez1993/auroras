// Páginas de estado con texto propio (Jesús, 25 dic: «crea páginas realmente útiles»). Solo inglés.
// Las que están aquí vuelven a Google (index + sitemap); el resto de REGIONS sigue en noindex.
// towns: [nombre, lat, lon, nota, Kp forzado opcional (donde la fórmula se queda corta: costa nublada, luz de ciudad)] → tabla de Kp calculada al generar (misma fórmula que kpNeed).
// places: sitios con coordenadas → enlace «live chance here» que recarga la página con ?lat&lon.
// clim: [slug en climate.json, nombre] → tabla mes a mes (NASA POWER) igual que la de los destinos.
// {dest:x} enlaza un destino; {guide:id} una guía; {planner} el planificador; {kp} la página del Kp; {state:slug} otro estado.
export const REGION_RICH = {
  michigan: {
    intro: [
      'Michigan is one of the best places in the lower 48 to see the northern lights, mostly thanks to the Upper Peninsula. Copper Harbor, at the tip of the Keweenaw Peninsula, is further north than Quebec City, and the Lake Superior shore gives you a flat, dark horizon to the north with nothing but water in front of you.',
      'The catch is the weather. Lake Superior and Lake Michigan make their own clouds from late autumn to midwinter, so a strong night on paper can be grey on the ground. The tips below are about beating that: where to go, which months tend to be clearer, and how far you need to drive from Detroit or Grand Rapids.',
    ],
    towns: [['Copper Harbor', 47.47, -87.89, 'Keweenaw Peninsula'], ['Marquette', 46.54, -87.4, 'Lake Superior shore'], ['Whitefish Point', 46.77, -84.96, 'eastern Upper Peninsula'], ['Mackinaw City', 45.78, -84.73, 'Headlands Dark Sky Park'], ['Traverse City', 44.76, -85.62, 'northern Lower Peninsula'], ['Grand Rapids', 42.96, -85.67, 'drive north out of town'], ['Lansing', 42.73, -84.56, 'drive north out of town'], ['Detroit', 42.33, -83.05, 'only big storms']],
    places: [
      { n: 'Brockway Mountain Drive and Copper Harbor', at: [47.46, -87.96], t: 'The highest road between the Rockies and the Alleghenies, with Lake Superior below you to the north. The summit road is not ploughed in winter, so from about November to May use the Copper Harbor shoreline or Hunter\'s Point Park instead.' },
      { n: 'Presque Isle Park, Marquette', at: [46.59, -87.38], t: 'A rocky peninsula on the north side of Marquette with an open view over Lake Superior. Easy to reach from town, which also means some light from the city behind you; Sugarloaf Mountain, a short hike north on County Road 550, is darker.' },
      { n: 'Whitefish Point', at: [46.77, -84.96], t: 'A long beach at the end of the road north of Paradise, facing straight out over Lake Superior with almost no lights around. One of the darkest easy spots in the eastern Upper Peninsula.' },
      { n: 'Headlands International Dark Sky Park, Mackinaw City', at: [45.78, -84.78], t: 'Open every night of the year and free, with the Straits of Mackinac to the north. It is the most practical dark-sky site for anyone driving up from the Lower Peninsula: about four hours from Detroit on I-75.' },
      { n: 'Wilderness State Park', at: [45.73, -84.93], t: 'Just west of Headlands, with long north- and west-facing shores on Lake Michigan and very little light.' },
      { n: 'Port Crescent State Park', at: [44.0, -83.05], t: 'At the tip of the Thumb, a designated dark sky preserve with a beach facing north over Saginaw Bay and Lake Huron. The closest really dark north horizon to Detroit and Flint, about two hours away.' },
      { n: 'Lake Hudson Recreation Area', at: [41.83, -84.25], t: 'Michigan\'s first dark sky preserve, near the Ohio border. There is no big lake to the north, so it only works on strong nights, but it is the darkest place within easy reach of Ann Arbor and Toledo.' },
    ],
    clim: [['r-marquette', 'Marquette'], ['r-detroit', 'Detroit']],
    weather: [
      'From November to January the lakes are still warm and the air is cold, which is the recipe for lake-effect clouds and snow. With north-west winds they pile up on the Keweenaw, around Marquette and Munising, and along the Lake Michigan shore from Traverse City south. On those nights the eastern Upper Peninsula and the Lake Huron side are often clearer.',
      'Late August and September are usually the clearest: nights are already dark enough, it is mild, and the lake-effect season has not started. In winter, March is the best month, as the lakes cool or partly freeze and the weeks around the equinox tend to bring more geomagnetic activity.',
      'Check the cloud layer on the live map before you drive. A gap of clear sky 50 km away is often worth more than an extra point of Kp.',
    ],
    faq: [
      ['Where is the best place to see the northern lights in Michigan?', 'The Keweenaw Peninsula around Copper Harbor and the Lake Superior shore from Marquette to Whitefish Point, because they are the furthest north and face open water. In the Lower Peninsula, Headlands International Dark Sky Park in Mackinaw City and Port Crescent State Park in the Thumb are the best options.'],
      ['Can you see the northern lights from Detroit or Grand Rapids?', 'Only on strong nights, around Kp 6 or more, and even then it is much better from a dark spot outside the city with a clear view north. On a Kp 5 or 6 night, drive north: two hours to the Thumb, or about four to the Straits of Mackinac.'],
      ['What is the best month to see the northern lights in Michigan?', 'Usually September, with late August and March close behind. From November to January the nights are long, but lake-effect clouds often cover the Upper Peninsula and the west of the state.'],
    ],
    see: ['minnesota', 'wisconsin', 'ontario'],
  },
  minnesota: {
    intro: [
      'Northern Minnesota is the closest thing the Midwest has to Lapland: two of the darkest protected skies in the country, thousands of lakes with open northern horizons, and a latitude where moderate activity is often enough. On an active night the aurora can be seen from the edge of the Twin Cities too, but it looks completely different from a dark lake shore up north.',
      'The North Shore of Lake Superior is the classic trip, with one thing many people get wrong: there the lake is to your south-east. Looking north you look inland, over the forest and the hills, so pick spots with a clear view in that direction rather than the beach.',
    ],
    towns: [['Grand Marais', 47.75, -90.33, 'North Shore'], ['Ely', 47.9, -91.86, 'Boundary Waters'], ['International Falls', 48.6, -93.41, 'Voyageurs'], ['Bemidji', 47.47, -94.88, 'north-central lakes'], ['Duluth', 46.79, -92.1, 'Lake Superior'], ['St. Cloud', 45.56, -94.16, 'drive out of town'], ['Minneapolis-St. Paul', 44.98, -93.27, 'drive north out of the metro'], ['Rochester', 44.02, -92.47, 'southern Minnesota']],
    places: [
      { n: 'Voyageurs National Park', at: [48.48, -92.83], t: 'An International Dark Sky Park on the Canadian border, made of lakes. Rainy Lake and Kabetogama Lake have wide views to the north. In winter the park ploughs ice roads on the lakes when the ice is thick enough; check the park conditions page before you drive onto them.' },
      { n: 'Boundary Waters (Ely and the Gunflint Trail)', at: [48.05, -90.6], t: 'An International Dark Sky Sanctuary, one of the darkest skies in the country. Most of it is roadless, so for an evening trip go to lakes along the Gunflint Trail north of Grand Marais or the Echo Trail north of Ely, where you can park and walk to the shore.' },
      { n: 'Grand Marais and the upper Gunflint Trail', at: [47.88, -90.38], t: 'Grand Marais has food and beds; the overlooks a few kilometres up the Gunflint Trail give you the northern view the lakeshore does not. Artist Point is lovely but faces the lake, to the south.' },
      { n: 'Split Rock Lighthouse and Two Harbors', at: [47.2, -91.37], t: 'Easy to reach from Duluth, about 45 minutes. Good for photos of the aurora over the lake when it is strong enough to rise high or swing east; on quieter nights find a clearing facing north just inland.' },
      { n: 'Lake of the Woods', at: [48.85, -94.65], t: 'Far from any city, with a huge flat horizon to the north over the lake. Baudette and Warroad are the bases, and the ice-fishing season brings plenty of places to stay in winter.' },
      { n: 'Lake Maria State Park and Baylor Regional Park', at: [45.32, -93.94], t: 'The usual spots for Twin Cities stargazers, about an hour from Minneapolis. Darker than anything inside the metro, though the city glow still sits to the south-east; good on strong nights.' },
    ],
    clim: [['r-ely', 'Ely'], ['r-minneapolis', 'Minneapolis']],
    weather: [
      'Inland northern Minnesota has some of the clearest winter skies in the Midwest, especially in the cold, dry spells after a front passes. Those nights are also brutally cold: around -20 °C is a normal January night near Ely and -30 °C is not rare, so dress for standing still, not for walking.',
      'August and September are the clearest months up north, with mild nights. November and December are the cloudiest; from late January to March clear spells come back, and the March equinox tends to add activity. The North Shore can get its own lake clouds and fog while a few kilometres inland is clear.',
    ],
    faq: [
      ['Where is the best place to see the northern lights in Minnesota?', 'Voyageurs National Park and the Boundary Waters, both certified dark-sky places, and the lakes along the Gunflint Trail and around Ely. They are far from city lights and far enough north that a moderate night is often enough.'],
      ['Can you see the northern lights from Minneapolis?', 'Sometimes, during strong activity around Kp 6, as a glow low to the north. From a dark spot an hour north of the metro you need less, around Kp 5, and the colours show much better.'],
      ['Is the North Shore good for the northern lights?', 'Yes, but the lake faces south-east there. Look for spots with a clear view north inland, such as overlooks on the Gunflint Trail or clearings above the shore, rather than the beach itself.'],
    ],
    see: ['michigan', 'wisconsin', 'north-dakota', 'manitoba', 'ontario'],
  },
  alaska: {
    intro: [
      'Alaska is the only US state where you can plan a trip around the northern lights and expect to see them. Around Fairbanks the auroral oval passes almost overhead, so on a clear, dark night between late August and mid-April there is a good chance of seeing it, even with low activity. Anchorage and the south of the state need more activity and more effort.',
      'Nothing happens from about May to July: the sky never gets dark enough. In Fairbanks the first dark nights return in the second half of August.',
    ],
    towns: [['Coldfoot', 67.25, -150.18, 'Dalton Highway'], ['Fairbanks', 64.84, -147.72, 'under the oval'], ['Denali (Healy)', 63.86, -148.97, 'Parks Highway', 2], ['Talkeetna', 62.32, -150.11, 'Susitna valley', 2], ['Anchorage', 61.22, -149.9, 'get out of the city light'], ['Juneau', 58.3, -134.42, 'Southeast, often cloudy', 3], ['Homer', 59.64, -151.55, 'Kenai Peninsula', 3]],
    places: [
      { n: 'Murphy Dome, Fairbanks', at: [64.95, -148.36], t: 'A hilltop about 40 minutes north-west of town with a 360° view, the classic local spot. The last stretch of road can be icy and is not always maintained; go in a car with winter tyres.' },
      { n: 'Cleary Summit and the Steese Highway', at: [65.05, -147.43], t: 'A pass on the Steese Highway north of Fairbanks with wide pull-outs and views to the north. Easy to reach and well above the ice fog that can sit in town on very cold nights.' },
      { n: 'Chena Lakes and Chena Hot Springs Road', at: [64.79, -147.21], t: 'Flat, open lakes east of town, with Chena Hot Springs resort at the end of the road, 90 km away, where you can watch from the hot pools.' },
      { n: 'Coldfoot and Wiseman', at: [67.25, -150.18], t: 'North of the Arctic Circle on the Dalton Highway. Darker and drier than Fairbanks, with the oval often to the south. Only drive the Dalton in winter with the right car and experience, or join a tour: it is a truck road with no services for long stretches.' },
      { n: 'Glen Alps and Arctic Valley, Anchorage', at: [61.1, -149.68], t: 'Trailheads in the Chugach above the city, 20 to 30 minutes from downtown. Higher and darker than town, but the city glow still sits below you to the west.' },
      { n: 'Hatcher Pass and the Knik River', at: [61.77, -149.25], t: 'About 90 minutes north of Anchorage, much darker, with mountains and the Knik valley open to the north. The upper road to Hatcher Pass closes in winter; the area around the lodge and Independence Mine is the usual spot.' },
      { n: 'Point Woronzof, Anchorage', at: [61.2, -150.02], t: 'A beach by the airport facing north-west over Cook Inlet. The quickest dark-ish horizon from downtown, good when activity is high.' },
    ],
    clim: [['fairbanks', 'Fairbanks'], ['r-anchorage', 'Anchorage']],
    weather: [
      'Interior Alaska has a dry continental climate, so Fairbanks gets more clear nights than the coast. March is usually the clearest month, followed by January and February. Late August and September are cloudier but mild, and the lakes are not frozen yet, which gives reflections.',
      'Anchorage, Juneau and the coast are much cloudier, because weather comes in off the sea. If your trip has a choice, spend the nights in the Interior.',
      'Very cold, still nights in Fairbanks can bring ice fog to low ground in town. Driving up a few hundred metres, to Cleary Summit or Murphy Dome, usually gets you above it.',
    ],
    faq: [
      ['When is the best time to see the northern lights in Alaska?', 'From late August to mid-April. Around Fairbanks March tends to be the clearest month, then January and February, and late August to September is mild with long enough nights. From May to July it never gets dark enough.'],
      ['Is Fairbanks or Anchorage better for the northern lights?', 'Fairbanks, by far. It sits under the auroral oval and has a drier climate, so it gets more clear nights and needs less activity. From Anchorage you need more activity and a dark spot out of town.'],
      ['How many nights do I need in Fairbanks to see the northern lights?', 'Most people who stay three or four nights in the dark season see it at least once. The table above gives our estimate month by month for 3 and 5 nights.'],
    ],
    see: ['yukon', 'british-columbia', 'washington'],
  },
  maine: {
    intro: [
      'Maine has the darkest skies east of the Mississippi and a long northern border with Canada, which makes it the best state in New England for the northern lights. In the north, around Presque Isle and the North Maine Woods, a moderate storm is often enough; on the coast around Portland you usually need a strong one.',
      'Large parts of the north are unlit forest with only logging roads. That is what makes it dark, and also why the realistic spots are along the main roads and around a few towns and lakes.',
    ],
    towns: [['Fort Kent', 47.26, -68.59, 'St. John Valley'], ['Presque Isle', 46.68, -68.02, 'Aroostook County'], ['Millinocket', 45.66, -68.71, 'near Katahdin'], ['Greenville', 45.46, -69.59, 'Moosehead Lake'], ['Bangor', 44.8, -68.77, 'central Maine'], ['Bar Harbor', 44.39, -68.2, 'Acadia'], ['Portland', 43.66, -70.26, 'southern coast']],
    places: [
      { n: 'Katahdin Woods and Waters National Monument', at: [46.0, -68.62], t: 'An International Dark Sky Sanctuary east of Baxter State Park. The Katahdin Loop Road is not ploughed in winter; in the snow months use the southern entrance or the roads around Patten and Shin Pond.' },
      { n: 'AMC Maine Woods, near Greenville', at: [45.5, -69.3], t: 'The Appalachian Mountain Club\'s lands east of Moosehead Lake are an International Dark Sky Park, with lodges open in winter. Moosehead Lake itself, at Lily Bay State Park or Rockwood, has wide northern views over the ice.' },
      { n: 'Aroostook County: Presque Isle, Caribou, Limestone', at: [46.95, -67.88], t: 'Flat potato country with big open skies and very little light outside the towns. Aroostook State Park and the Aroostook National Wildlife Refuge in Limestone are easy places to pull off and look north.' },
      { n: 'Acadia National Park and Cadillac Mountain', at: [44.35, -68.22], t: 'The summit road is usually open from mid-April to the end of November and needs a vehicle reservation in the busy season. Outside those dates, the shores around the Schoodic Peninsula and quiet spots on Mount Desert Island away from Bar Harbor work on strong nights.' },
      { n: 'Rangeley Lakes', at: [44.96, -70.64], t: 'High lakes in western Maine, with the Height of Land overlook on Route 17 and dark shores around Rangeley and Mooselookmeguntic Lake. A good compromise between darkness and the drive from southern Maine and New Hampshire.' },
      { n: 'Sebago Lake, north shore', at: [43.9, -70.57], t: 'About 40 minutes from Portland, with a wide lake to look across. The city glow sits to the south, behind you, so it works on strong nights when the aurora reaches southern Maine.' },
    ],
    clim: [['r-presqueisle', 'Presque Isle'], ['r-portlandme', 'Portland']],
    weather: [
      'The coast gets sea fog and more clouds; inland and in the north the air is drier, and the clear nights after a cold front are the best. Those are also very cold, especially in Aroostook County, where January nights average around -17 °C and often drop below -25 °C.',
      'September is usually the clearest month, mild, with long enough nights and the lakes still open. From January to March nights are long and often clear inland, and the March equinox tends to add activity. Snow can close smaller roads: stick to ploughed routes at night.',
    ],
    faq: [
      ['Where is the best place to see the northern lights in Maine?', 'The north of the state: Aroostook County around Presque Isle and Caribou, Katahdin Woods and Waters, and Moosehead Lake. They are the furthest north and the darkest, so they need the least activity.'],
      ['Can you see the northern lights from Portland, Maine?', 'Only during strong activity, around Kp 6, and best from a dark spot outside the city with a view north, such as the north shore of Sebago Lake.'],
      ['Can you see the northern lights from Acadia National Park?', 'Yes, on strong nights. The summit of Cadillac Mountain has the best view north when the road is open, roughly mid-April to November. The rest of the year, look for quiet north-facing spots away from Bar Harbor.'],
    ],
    see: ['new-hampshire', 'vermont', 'new-york', 'quebec', 'new-brunswick'],
  },
};
