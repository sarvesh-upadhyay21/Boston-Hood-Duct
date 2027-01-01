type TextBlock = { title: string; body: string };

export interface ServiceAreaDetail {
  title: string;
  description: string;
  heading: string;
  lead: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: { text: string; href?: string }[];
  };
  intro: string;
  localTitle: string;
  paragraphs: string[];
  highlight: string;
  highlightRow: number;
  rules: TextBlock | null;
  streetsTitle: string;
  streets: TextBlock[];
  faqTitle: string;
  faq: TextBlock[];
  cta: string;
  coverage: string;
  nearby: { slug: string; name: string }[];
}

export const serviceAreaDetails: Record<string, ServiceAreaDetail> = {
  "allston": {
    "title": "Hood Cleaning & Fire Inspection in Allston, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Allston, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Allston",
    "lead": "Allston cooks late. Korean barbecue, noodle shops, taquerias and bars share a few busy blocks, and their exhaust systems run long hours to keep up.",
    "image": {
      "src": "/service-areas-images/service-areas/allston.jpg",
      "width": 1062,
      "height": 796,
      "alt": "Packard’s Corner in Allston, Boston",
      "caption": [
        {
          "text": "Packard’s Corner in Allston, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Packardscorner.jpg"
        },
        {
          "text": ": DoorFrame, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Allston, Boston, MA.",
    "localTitle": "Built for Allston’s student crowds and late nights",
    "paragraphs": [
      "Brighton Music Hall brings crowds to Brighton Avenue, and students from nearby campuses fill the restaurants around Harvard Avenue most nights. For a kitchen, that means more hours over the wok, fryer and grill, and more grease moving up the duct.",
      "Many Allston restaurants sit on the ground floor of older brick buildings with apartments above. We ask about roof access, shared walls and closing time before we visit, so the crew arrives with a workable plan."
    ],
    "highlight": "Worth checking for Allston kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Allston falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Allston",
    "streets": [
      {
        "title": "Harvard Avenue",
        "body": "The heart of Allston dining, with small storefront kitchens packed close together."
      },
      {
        "title": "Brighton Avenue",
        "body": "Restaurants, bars and music, with many kitchens serving late."
      },
      {
        "title": "Commonwealth Avenue",
        "body": "Counter service and sit-down restaurants along the Green Line."
      },
      {
        "title": "Cambridge Street",
        "body": "Neighborhood restaurants and takeout on the main route through Allston."
      }
    ],
    "faqTitle": "Questions from Allston kitchens",
    "faq": [
      {
        "title": "Can you clean our hood after a late close?",
        "body": "Off-hours appointments are available, subject to scheduling. Tell us your last order time and when prep starts, and we will look for a window between them."
      },
      {
        "title": "Does tabletop barbecue change our inspection schedule?",
        "body": "It can. Charcoal is a solid fuel, which calls for monthly inspection. Tell us whether your grills use gas, electric or charcoal."
      },
      {
        "title": "There are apartments above us. What do you need to know?",
        "body": "How to reach the roof, who controls access, and any building quiet hours. A property manager’s contact usually settles all three."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Allston kitchen.",
    "coverage": "ZIP codes served: 02134",
    "nearby": [
      {
        "slug": "fenway-kenmore",
        "name": "Fenway-Kenmore"
      },
      {
        "slug": "back-bay",
        "name": "Back Bay"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      },
      {
        "slug": "newton",
        "name": "Newton"
      }
    ]
  },
  "back-bay": {
    "title": "Hood Cleaning & Fire Inspection in Back Bay, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Back Bay, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Back Bay",
    "lead": "Back Bay puts brownstone bistros, hotel kitchens and high-rise dining within a few blocks of each other. Each one moves grease and smoke to the roof in its own way.",
    "image": {
      "src": "/service-areas-images/service-areas/back-bay.jpg",
      "width": 719,
      "height": 539,
      "alt": "Trinity Church in Copley Square, Back Bay, Boston",
      "caption": [
        {
          "text": "Trinity Church in Copley Square, Back Bay, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Trinity_Church%2C_Boston%2C_Massachusetts_LCCN2011630431.jpg"
        },
        {
          "text": ": Carol M. Highsmith, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Back Bay, Boston, MA.",
    "localTitle": "From brownstone bistros to Copley Square hotels",
    "paragraphs": [
      "Copley Square, Trinity Church and the Boston Public Library draw visitors all year, and Newbury Street’s patios fill as soon as the weather turns. Kitchens here have little room for an unplanned closure.",
      "A converted brownstone may have a narrow duct climbing several floors. A hotel may have several hoods on separate fans. We confirm the hood count, duct route and building rules first, then record each system separately."
    ],
    "highlight": "Worth checking for Back Bay kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Back Bay falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Back Bay",
    "streets": [
      {
        "title": "Newbury Street",
        "body": "Cafés and restaurants in converted townhouses, many below street level."
      },
      {
        "title": "Boylston Street",
        "body": "Larger dining rooms, hotels and the Prudential Center."
      },
      {
        "title": "Dartmouth Street",
        "body": "Restaurants serving Copley Square and Back Bay Station."
      },
      {
        "title": "Massachusetts Avenue",
        "body": "Quick-service kitchens near the Berklee and Hynes area."
      }
    ],
    "faqTitle": "Questions from Back Bay kitchens",
    "faq": [
      {
        "title": "Can you work within hotel or property management rules?",
        "body": "Yes. Send us the certificate of insurance, loading dock and roof access requirements with your quote request, so we can review them before we book."
      },
      {
        "title": "Our kitchen is below street level. Can you still reach the duct?",
        "body": "We inspect every section we can safely reach. Any section without proper access is noted in your report, along with what is needed to reach it."
      },
      {
        "title": "Can several hoods be covered in one visit?",
        "body": "Often, yes. Send the number of hoods and fans, and we will tell you whether one visit or a phased schedule makes sense."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Back Bay kitchen.",
    "coverage": "ZIP codes served: 02115, 02116, 02199",
    "nearby": [
      {
        "slug": "bay-village",
        "name": "Bay Village"
      },
      {
        "slug": "fenway-kenmore",
        "name": "Fenway-Kenmore"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "beacon-hill",
        "name": "Beacon Hill"
      }
    ]
  },
  "barnstable": {
    "title": "Hood Cleaning & Fire Inspection in Barnstable, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Barnstable, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Barnstable and Hyannis",
    "lead": "Barnstable is the Cape’s largest town, and Hyannis is its restaurant center. Kitchens that idle in February can be serving nonstop by July.",
    "image": {
      "src": "/service-areas-images/service-areas/barnstable-hyannis.jpg",
      "width": 1062,
      "height": 796,
      "alt": "John F. Kennedy Hyannis Museum on Main Street in Hyannis, Massachusetts",
      "caption": [
        {
          "text": "John F. Kennedy Hyannis Museum on Main Street in Hyannis, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:John_F._Kennedy_Hyannis_Museum%2C_Hyannis_MA.jpg"
        },
        {
          "text": ": John Phelan, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Barnstable and Hyannis, MA.",
    "localTitle": "Ready for summer in all seven villages",
    "paragraphs": [
      "The John F. Kennedy Hyannis Museum stands on Main Street, a short walk from the harbor and the island ferries. Beyond Hyannis, the villages of Barnstable, Centerville, Cotuit, Marstons Mills, Osterville and West Barnstable each have their own dining spots.",
      "Travel time and ferry-season traffic make early booking worthwhile. We suggest grouping nearby locations and finishing inspections in spring, before opening weekends."
    ],
    "highlight": "Worth checking for Barnstable kitchens",
    "highlightRow": 3,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Barnstable",
    "streets": [
      {
        "title": "Main Street, Hyannis",
        "body": "Dozens of restaurants, many with sidewalk seating."
      },
      {
        "title": "Ocean Street and Hyannis Harbor",
        "body": "Seafood and waterfront dining near the ferry docks."
      },
      {
        "title": "Route 132 (Iyannough Road)",
        "body": "Hotels, chains and restaurants near the mall and airport."
      },
      {
        "title": "Osterville and Barnstable Village centers",
        "body": "Smaller dining rooms, taverns and club kitchens."
      }
    ],
    "faqTitle": "Questions from Barnstable kitchens",
    "faq": [
      {
        "title": "Do seasonal restaurants on the Cape need yearly inspection?",
        "body": "At least yearly for seasonal, low-volume cooking. A kitchen that charbroils or fries heavily all summer may need a shorter interval."
      },
      {
        "title": "How early should we book?",
        "body": "Aim for March or April. That leaves time for cleaning, repairs or a return visit before Memorial Day."
      },
      {
        "title": "Do you cover villages outside Hyannis?",
        "body": "Yes, all seven Barnstable villages. Send the full address, since several villages have similar street names."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Barnstable kitchen.",
    "coverage": "ZIP codes served: 02601, 02630, 02632, 02635, 02648, 02655, 02668",
    "nearby": [
      {
        "slug": "plymouth",
        "name": "Plymouth"
      },
      {
        "slug": "new-bedford",
        "name": "New Bedford"
      },
      {
        "slug": "fall-river",
        "name": "Fall River"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      }
    ]
  },
  "bay-village": {
    "title": "Hood Cleaning & Fire Inspection in Bay Village, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Bay Village, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Bay Village",
    "lead": "Bay Village is one of Boston’s smallest neighborhoods, with busy dining rooms at its edges in Park Square and the Theater District. Dinner service here often runs on curtain time.",
    "image": {
      "src": "/service-areas-images/service-areas/bay-village.jpg",
      "width": 1062,
      "height": 796,
      "alt": "Tree-lined brick rowhouses in Bay Village, Boston",
      "caption": [
        {
          "text": "Tree-lined brick rowhouses in Bay Village, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Bay_Village%2C_Boston%2C_MA_-_view_1.JPG"
        },
        {
          "text": ": Daderot, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Bay Village, Boston, MA.",
    "localTitle": "Quiet brick streets beside the Theater District",
    "paragraphs": [
      "Bay Village is known for its small brick rowhouses and gas-lamp character. Step out to Stuart Street or Park Square and the pace changes: pre-theater dinners, hotel guests and late tables after the show.",
      "Close neighbors and narrow streets shape how we work. We agree on parking, noise and roof access ahead of time, and we plan around your performance nights."
    ],
    "highlight": "Worth checking for Bay Village kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Bay Village falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Bay Village",
    "streets": [
      {
        "title": "Stuart Street",
        "body": "Restaurants and hotels linking Bay Village to the Theater District."
      },
      {
        "title": "Park Square",
        "body": "A cluster of larger restaurants beside the Public Garden."
      },
      {
        "title": "Tremont Street",
        "body": "Theater-side dining at the neighborhood’s eastern edge."
      },
      {
        "title": "Columbus Avenue",
        "body": "Restaurants on the way to the South End and Back Bay."
      }
    ],
    "faqTitle": "Questions from Bay Village kitchens",
    "faq": [
      {
        "title": "Can you avoid theater nights?",
        "body": "Yes. Share your busiest performance dates and we will look at mornings, dark nights or other quiet slots."
      },
      {
        "title": "Is there room for your crew on these streets?",
        "body": "Usually, with planning. Tell us about loading areas and parking limits when you ask for a quote."
      },
      {
        "title": "We share a building with a hotel. Who should arrange service?",
        "body": "Your lease normally says who maintains the hood, duct and fan. We can quote for either party and send the record to both if you ask."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Bay Village kitchen.",
    "coverage": "ZIP codes served: 02116",
    "nearby": [
      {
        "slug": "back-bay",
        "name": "Back Bay"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "chinatown",
        "name": "Chinatown"
      },
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      }
    ]
  },
  "beacon-hill": {
    "title": "Hood Cleaning & Fire Inspection in Beacon Hill, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Beacon Hill, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Beacon Hill",
    "lead": "Beacon Hill’s restaurants work inside some of Boston’s most historic buildings. Small kitchens and old walls make a well-kept exhaust system especially important.",
    "image": {
      "src": "/service-areas-images/service-areas/beacon-hill.jpg",
      "width": 1147,
      "height": 717,
      "alt": "Massachusetts State House on Beacon Hill, Boston",
      "caption": [
        {
          "text": "Massachusetts State House on Beacon Hill, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Massachusetts_State_House_Boston_November_2016.jpg"
        },
        {
          "text": ": King of Hearts, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Beacon Hill, Boston, MA.",
    "localTitle": "Careful exhaust work in historic buildings",
    "paragraphs": [
      "The gold-domed State House, Acorn Street’s cobblestones and the gas lamps of Louisburg Square make this one of the most photographed parts of the city. Behind the storefronts are compact kitchens, often with homes directly above.",
      "We cover equipment, contain grease and water, and check how the duct actually runs before starting. Where an older system lacks an access panel, we say so in writing, so you can plan the fix."
    ],
    "highlight": "Worth checking for Beacon Hill kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Beacon Hill falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Beacon Hill",
    "streets": [
      {
        "title": "Charles Street",
        "body": "Cafés and restaurants in 19th-century storefronts."
      },
      {
        "title": "Cambridge Street",
        "body": "Busier restaurants and takeout near Massachusetts General Hospital."
      },
      {
        "title": "Beacon Street",
        "body": "Dining rooms and pubs facing the Public Garden and Boston Common."
      },
      {
        "title": "Bowdoin Street",
        "body": "Lunch counters serving the State House and government offices."
      }
    ],
    "faqTitle": "Questions from Beacon Hill kitchens",
    "faq": [
      {
        "title": "Will cleaning make a mess in a small kitchen?",
        "body": "We cover equipment and use containment to control water and grease. Clearing the cooking line before we arrive helps the work go faster."
      },
      {
        "title": "Our building is historic. Can access panels be added?",
        "body": "That depends on the duct and on any building or city approvals. We identify where access is missing, and a qualified contractor can advise on installation."
      },
      {
        "title": "How often should a small café be inspected?",
        "body": "It depends on what you cook. Low-volume cooking is generally inspected yearly and moderate-volume cooking every six months."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Beacon Hill kitchen.",
    "coverage": "ZIP codes served: 02108, 02114",
    "nearby": [
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "back-bay",
        "name": "Back Bay"
      },
      {
        "slug": "north-end",
        "name": "North End"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      }
    ]
  },
  "beverly": {
    "title": "Hood Cleaning & Fire Inspection in Beverly, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Beverly, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Beverly",
    "lead": "Cabot Street’s restaurants, breweries and cafés keep downtown Beverly lively. We keep their fire safety dates simple.",
    "image": {
      "src": "/service-areas-images/service-areas/beverly.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Cabot Street in downtown Beverly, Massachusetts",
      "caption": [
        {
          "text": "Cabot Street in downtown Beverly, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Beverly%2C_Massachusetts.jpg"
        },
        {
          "text": ": Quintin Soloviev, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Beverly, MA.",
    "localTitle": "Dinner and a show on Cabot Street",
    "paragraphs": [
      "The Cabot theater anchors downtown, and Lynch Park brings families to the water all summer. Restaurants on both main streets fill before and after shows.",
      "Beverly also has hospital, college and senior living kitchens. Those teams get tidy records that are ready for a survey."
    ],
    "highlight": "Worth checking for Beverly kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Beverly",
    "streets": [
      {
        "title": "Cabot Street",
        "body": "The heart of downtown dining, near the theater."
      },
      {
        "title": "Rantoul Street",
        "body": "Newer restaurants and breweries by the train."
      },
      {
        "title": "Rice Street and Beverly Depot",
        "body": "Kitchens around the commuter rail stop."
      },
      {
        "title": "Route 1A and Dodge Street",
        "body": "Family dining and takeout in North Beverly."
      }
    ],
    "faqTitle": "Questions from Beverly kitchens",
    "faq": [
      {
        "title": "Can you follow our facility compliance calendar?",
        "body": "Yes. Share your due dates and we will book ahead of them."
      },
      {
        "title": "Can you work before a show night?",
        "body": "We usually aim for mornings on those days. Tell us the dates."
      },
      {
        "title": "Who keeps the records?",
        "body": "You keep a copy and so do we. State rules call for at least three years for hood records."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Beverly kitchen.",
    "coverage": "ZIP codes served: 01915",
    "nearby": [
      {
        "slug": "salem",
        "name": "Salem"
      },
      {
        "slug": "peabody",
        "name": "Peabody"
      },
      {
        "slug": "lynn",
        "name": "Lynn"
      },
      {
        "slug": "haverhill",
        "name": "Haverhill"
      }
    ]
  },
  "boston-ma": {
    "title": "Hood Cleaning & Fire Inspection in Boston, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Boston, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Boston",
    "lead": "Boston kitchens are busy enough without chasing three vendors. We look after the whole fire safety list and keep the dates in one place.",
    "image": {
      "src": "/service-areas-images/service-areas/boston.jpg",
      "width": 1196,
      "height": 795,
      "alt": "The Old State House in downtown Boston, Massachusetts",
      "caption": [
        {
          "text": "The Old State House in downtown Boston, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Old_State_House%2C_Washington_St%2C_Boston_(493457)_(10773321993).jpg"
        },
        {
          "text": ": Robert Linsdell, "
        },
        {
          "text": "CC BY 2.0",
          "href": "https://creativecommons.org/licenses/by/2.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Boston, MA.",
    "localTitle": "Every neighborhood cooks differently",
    "paragraphs": [
      "The Old State House has stood downtown since 1713, and kitchens now work in buildings of every age around it. Wok lines in Chinatown, ovens in the North End and grills by Fenway each load an exhaust system in their own way.",
      "We start with what you cook, how long you cook and who controls the roof. Then we set the dates and handle the rest."
    ],
    "highlight": "Worth checking for Boston kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Boston adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Neighborhoods we serve in Boston",
    "streets": [
      {
        "title": "North End and Downtown",
        "body": "Compact kitchens, food halls and tall shared shafts."
      },
      {
        "title": "Back Bay, South End and Fenway",
        "body": "Brownstone restaurants, hotels and game-day grills."
      },
      {
        "title": "Chinatown and Seaport",
        "body": "High-heat wok lines and large waterfront dining rooms."
      },
      {
        "title": "Dorchester, Allston and East Boston",
        "body": "Neighborhood kitchens with food from around the world."
      }
    ],
    "faqTitle": "Questions from Boston kitchens",
    "faq": [
      {
        "title": "Do you cover every Boston neighborhood?",
        "body": "Yes. Pick your neighborhood below for local details, or call us with your address."
      },
      {
        "title": "We have locations in several neighborhoods. Can you track them together?",
        "body": "Yes. Each location gets its own dates and records, and you get one view of all of them."
      },
      {
        "title": "Are Boston’s rules different from the rest of the state?",
        "body": "Boston follows the state fire code and adds its own requirements through the Boston Fire Department, such as deficiency reports for hood systems."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Boston kitchen.",
    "coverage": "We serve all Boston ZIP codes.",
    "nearby": [
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "back-bay",
        "name": "Back Bay"
      },
      {
        "slug": "fenway-kenmore",
        "name": "Fenway-Kenmore"
      },
      {
        "slug": "dorchester",
        "name": "Dorchester"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "north-end",
        "name": "North End"
      },
      {
        "slug": "beacon-hill",
        "name": "Beacon Hill"
      },
      {
        "slug": "bay-village",
        "name": "Bay Village"
      },
      {
        "slug": "east-boston",
        "name": "East Boston"
      },
      {
        "slug": "chinatown",
        "name": "Chinatown"
      },
      {
        "slug": "allston",
        "name": "Allston"
      },
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      },
      {
        "slug": "brighton",
        "name": "Brighton"
      },
      {
        "slug": "south-boston",
        "name": "South Boston"
      },
      {
        "slug": "jamaica-plain",
        "name": "Jamaica Plain"
      },
      {
        "slug": "west-end",
        "name": "West End"
      }
    ]
  },
  "braintree": {
    "title": "Hood Cleaning & Fire Inspection in Braintree, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Braintree, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Braintree",
    "lead": "With South Shore Plaza and two highways in town, Braintree restaurants stay full. We keep recurring dates from slipping in busy seasons.",
    "image": {
      "src": "/service-areas-images/service-areas/braintree.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Braintree Town Hall in Braintree, Massachusetts",
      "caption": [
        {
          "text": "Braintree Town Hall in Braintree, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Braintree_Town_Hall%2C_MA.jpg"
        },
        {
          "text": ": John Phelan, "
        },
        {
          "text": "CC BY 3.0",
          "href": "https://creativecommons.org/licenses/by/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Braintree, MA.",
    "localTitle": "The South Shore’s crossroads",
    "paragraphs": [
      "Braintree was home to the Adams family before Quincy became its own town, and its Town Hall still anchors a classic New England center. Today the plaza, hotels and highway corridors drive the dining scene.",
      "Holiday shopping season is not the time for a surprise. We book ahead of it."
    ],
    "highlight": "Worth checking for Braintree kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Braintree",
    "streets": [
      {
        "title": "Granite Street",
        "body": "Restaurants and chains around South Shore Plaza."
      },
      {
        "title": "Washington Street",
        "body": "Pubs, pizza and family dining in the center."
      },
      {
        "title": "Quincy Avenue",
        "body": "Independent kitchens toward Weymouth Landing."
      },
      {
        "title": "Forbes Road and Wood Road",
        "body": "Hotels and business park dining."
      }
    ],
    "faqTitle": "Questions from Braintree kitchens",
    "faq": [
      {
        "title": "Can you set up a standing schedule?",
        "body": "Yes. We match it to your cooking volume and add extinguishers and suppression."
      },
      {
        "title": "Can we avoid November and December?",
        "body": "Usually. We will look at due dates early and move what we can, within code limits."
      },
      {
        "title": "Do you work inside the plaza?",
        "body": "Send us the plaza’s contractor requirements and we will confirm."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Braintree kitchen.",
    "coverage": "ZIP codes served: 02184",
    "nearby": [
      {
        "slug": "quincy",
        "name": "Quincy"
      },
      {
        "slug": "weymouth",
        "name": "Weymouth"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      },
      {
        "slug": "dorchester",
        "name": "Dorchester"
      }
    ]
  },
  "brighton": {
    "title": "Hood Cleaning & Fire Inspection in Brighton, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Brighton, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Brighton",
    "lead": "From Brighton Center pubs to the new restaurants at Boston Landing, Brighton kitchens feed students, families and office crews all day.",
    "image": {
      "src": "/service-areas-images/service-areas/brighton.jpg",
      "width": 1062,
      "height": 796,
      "alt": "Chestnut Hill Reservoir in Brighton, Boston",
      "caption": [
        {
          "text": "Chestnut Hill Reservoir in Brighton, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Chestnut_Hill_Reservoir%2C_Boston.jpg"
        },
        {
          "text": ": Yelm, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Brighton, Boston, MA.",
    "localTitle": "From the Reservoir to Boston Landing",
    "paragraphs": [
      "Chestnut Hill Reservoir is Brighton’s favorite walking loop, and Cleveland Circle’s restaurants sit right beside it. Across the neighborhood, Boston Landing has added large modern kitchens.",
      "Older storefronts and new buildings need different access plans. Tell us which you have, and we will sort out the roof and the timing."
    ],
    "highlight": "Worth checking for Brighton kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Brighton falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Brighton",
    "streets": [
      {
        "title": "Washington Street",
        "body": "Brighton Center’s pubs, cafés and family restaurants."
      },
      {
        "title": "Market Street",
        "body": "Neighborhood kitchens between the Center and the river."
      },
      {
        "title": "Commonwealth Avenue and Cleveland Circle",
        "body": "Quick service and casual dining along the Green Line."
      },
      {
        "title": "Guest Street and Western Avenue",
        "body": "Newer restaurants around Boston Landing."
      }
    ],
    "faqTitle": "Questions from Brighton kitchens",
    "faq": [
      {
        "title": "Can you check our extinguishers at the same visit as the hood?",
        "body": "That is the idea. We line up extinguisher and hood dates wherever the schedule allows, so you deal with fewer visits."
      },
      {
        "title": "Student move-in is our busiest week. Can we skip it?",
        "body": "Yes. Tell us your blackout dates and we will book around them."
      },
      {
        "title": "We just took over the lease. Where do we start?",
        "body": "Send us any old reports and photos of the hood and tags. We will tell you what looks overdue."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Brighton kitchen.",
    "coverage": "ZIP codes served: 02135",
    "nearby": [
      {
        "slug": "allston",
        "name": "Allston"
      },
      {
        "slug": "fenway-kenmore",
        "name": "Fenway-Kenmore"
      },
      {
        "slug": "brookline",
        "name": "Brookline"
      },
      {
        "slug": "newton",
        "name": "Newton"
      }
    ]
  },
  "brockton": {
    "title": "Hood Cleaning & Fire Inspection in Brockton, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Brockton, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Brockton",
    "lead": "Brockton’s Cape Verdean, Haitian, Caribbean and Brazilian restaurants draw diners from across the region. Grills, fryers and long-simmering stovetops keep exhaust systems working hard.",
    "image": {
      "src": "/service-areas-images/service-areas/brockton.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Downtown Brockton, Massachusetts, from above",
      "caption": [
        {
          "text": "Downtown Brockton, Massachusetts, from above. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Brockton%2C_Massachusetts.jpg"
        },
        {
          "text": ": Quintin Soloviev, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Brockton, MA.",
    "localTitle": "Strong flavors in the City of Champions",
    "paragraphs": [
      "Brockton is the hometown of undefeated heavyweight champion Rocky Marciano, and a statue near Brockton High School honors him. The Fuller Craft Museum and D.W. Field Park are the city’s other well-known stops.",
      "Along with family restaurants, Brockton has hospitals, schools and care facilities with large kitchens. We handle single-hood storefronts and multi-line institutional sites, with a record for every visit."
    ],
    "highlight": "Worth checking for Brockton kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Brockton",
    "streets": [
      {
        "title": "Main Street",
        "body": "Cape Verdean, Haitian and Brazilian restaurants from downtown to the south side."
      },
      {
        "title": "Belmont Street",
        "body": "Takeout, family restaurants and chains along Route 123."
      },
      {
        "title": "Centre Street and Crescent Street",
        "body": "Neighborhood kitchens on the city’s east side."
      },
      {
        "title": "Westgate area",
        "body": "Chains and quick-service restaurants near Route 24."
      }
    ],
    "faqTitle": "Questions from Brockton kitchens",
    "faq": [
      {
        "title": "We grill over charcoal and gas. Which schedule applies?",
        "body": "The charcoal line sets the pace for that system: monthly inspection. A separate hood serving only gas equipment is assessed on its own cooking."
      },
      {
        "title": "Can you quote a facility with several kitchens?",
        "body": "Yes. List each kitchen, its hood count and the hours it runs."
      },
      {
        "title": "What should we look for between visits?",
        "body": "Grease dripping from the hood, smoke that lingers, or a fan that sounds different. Call us if you notice any of these."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Brockton kitchen.",
    "coverage": "ZIP codes served: 02301, 02302",
    "nearby": [
      {
        "slug": "quincy",
        "name": "Quincy"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      },
      {
        "slug": "dorchester",
        "name": "Dorchester"
      },
      {
        "slug": "fall-river",
        "name": "Fall River"
      }
    ]
  },
  "brookline": {
    "title": "Hood Cleaning & Fire Inspection in Brookline, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Brookline, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Brookline",
    "lead": "Brookline diners are loyal, and so are the neighbors upstairs. A clean exhaust system keeps both happy.",
    "image": {
      "src": "/service-areas-images/service-areas/brookline.jpg",
      "width": 595,
      "height": 446,
      "alt": "Neon marquee of the Coolidge Corner Theatre in Brookline, Massachusetts",
      "caption": [
        {
          "text": "Neon marquee of the Coolidge Corner Theatre in Brookline, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Coolidge_Corner_Theater_Marquee_2023_01.jpg"
        },
        {
          "text": ": Sean Dudley, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Brookline, MA.",
    "localTitle": "Coolidge Corner and beyond",
    "paragraphs": [
      "The neon of the Coolidge Corner Theatre has lit Harvard Street since 1933. Around it are delis, ramen shops, sushi bars and bakeries, many with apartments overhead.",
      "We check hood, duct and fan as one system, so a small smell or noise problem gets caught early."
    ],
    "highlight": "Worth checking for Brookline kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Brookline",
    "streets": [
      {
        "title": "Harvard Street",
        "body": "Restaurants and bakeries from Coolidge Corner to JFK Crossing."
      },
      {
        "title": "Beacon Street",
        "body": "Washington Square and St. Mary’s dining along the Green Line."
      },
      {
        "title": "Washington Street",
        "body": "Brookline Village’s independent kitchens."
      },
      {
        "title": "Boylston Street (Route 9)",
        "body": "Restaurants and takeout on the main east-west road."
      }
    ],
    "faqTitle": "Questions from Brookline kitchens",
    "faq": [
      {
        "title": "Residents above us complain about smells. Can you help?",
        "body": "An inspection shows whether grease, a tired fan or something else is behind it, and what to do next."
      },
      {
        "title": "Can you quote two Brookline locations together?",
        "body": "Yes. Send both addresses with the hood and extinguisher counts."
      },
      {
        "title": "We are a school kitchen. Do you work in breaks?",
        "body": "Yes. Share the school calendar and we will plan around it."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Brookline kitchen.",
    "coverage": "ZIP codes served: 02445, 02446",
    "nearby": [
      {
        "slug": "brighton",
        "name": "Brighton"
      },
      {
        "slug": "fenway-kenmore",
        "name": "Fenway-Kenmore"
      },
      {
        "slug": "newton",
        "name": "Newton"
      },
      {
        "slug": "jamaica-plain",
        "name": "Jamaica Plain"
      }
    ]
  },
  "burlington": {
    "title": "Hood Cleaning & Fire Inspection in Burlington, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Burlington, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Burlington",
    "lead": "Burlington is packed with full-service restaurants, mall kitchens and office cafeterias. Several hoods, several deadlines, one contact.",
    "image": {
      "src": "/service-areas-images/service-areas/burlington.jpg",
      "width": 1064,
      "height": 796,
      "alt": "Burlington Town Hall in Burlington, Massachusetts",
      "caption": [
        {
          "text": "Burlington Town Hall in Burlington, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Town_Hall%2C_Burlington_MA.jpg"
        },
        {
          "text": ": John Phelan, "
        },
        {
          "text": "CC BY 3.0",
          "href": "https://creativecommons.org/licenses/by/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Burlington, MA.",
    "localTitle": "Route 128’s restaurant hub",
    "paragraphs": [
      "Behind the classic Town Hall and common sits one of the busiest suburban dining scenes in the state. The Burlington Mall, Third Avenue and the office parks bring steady lunch and dinner crowds.",
      "Multi-tenant sites have rules on access and paperwork. We work with property managers so you do not have to relay messages."
    ],
    "highlight": "Worth checking for Burlington kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Burlington",
    "streets": [
      {
        "title": "Middlesex Turnpike",
        "body": "Restaurants and chains beside the mall and offices."
      },
      {
        "title": "Third Avenue",
        "body": "A walkable cluster of full-service dining."
      },
      {
        "title": "Mall Road",
        "body": "Mall kitchens and larger restaurants."
      },
      {
        "title": "Cambridge Street",
        "body": "Independent restaurants near the town common."
      }
    ],
    "faqTitle": "Questions from Burlington kitchens",
    "faq": [
      {
        "title": "Can you manage several hoods in one restaurant?",
        "body": "Yes. Each one is recorded separately, with one summary for you."
      },
      {
        "title": "Our chain has its own forms. Can you use them?",
        "body": "Usually, yes. Send them with your quote request so we can check."
      },
      {
        "title": "Can cafeteria work happen after office hours?",
        "body": "Off-hours visits are available, subject to scheduling and building access."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Burlington kitchen.",
    "coverage": "ZIP codes served: 01803",
    "nearby": [
      {
        "slug": "woburn",
        "name": "Woburn"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "medford",
        "name": "Medford"
      }
    ]
  },
  "cambridge": {
    "title": "Hood Cleaning & Fire Inspection in Cambridge, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Cambridge, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Cambridge",
    "lead": "Cambridge has hundreds of places to eat, spread across a string of lively squares. Independent restaurants, campus dining halls and company cafeterias all depend on clean exhaust systems.",
    "image": {
      "src": "/service-areas-images/service-areas/cambridge.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Harvard Square in Cambridge, Massachusetts",
      "caption": [
        {
          "text": "Harvard Square in Cambridge, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Harvard_Square_in_Cambridge%2C_Massachusetts.jpg"
        },
        {
          "text": ": Wgreaves, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Cambridge, MA.",
    "localTitle": "From Harvard Yard to Kendall Square",
    "paragraphs": [
      "Harvard Yard and MIT’s Great Dome are the city’s best-known landmarks, and both sit beside dense clusters of restaurants. Kendall Square adds corporate cafeterias and newer dining rooms at street level.",
      "Campus and office kitchens often have several hoods and strict access rules. Smaller restaurants may share a duct shaft with other tenants. We note which system was inspected, what we found and anything we could not reach."
    ],
    "highlight": "Worth checking for Cambridge kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Cambridge",
    "streets": [
      {
        "title": "Massachusetts Avenue",
        "body": "The city’s main dining spine, through Central, Harvard and Porter Squares."
      },
      {
        "title": "Brattle and JFK Streets",
        "body": "Harvard Square restaurants that serve students and visitors."
      },
      {
        "title": "Cambridge Street and Hampshire Street",
        "body": "Inman Square and East Cambridge, known for independent kitchens."
      },
      {
        "title": "Main Street and Third Street",
        "body": "Kendall Square dining and workplace cafeterias."
      }
    ],
    "faqTitle": "Questions from Cambridge kitchens",
    "faq": [
      {
        "title": "Can campus kitchens be serviced during academic breaks?",
        "body": "Yes. Send us the academic calendar and hood list early, because breaks fill quickly."
      },
      {
        "title": "We rent space in a larger building. Where do we start?",
        "body": "Check your lease for hood and duct responsibility, then share a property manager’s contact so roof and shaft access can be arranged."
      },
      {
        "title": "Can you document a multi-hood cafeteria?",
        "body": "Yes. Each hood and fan is recorded separately, so facility teams can file the results by system."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Cambridge kitchen.",
    "coverage": "ZIP codes served: 02138, 02139, 02140, 02141, 02142",
    "nearby": [
      {
        "slug": "somerville",
        "name": "Somerville"
      },
      {
        "slug": "allston",
        "name": "Allston"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "beacon-hill",
        "name": "Beacon Hill"
      }
    ]
  },
  "chicopee": {
    "title": "Hood Cleaning & Fire Inspection in Chicopee, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Chicopee, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Chicopee",
    "lead": "Polish kitchens, diners, clubs and chains all share Chicopee. We set each one up with dates it can actually keep.",
    "image": {
      "src": "/service-areas-images/service-areas/chicopee.jpg",
      "width": 529,
      "height": 396,
      "alt": "Chicopee City Hall in Chicopee, Massachusetts",
      "caption": [
        {
          "text": "Chicopee City Hall in Chicopee, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Chicopee_City_Hall.jpg"
        },
        {
          "text": ": Tessier Architects, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Chicopee, MA.",
    "localTitle": "Polish heritage and Memorial Drive",
    "paragraphs": [
      "Chicopee City Hall and its tall clock tower have stood downtown since the 1870s. The city’s Polish heritage lives on in its delis, clubs and love of kielbasa.",
      "Function halls, Westover-area hotels and busy Memorial Drive restaurants all cook on different clocks. We plan for that."
    ],
    "highlight": "Worth checking for Chicopee kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Chicopee",
    "streets": [
      {
        "title": "Memorial Drive",
        "body": "Chains, hotels and family restaurants near the Mass Pike."
      },
      {
        "title": "Chicopee Center",
        "body": "Lunch counters and pubs around Exchange and Center Streets."
      },
      {
        "title": "Broadway",
        "body": "Neighborhood dining in Chicopee Falls."
      },
      {
        "title": "Grattan Street",
        "body": "Delis and takeout in Aldenville."
      }
    ],
    "faqTitle": "Questions from Chicopee kitchens",
    "faq": [
      {
        "title": "Do private clubs need inspections?",
        "body": "If there is a commercial cooking system, generally yes. We can help you confirm with the local fire department."
      },
      {
        "title": "Our hall cooks a few times a month. What is due?",
        "body": "The hood is likely on a yearly schedule. Suppression is every six months and extinguishers are monthly and yearly."
      },
      {
        "title": "Can you serve us along with Springfield?",
        "body": "Yes. We group visits in the area."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Chicopee kitchen.",
    "coverage": "ZIP codes served: 01013, 01020, 01022",
    "nearby": [
      {
        "slug": "springfield",
        "name": "Springfield"
      },
      {
        "slug": "worcester",
        "name": "Worcester"
      },
      {
        "slug": "pittsfield",
        "name": "Pittsfield"
      },
      {
        "slug": "leominster",
        "name": "Leominster"
      }
    ]
  },
  "chinatown": {
    "title": "Hood Cleaning & Fire Inspection in Chinatown, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Chinatown, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Chinatown",
    "lead": "High-heat wok cooking gives Chinatown its flavor. It also sends a heavy load of grease vapor into hoods, ducts and rooftop fans, day after day.",
    "image": {
      "src": "/service-areas-images/service-areas/chinatown.jpg",
      "width": 1196,
      "height": 793,
      "alt": "Chinatown Gate at Beach Street in Boston",
      "caption": [
        {
          "text": "Chinatown Gate at Beach Street in Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Boston_Chinatown_Paifang.jpg"
        },
        {
          "text": ": Ingfbruno, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Chinatown, Boston, MA.",
    "localTitle": "Exhaust care for high-heat wok kitchens",
    "paragraphs": [
      "Past the Chinatown Gate, restaurants, bakeries and barbecue shops line a few tightly packed blocks. Many serve from morning dim sum until late at night, so equipment gets little rest.",
      "Massachusetts treats wok cooking as high volume, which means an inspection every three months. We help you keep that date, check the full run from filters to fan, and leave a record that is easy to find when the fire department asks."
    ],
    "highlight": "Worth checking for Chinatown kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Chinatown falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Chinatown",
    "streets": [
      {
        "title": "Beach Street",
        "body": "Chinatown’s main dining street, starting at the Gate."
      },
      {
        "title": "Harrison Avenue",
        "body": "Restaurants, bakeries and markets side by side."
      },
      {
        "title": "Tyler Street",
        "body": "Long-established dining rooms, many upstairs or below street level."
      },
      {
        "title": "Kneeland Street",
        "body": "Busy corner restaurants near Tufts Medical Center."
      }
    ],
    "faqTitle": "Questions from Chinatown kitchens",
    "faq": [
      {
        "title": "How often does a wok kitchen need a hood inspection?",
        "body": "Every three months. The Massachusetts schedule lists wok cooking as high volume, along with charbroiling and 24-hour kitchens."
      },
      {
        "title": "Does every inspection mean a full cleaning?",
        "body": "No. The inspection measures grease buildup, and the result decides whether cleaning is needed. Busy wok lines often do need it."
      },
      {
        "title": "Is there hood cleaning guidance in Chinese?",
        "body": "Yes. The Massachusetts Department of Fire Services publishes hood cleaning information for restaurant owners in Chinese, as well as English and Portuguese."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Chinatown kitchen.",
    "coverage": "ZIP codes served: 02111",
    "nearby": [
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "bay-village",
        "name": "Bay Village"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      }
    ]
  },
  "dartmouth": {
    "title": "Hood Cleaning & Fire Inspection in Dartmouth, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Dartmouth, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Dartmouth",
    "lead": "Dartmouth has harbor dining in Padanaram, a busy Route 6 and a large university. We keep fire safety simple at all three.",
    "image": {
      "src": "/service-areas-images/service-areas/dartmouth.jpg",
      "width": 1020,
      "height": 676,
      "alt": "Southworth building in Padanaram Village, Dartmouth, Massachusetts",
      "caption": [
        {
          "text": "Southworth building in Padanaram Village, Dartmouth, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:DartmouthMA_Padanaram_SouthworthLibrary.jpg"
        },
        {
          "text": ": Magicpiano, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Dartmouth, MA.",
    "localTitle": "Harbor village, highway and campus",
    "paragraphs": [
      "Padanaram’s stone Southworth building and harbor give Dartmouth its postcard view. Up the road, State Road and Faunce Corner have most of the town’s restaurants.",
      "UMass Dartmouth adds campus dining. We can plan big kitchens over breaks and small ones in a morning."
    ],
    "highlight": "Worth checking for Dartmouth kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Dartmouth",
    "streets": [
      {
        "title": "State Road (Route 6)",
        "body": "Chains, diners and family restaurants near the mall."
      },
      {
        "title": "Faunce Corner Road",
        "body": "Newer restaurants and medical campus dining."
      },
      {
        "title": "Elm and Bridge Streets",
        "body": "Padanaram Village’s harbor restaurants."
      },
      {
        "title": "Old Westport Road",
        "body": "Campus-area kitchens near UMass Dartmouth."
      }
    ],
    "faqTitle": "Questions from Dartmouth kitchens",
    "faq": [
      {
        "title": "Can you service campus kitchens during breaks?",
        "body": "Yes. Send the academic calendar early so we can hold dates."
      },
      {
        "title": "Our harbor restaurant slows in winter. Is that a good time?",
        "body": "It is ideal. You start spring with current tags."
      },
      {
        "title": "Do you cover both 02747 and 02748?",
        "body": "Yes, all of Dartmouth."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Dartmouth kitchen.",
    "coverage": "ZIP codes served: 02747, 02748",
    "nearby": [
      {
        "slug": "new-bedford",
        "name": "New Bedford"
      },
      {
        "slug": "fall-river",
        "name": "Fall River"
      },
      {
        "slug": "taunton",
        "name": "Taunton"
      },
      {
        "slug": "barnstable",
        "name": "Barnstable"
      }
    ]
  },
  "dorchester": {
    "title": "Hood Cleaning & Fire Inspection in Dorchester, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Dorchester, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Dorchester",
    "lead": "Dorchester is Boston’s largest neighborhood, and its food is just as broad: Vietnamese, Caribbean, Cape Verdean, Irish and more. We match service to how each kitchen cooks.",
    "image": {
      "src": "/service-areas-images/service-areas/dorchester.jpg",
      "width": 969,
      "height": 606,
      "alt": "John F. Kennedy Presidential Library in Dorchester, Boston",
      "caption": [
        {
          "text": "John F. Kennedy Presidential Library in Dorchester, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:JFK_library_Stitch_Crop.jpg"
        },
        {
          "text": ": Fcb981, edited by mixpix, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Dorchester, Boston, MA.",
    "localTitle": "One big neighborhood, many kinds of kitchens",
    "paragraphs": [
      "The John F. Kennedy Presidential Library stands on the waterfront at Columbia Point, while Fields Corner anchors Boston’s Little Saigon. Between them are family restaurants, bakeries, pubs, school kitchens and church halls.",
      "A pho kitchen, a jerk grill and a function hall should not be on the same schedule. We ask what you cook, on which fuel and for how many hours, then set your inspection date from there."
    ],
    "highlight": "Worth checking for Dorchester kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Dorchester falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Dorchester",
    "streets": [
      {
        "title": "Dorchester Avenue",
        "body": "The main dining route, from Andrew Square through Fields Corner to Ashmont."
      },
      {
        "title": "Fields Corner",
        "body": "Vietnamese restaurants and bakeries where woks and stockpots run all day."
      },
      {
        "title": "Adams Village",
        "body": "Pubs and neighborhood restaurants around Adams Street and Gallivan Boulevard."
      },
      {
        "title": "Blue Hill Avenue",
        "body": "Caribbean kitchens, takeout and family restaurants."
      }
    ],
    "faqTitle": "Questions from Dorchester kitchens",
    "faq": [
      {
        "title": "We grill jerk chicken over charcoal. How often is inspection required?",
        "body": "Monthly. Charcoal and wood are solid fuels, which have the shortest inspection interval in Massachusetts."
      },
      {
        "title": "Do church and community hall kitchens need inspections?",
        "body": "If the kitchen has a commercial cooking exhaust system, generally yes. Low-volume kitchens such as churches are on a yearly schedule."
      },
      {
        "title": "We have two Dorchester locations. Can you quote both?",
        "body": "Yes. Send both addresses with the hood count for each, and we will quote them together."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Dorchester kitchen.",
    "coverage": "ZIP codes served: 02121, 02122, 02124, 02125",
    "nearby": [
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "quincy",
        "name": "Quincy"
      },
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      },
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      }
    ]
  },
  "downtown-financial-district": {
    "title": "Hood Cleaning & Fire Inspection in Downtown Boston, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Downtown Boston, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Downtown Boston and the Financial District",
    "lead": "Downtown kitchens feed office workers at noon and visitors at night. Many share a building, a shaft or a rooftop with other tenants, so good coordination matters as much as good cleaning.",
    "image": {
      "src": "/service-areas-images/service-areas/downtown-boston.jpg",
      "width": 1043,
      "height": 782,
      "alt": "Quincy Market in Downtown Boston",
      "caption": [
        {
          "text": "Quincy Market in Downtown Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Quincy_Market_(6226181026).jpg"
        },
        {
          "text": ": Tony Hisgett, "
        },
        {
          "text": "CC BY 2.0",
          "href": "https://creativecommons.org/licenses/by/2.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Downtown Boston and the Financial District, MA.",
    "localTitle": "Kitchens beside Faneuil Hall and the Freedom Trail",
    "paragraphs": [
      "Faneuil Hall and Quincy Market are among the busiest food stops in New England, and the Freedom Trail leads visitors past pubs and restaurants all day. A few streets away, Financial District cafeterias turn out hundreds of lunches.",
      "In food halls and towers, the exhaust system often crosses lines of responsibility. We find out who controls the shaft and the fan, arrange access, and label each hood so the record is clear to every party."
    ],
    "highlight": "Worth checking for Downtown Boston kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Downtown Boston and the Financial District falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Downtown Boston",
    "streets": [
      {
        "title": "Faneuil Hall and Quincy Market",
        "body": "Food counters and restaurants with shared building systems."
      },
      {
        "title": "Union Street",
        "body": "Historic taverns steps from the Freedom Trail."
      },
      {
        "title": "Broad Street and State Street",
        "body": "Lunch spots, bars and after-work dining."
      },
      {
        "title": "Washington Street",
        "body": "Quick-service and full-service kitchens around Downtown Crossing."
      }
    ],
    "faqTitle": "Questions from Downtown Boston kitchens",
    "faq": [
      {
        "title": "We are a food hall tenant. Who is responsible for the duct?",
        "body": "Check your lease first. Often the tenant maintains the hood and the landlord maintains shared duct or fans, but it varies. We can record each part separately."
      },
      {
        "title": "Can you service an office cafeteria on a weekend?",
        "body": "Weekend work is available, subject to scheduling. Building security and freight elevator hours are the main things we need to know."
      },
      {
        "title": "What will building management receive?",
        "body": "A dated service record. Before-and-after photos can be included if you ask for them when you book."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Downtown Boston kitchen.",
    "coverage": "ZIP codes served: 02108, 02109, 02110",
    "nearby": [
      {
        "slug": "north-end",
        "name": "North End"
      },
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      },
      {
        "slug": "chinatown",
        "name": "Chinatown"
      },
      {
        "slug": "beacon-hill",
        "name": "Beacon Hill"
      }
    ]
  },
  "east-boston": {
    "title": "Hood Cleaning & Fire Inspection in East Boston, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in East Boston, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in East Boston",
    "lead": "East Boston’s taquerias, pupuserias, pizzerias and bakeries put griddles, fryers and ovens to work from early morning. Regular exhaust care keeps that heat and grease under control.",
    "image": {
      "src": "/service-areas-images/service-areas/east-boston.jpg",
      "width": 1062,
      "height": 796,
      "alt": "Boston skyline seen from Piers Park in East Boston",
      "caption": [
        {
          "text": "Boston skyline seen from Piers Park in East Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Piers_Park_(2).jpg"
        },
        {
          "text": ": Dominic, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in East Boston, MA.",
    "localTitle": "Neighborhood squares with skyline views",
    "paragraphs": [
      "Piers Park has one of the best views of the Boston skyline, and Logan Airport brings travelers and shift workers through at every hour. Around the squares, family-run kitchens serve food from Central and South America, Italy and beyond.",
      "Many of these kitchens open early and close late. We look for a service window that fits a two-shift day, explain what we find in plain terms, and leave a dated record on site."
    ],
    "highlight": "Worth checking for East Boston kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "East Boston falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in East Boston",
    "streets": [
      {
        "title": "Maverick Square",
        "body": "Restaurants and takeout beside the Blue Line station."
      },
      {
        "title": "Meridian Street",
        "body": "A steady run of Latin American kitchens leading to Central Square."
      },
      {
        "title": "Bennington Street",
        "body": "Neighborhood restaurants through Day Square toward Orient Heights."
      },
      {
        "title": "Waterfront and Marginal Street",
        "body": "Newer dining rooms facing the harbor and downtown."
      }
    ],
    "faqTitle": "Questions from East Boston kitchens",
    "faq": [
      {
        "title": "We open for breakfast and close late. When would you come?",
        "body": "We look for the quietest gap in your week. Tell us your hours for each day, including any slow or closed day."
      },
      {
        "title": "Do flat-top griddles and fryers count as high volume?",
        "body": "It depends on hours and output. Charbroiling, wok cooking and 24-hour kitchens are listed as high volume, while many other kitchens fall under moderate volume."
      },
      {
        "title": "Do you clean the rooftop fan as well?",
        "body": "Yes. The hood, filters, grease duct and exhaust fan are parts of one system, and we check them together."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your East Boston kitchen.",
    "coverage": "ZIP codes served: 02128",
    "nearby": [
      {
        "slug": "north-end",
        "name": "North End"
      },
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      },
      {
        "slug": "somerville",
        "name": "Somerville"
      }
    ]
  },
  "everett": {
    "title": "Hood Cleaning & Fire Inspection in Everett, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Everett, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Everett",
    "lead": "Brazilian grills, Haitian kitchens, taquerias and brewery pubs keep Everett cooking. We keep the paperwork current.",
    "image": {
      "src": "/service-areas-images/service-areas/everett.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Encore Boston Harbor and the riverwalk in Everett, Massachusetts",
      "caption": [
        {
          "text": "Encore Boston Harbor and the riverwalk in Everett, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Encore_Boston_Harbor_September_2024_from_Riverwalk.jpg"
        },
        {
          "text": ": 4300streetcar, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Everett, MA.",
    "localTitle": "A small city with a big appetite",
    "paragraphs": [
      "Encore Boston Harbor changed the Mystic River waterfront, and Everett’s restaurants have been growing with it. Along Broadway, family-run kitchens serve food from Brazil, Haiti, El Salvador and Italy.",
      "Grills and long hours build grease quickly. We keep an eye on it and give you a clear next date."
    ],
    "highlight": "Worth checking for Everett kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Everett",
    "streets": [
      {
        "title": "Broadway",
        "body": "The city’s main street, with grills, bakeries and hotel dining."
      },
      {
        "title": "Main Street",
        "body": "Neighborhood restaurants and takeout."
      },
      {
        "title": "Ferry Street",
        "body": "Latin American and Caribbean kitchens."
      },
      {
        "title": "Revere Beach Parkway",
        "body": "Quick service and larger restaurants."
      }
    ],
    "faqTitle": "Questions from Everett kitchens",
    "faq": [
      {
        "title": "We run a rodízio grill. What should we expect?",
        "body": "Charcoal means monthly hood inspection. Gas charbroiling is high volume, so every three months."
      },
      {
        "title": "Can you explain the findings in simple terms?",
        "body": "Always. We point out what is fine, what is due and what needs another trade."
      },
      {
        "title": "Do breweries with food need this too?",
        "body": "If you cook under a commercial hood, yes. Extinguishers need checks either way."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Everett kitchen.",
    "coverage": "ZIP codes served: 02149",
    "nearby": [
      {
        "slug": "malden",
        "name": "Malden"
      },
      {
        "slug": "medford",
        "name": "Medford"
      },
      {
        "slug": "somerville",
        "name": "Somerville"
      },
      {
        "slug": "revere",
        "name": "Revere"
      }
    ]
  },
  "fall-river": {
    "title": "Hood Cleaning & Fire Inspection in Fall River, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Fall River, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Fall River",
    "lead": "Fall River’s Portuguese kitchens are among the best known in New England. Charcoal chicken, chouriço and fresh seafood taste great, and they put real demands on a hood.",
    "image": {
      "src": "/service-areas-images/service-areas/fall-river.jpg",
      "width": 1062,
      "height": 796,
      "alt": "Braga Bridge and Battleship Cove in Fall River, Massachusetts",
      "caption": [
        {
          "text": "Braga Bridge and Battleship Cove in Fall River, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Braga_Bridge_from_Somerset%2C_October_2020.JPG"
        },
        {
          "text": ": Pi.1415926535, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Fall River, MA.",
    "localTitle": "Portuguese cooking near Battleship Cove",
    "paragraphs": [
      "The USS Massachusetts rests at Battleship Cove, below the Braga Bridge. Up the hill, Columbia Street is the heart of the city’s historic Portuguese neighborhood, with restaurants, bakeries and cafés.",
      "Charcoal and open-flame grilling carry a higher fire risk and need the closest attention. We ask about every fuel you use, then check that your inspection schedule matches it."
    ],
    "highlight": "Worth checking for Fall River kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Fall River",
    "streets": [
      {
        "title": "Columbia Street",
        "body": "Portuguese restaurants and bakeries in the city’s historic Portuguese quarter."
      },
      {
        "title": "South Main Street",
        "body": "Long-running lunch counters, bakeries and family restaurants."
      },
      {
        "title": "Pleasant Street",
        "body": "Neighborhood kitchens and takeout in the Flint."
      },
      {
        "title": "Water Street and Davol Street",
        "body": "Waterfront dining near Battleship Cove and the Taunton River."
      }
    ],
    "faqTitle": "Questions from Fall River kitchens",
    "faq": [
      {
        "title": "We cook chicken over charcoal. How often is inspection needed?",
        "body": "Monthly. Charcoal is a solid fuel, and Massachusetts sets a monthly inspection for solid fuel cooking."
      },
      {
        "title": "Is there hood guidance in Portuguese?",
        "body": "Yes. The Massachusetts Department of Fire Services publishes hood cleaning information for restaurant owners in Portuguese."
      },
      {
        "title": "Do social clubs and feast halls need inspections?",
        "body": "If they have a commercial cooking exhaust system, generally yes. Occasional use may fall under the yearly schedule. Confirm with the local fire department."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Fall River kitchen.",
    "coverage": "ZIP codes served: 02720, 02721, 02723, 02724",
    "nearby": [
      {
        "slug": "new-bedford",
        "name": "New Bedford"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      },
      {
        "slug": "barnstable",
        "name": "Barnstable"
      }
    ]
  },
  "falmouth": {
    "title": "Hood Cleaning & Fire Inspection in Falmouth, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Falmouth, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Falmouth",
    "lead": "Falmouth summers move fast. Get your hood, extinguishers and suppression system checked in spring, and cook through August without worry.",
    "image": {
      "src": "/service-areas-images/service-areas/falmouth.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Nobska Light in Woods Hole, Falmouth, Massachusetts",
      "caption": [
        {
          "text": "Nobska Light in Woods Hole, Falmouth, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Nobska_Light.JPG"
        },
        {
          "text": ": Ktr101, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Falmouth, MA.",
    "localTitle": "From Main Street to Nobska Light",
    "paragraphs": [
      "Nobska Light watches over Vineyard Sound, and the Falmouth Road Race fills the town every August. Restaurants on Main Street and by the ferry in Woods Hole feel it first.",
      "Seasonal kitchens still have yearly, six-month and monthly dates. We line them up with your opening day."
    ],
    "highlight": "Worth checking for Falmouth kitchens",
    "highlightRow": 3,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Falmouth",
    "streets": [
      {
        "title": "Main Street",
        "body": "Downtown restaurants, pubs and bakeries."
      },
      {
        "title": "Water Street, Woods Hole",
        "body": "Waterfront dining by the ferry and science labs."
      },
      {
        "title": "Falmouth Heights",
        "body": "Beachside kitchens on Grand Avenue."
      },
      {
        "title": "Route 28 through Teaticket and East Falmouth",
        "body": "Family dining and takeout."
      }
    ],
    "faqTitle": "Questions from Falmouth kitchens",
    "faq": [
      {
        "title": "We close for the winter. What still applies?",
        "body": "Seasonal, low-volume hoods are generally inspected yearly. Suppression and extinguishers should be current before you reopen."
      },
      {
        "title": "How early should we book?",
        "body": "March or April. Spring dates on the Cape fill up."
      },
      {
        "title": "Can you group us with our Hyannis location?",
        "body": "Yes. Grouping Cape visits helps everyone."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Falmouth kitchen.",
    "coverage": "ZIP codes served: 02536, 02540, 02543, 02556",
    "nearby": [
      {
        "slug": "barnstable",
        "name": "Barnstable"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      },
      {
        "slug": "new-bedford",
        "name": "New Bedford"
      },
      {
        "slug": "dartmouth",
        "name": "Dartmouth"
      }
    ]
  },
  "fenway-kenmore": {
    "title": "Hood Cleaning & Fire Inspection in Fenway-Kenmore, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Fenway-Kenmore, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Fenway-Kenmore",
    "lead": "On game days, Fenway kitchens can go from quiet to full in minutes. Grills and fryers run flat out, and the exhaust system has to keep up.",
    "image": {
      "src": "/service-areas-images/service-areas/fenway-kenmore.jpg",
      "width": 1000,
      "height": 625,
      "alt": "Kenmore Square and the Citgo sign in Boston",
      "caption": [
        {
          "text": "Kenmore Square and the Citgo sign in Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Kenmore.jpg"
        },
        {
          "text": ": Henry Han, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Fenway-Kenmore, Boston, MA.",
    "localTitle": "Game-day kitchens around Fenway Park",
    "paragraphs": [
      "Fenway Park opened in 1912 and still sets the rhythm of the neighborhood. Add concerts, the Museum of Fine Arts and thousands of students, and restaurants here see sharp swings in volume through the year.",
      "We suggest an inspection before the baseball season and another check once the busiest stretch has passed. Send us your event calendar and we will book around home games."
    ],
    "highlight": "Worth checking for Fenway-Kenmore kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Fenway-Kenmore falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Fenway-Kenmore",
    "streets": [
      {
        "title": "Boylston Street",
        "body": "Large restaurants, bars and food halls in newer buildings."
      },
      {
        "title": "Lansdowne Street",
        "body": "Clubs, bars and grills right behind the Green Monster."
      },
      {
        "title": "Peterborough Street",
        "body": "A compact row of small restaurants known for global food."
      },
      {
        "title": "Brookline Avenue and Kenmore Square",
        "body": "Pre-game dining, hotels and quick service."
      }
    ],
    "faqTitle": "Questions from Fenway-Kenmore kitchens",
    "faq": [
      {
        "title": "When should a Fenway restaurant schedule service?",
        "body": "Late winter is a good time to prepare for the season. High-volume kitchens need inspection every three months, so plan mid-season dates as well."
      },
      {
        "title": "Can you work around home games and concerts?",
        "body": "Yes. Share your calendar and we will avoid event days wherever we can."
      },
      {
        "title": "We only charbroil on game days. Does that matter?",
        "body": "Yes. Tell us how often you use the charbroiler, because charbroiling is listed as a high-volume operation."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Fenway-Kenmore kitchen.",
    "coverage": "ZIP codes served: 02115, 02215",
    "nearby": [
      {
        "slug": "back-bay",
        "name": "Back Bay"
      },
      {
        "slug": "allston",
        "name": "Allston"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      }
    ]
  },
  "framingham": {
    "title": "Hood Cleaning & Fire Inspection in Framingham, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Framingham, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Framingham",
    "lead": "Downtown Framingham is known for Brazilian grills and bakeries, while Route 9 is lined with national names. Both need steady exhaust care.",
    "image": {
      "src": "/service-areas-images/service-areas/framingham.jpg",
      "width": 1064,
      "height": 796,
      "alt": "Framingham Memorial Building in downtown Framingham, Massachusetts",
      "caption": [
        {
          "text": "Framingham Memorial Building in downtown Framingham, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Framingham_Memorial_-_Framingham%2C_MA_-DSC00228.JPG"
        },
        {
          "text": ": Daderot, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Framingham, MA.",
    "localTitle": "Brazilian grills and Route 9 regulars",
    "paragraphs": [
      "The columned Memorial Building stands at the center of downtown, a few steps from churrascarias, bakeries and Central American kitchens. Route 9 adds chains, hotels and plazas.",
      "Charcoal is a solid fuel, so it changes your hood schedule. Tell us every fuel you use and we will get it right."
    ],
    "highlight": "Worth checking for Framingham kitchens",
    "highlightRow": 0,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Framingham",
    "streets": [
      {
        "title": "Concord Street",
        "body": "Downtown’s Brazilian and Latin American restaurants."
      },
      {
        "title": "Worcester Road (Route 9)",
        "body": "Chains, hotels and shopping center kitchens."
      },
      {
        "title": "Union Avenue",
        "body": "Bakeries, takeout and hospital-area dining."
      },
      {
        "title": "Waverly Street",
        "body": "Neighborhood restaurants near the train."
      }
    ],
    "faqTitle": "Questions from Framingham kitchens",
    "faq": [
      {
        "title": "We cook over charcoal. How often is inspection due?",
        "body": "Monthly for the hood system above it."
      },
      {
        "title": "Can you help our staff understand the tags?",
        "body": "Yes. We show your manager what each tag means and when it expires."
      },
      {
        "title": "Is there hood information in Portuguese?",
        "body": "Yes. The Massachusetts Department of Fire Services publishes a guide in Portuguese."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Framingham kitchen.",
    "coverage": "ZIP codes served: 01701, 01702",
    "nearby": [
      {
        "slug": "natick",
        "name": "Natick"
      },
      {
        "slug": "marlborough",
        "name": "Marlborough"
      },
      {
        "slug": "newton",
        "name": "Newton"
      },
      {
        "slug": "worcester",
        "name": "Worcester"
      }
    ]
  },
  "haverhill": {
    "title": "Hood Cleaning & Fire Inspection in Haverhill, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Haverhill, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Haverhill",
    "lead": "Haverhill’s riverfront has become a real dining destination. We help those kitchens stay ready for inspection.",
    "image": {
      "src": "/service-areas-images/service-areas/haverhill.jpg",
      "width": 1195,
      "height": 796,
      "alt": "Downtown Haverhill and the Merrimack River in Massachusetts",
      "caption": [
        {
          "text": "Downtown Haverhill and the Merrimack River in Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Haverhill%2C_Massachusetts_(cropped).jpg"
        },
        {
          "text": ": Quintin Soloviev, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Haverhill, MA.",
    "localTitle": "Restaurants in the old shoe district",
    "paragraphs": [
      "Brick factories that once made shoes for the country now line Washington Street with restaurants and bars. The Merrimack River runs right behind them.",
      "Homes above and river behind mean careful planning for roof access and water. We work that out before the day."
    ],
    "highlight": "Worth checking for Haverhill kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Haverhill",
    "streets": [
      {
        "title": "Washington Street",
        "body": "The city’s restaurant row in the historic shoe district."
      },
      {
        "title": "Merrimack Street",
        "body": "Downtown dining and new riverfront buildings."
      },
      {
        "title": "Main Street (Route 125)",
        "body": "Family restaurants and takeout north of downtown."
      },
      {
        "title": "River Street",
        "body": "Quick service and chains near I-495."
      }
    ],
    "faqTitle": "Questions from Haverhill kitchens",
    "faq": [
      {
        "title": "What should staff watch for between visits?",
        "body": "Grease drips, lingering smoke, a noisy fan or a gauge out of the green on an extinguisher. Call if you see any."
      },
      {
        "title": "Can you plan around patio season?",
        "body": "Yes. Spring visits work well for riverfront kitchens."
      },
      {
        "title": "How do we know when we are due?",
        "body": "We keep the tracker and tell you what is coming up."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Haverhill kitchen.",
    "coverage": "ZIP codes served: 01830, 01832, 01835",
    "nearby": [
      {
        "slug": "methuen",
        "name": "Methuen"
      },
      {
        "slug": "lawrence",
        "name": "Lawrence"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "beverly",
        "name": "Beverly"
      }
    ]
  },
  "jamaica-plain": {
    "title": "Hood Cleaning & Fire Inspection in Jamaica Plain, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Jamaica Plain, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Jamaica Plain",
    "lead": "JP’s independent restaurants do a lot with small teams. We take fire safety scheduling off the manager’s list.",
    "image": {
      "src": "/service-areas-images/service-areas/jamaica-plain.jpg",
      "width": 761,
      "height": 540,
      "alt": "Jamaica Pond in Jamaica Plain, Boston",
      "caption": [
        {
          "text": "Jamaica Pond in Jamaica Plain, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Jamaica-pond-3.jpg"
        },
        {
          "text": ": Bikeable, "
        },
        {
          "text": "CC BY-SA 2.5",
          "href": "https://creativecommons.org/licenses/by-sa/2.5/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Jamaica Plain, Boston, MA.",
    "localTitle": "Independent kitchens by the Pond",
    "paragraphs": [
      "Jamaica Pond and the Arnold Arboretum bring people out in every season, and Centre Street feeds them. Cuban, Dominican, Irish and vegetarian kitchens sit within a few blocks.",
      "Small storefronts often have one hood, one fan and no spare space. We protect prep areas and keep visits short."
    ],
    "highlight": "Worth checking for Jamaica Plain kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "Jamaica Plain falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in Jamaica Plain",
    "streets": [
      {
        "title": "Centre Street",
        "body": "JP’s main dining street, from Hyde Square to the Monument."
      },
      {
        "title": "South Street",
        "body": "Cafés and neighborhood restaurants near Forest Hills."
      },
      {
        "title": "Washington Street",
        "body": "Breweries, takeout and kitchens along the Egleston side."
      },
      {
        "title": "Hyde and Jackson Squares",
        "body": "Latin American restaurants and bakeries."
      }
    ],
    "faqTitle": "Questions from Jamaica Plain kitchens",
    "faq": [
      {
        "title": "We have one small hood. Is a package worth it?",
        "body": "Often, yes. You still have extinguisher and suppression dates to meet, and one contact is simpler than three."
      },
      {
        "title": "Do you explain what you find?",
        "body": "Yes. You get plain-language notes and photos where they help, not just a sticker."
      },
      {
        "title": "Can staff do the monthly extinguisher check?",
        "body": "Yes, a trained staff member can do a quick monthly look. If you would rather not think about it, add it to your plan."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Jamaica Plain kitchen.",
    "coverage": "ZIP codes served: 02130",
    "nearby": [
      {
        "slug": "brookline",
        "name": "Brookline"
      },
      {
        "slug": "dorchester",
        "name": "Dorchester"
      },
      {
        "slug": "fenway-kenmore",
        "name": "Fenway-Kenmore"
      },
      {
        "slug": "south-end",
        "name": "South End"
      }
    ]
  },
  "lawrence": {
    "title": "Hood Cleaning & Fire Inspection in Lawrence, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Lawrence, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Lawrence",
    "lead": "Lawrence is one of New England’s great cities for Dominican food. Frying, grilling and slow roasting all day calls for steady care.",
    "image": {
      "src": "/service-areas-images/service-areas/lawrence.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Downtown Lawrence and its historic mills in Massachusetts",
      "caption": [
        {
          "text": "Downtown Lawrence and its historic mills in Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Lawrence%2C_Massachusetts.jpg"
        },
        {
          "text": ": Quintin Soloviev, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Lawrence, MA.",
    "localTitle": "Mill City cooking with Caribbean roots",
    "paragraphs": [
      "Huge brick mills and the Ayer Mill clock tower still define the skyline. Below them, Dominican, Puerto Rican and Central American kitchens keep Essex Street and Broadway moving.",
      "We explain results clearly, leave a dated record and note your next visit before we go."
    ],
    "highlight": "Worth checking for Lawrence kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Lawrence",
    "streets": [
      {
        "title": "Essex Street",
        "body": "Downtown’s restaurants, bakeries and lunch counters."
      },
      {
        "title": "Broadway",
        "body": "Takeout, grills and markets on the north side."
      },
      {
        "title": "South Union Street",
        "body": "South Lawrence’s family restaurants."
      },
      {
        "title": "Common Street and Jackson Street",
        "body": "Neighborhood kitchens near Campagnone Common."
      }
    ],
    "faqTitle": "Questions from Lawrence kitchens",
    "faq": [
      {
        "title": "We fry all day. How often should the hood be inspected?",
        "body": "It depends on your hours and equipment. Heavy, all-day cooking may be high volume, which means every three months."
      },
      {
        "title": "How do we know if we need cleaning or only inspection?",
        "body": "The inspection decides. If grease is over the limit, the system must be cleaned."
      },
      {
        "title": "We do not have old records. Is that a problem?",
        "body": "We can start fresh. The first visit becomes the base for your new file."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Lawrence kitchen.",
    "coverage": "ZIP codes served: 01840, 01841, 01843",
    "nearby": [
      {
        "slug": "methuen",
        "name": "Methuen"
      },
      {
        "slug": "haverhill",
        "name": "Haverhill"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "lynn",
        "name": "Lynn"
      }
    ]
  },
  "leominster": {
    "title": "Hood Cleaning & Fire Inspection in Leominster, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Leominster, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Leominster",
    "lead": "Leominster’s restaurants cluster downtown and near the highways. We make the trip worthwhile by covering everything in one plan.",
    "image": {
      "src": "/service-areas-images/service-areas/leominster.jpg",
      "width": 1196,
      "height": 795,
      "alt": "Aerial view of downtown Leominster, Massachusetts",
      "caption": [
        {
          "text": "Aerial view of downtown Leominster, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Aerial_downtown_Leominster_MA_2.JPG"
        },
        {
          "text": ": Nick Allen, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Leominster, MA.",
    "localTitle": "Kitchens in the Pioneer Plastics City",
    "paragraphs": [
      "Birthplace of Johnny Appleseed and of the plastic pink flamingo, Leominster has a sense of fun. Monument Square is the center, with Italian, Latin American and French-Canadian roots in its food.",
      "We group visits in the area, so flexible dates help us help you."
    ],
    "highlight": "Worth checking for Leominster kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Leominster",
    "streets": [
      {
        "title": "Main Street and Monument Square",
        "body": "Downtown restaurants and pubs."
      },
      {
        "title": "Merriam Avenue",
        "body": "Family dining and takeout toward Fitchburg."
      },
      {
        "title": "Commercial Road",
        "body": "Chains and mall-area kitchens."
      },
      {
        "title": "Central Street and Lancaster Street",
        "body": "Neighborhood restaurants south of downtown."
      }
    ],
    "faqTitle": "Questions from Leominster kitchens",
    "faq": [
      {
        "title": "Do you travel to Leominster for one restaurant?",
        "body": "Yes, subject to scheduling. Flexible dates make it easier."
      },
      {
        "title": "Can you include our Fitchburg location?",
        "body": "Yes. Send both addresses and we will quote them together."
      },
      {
        "title": "Can we start with extinguishers only?",
        "body": "Yes. Start with what is due, and we will add the rest when it makes sense."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Leominster kitchen.",
    "coverage": "ZIP codes served: 01453",
    "nearby": [
      {
        "slug": "worcester",
        "name": "Worcester"
      },
      {
        "slug": "marlborough",
        "name": "Marlborough"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "burlington",
        "name": "Burlington"
      }
    ]
  },
  "lowell": {
    "title": "Hood Cleaning & Fire Inspection in Lowell, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Lowell, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Lowell",
    "lead": "Lowell’s food ranges from Cambodian and Vietnamese to Greek, Portuguese and classic diners. Woks, broilers and fryers all leave their mark on an exhaust system.",
    "image": {
      "src": "/service-areas-images/service-areas/lowell.jpg",
      "width": 1020,
      "height": 764,
      "alt": "Boott Cotton Mills in Lowell, Massachusetts",
      "caption": [
        {
          "text": "Boott Cotton Mills in Lowell, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Boott_mill_rooftop_view.jpg"
        },
        {
          "text": ": Jlpapple, "
        },
        {
          "text": "CC BY 3.0",
          "href": "https://creativecommons.org/licenses/by/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Lowell, MA.",
    "localTitle": "Mill City kitchens beside the canals",
    "paragraphs": [
      "Lowell National Historical Park and the Boott Cotton Mills tell the story of the city that helped launch American industry. Many restaurants now work inside those same brick blocks, and the Lowell Folk Festival fills downtown each summer.",
      "Converted mill buildings can have long or unusual duct routes. We trace the run before we quote, so there are fewer surprises about access, time or cost."
    ],
    "highlight": "Worth checking for Lowell kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Lowell",
    "streets": [
      {
        "title": "Merrimack Street",
        "body": "Downtown’s main dining street, with Asian, Latin American and casual kitchens."
      },
      {
        "title": "Market Street",
        "body": "Restaurants in the historic district, with a long Greek tradition."
      },
      {
        "title": "Middle and Palmer Streets",
        "body": "Pubs and dining rooms on downtown’s cobblestone blocks."
      },
      {
        "title": "Middlesex Street and Cambodia Town",
        "body": "Khmer and Southeast Asian restaurants and markets."
      }
    ],
    "faqTitle": "Questions from Lowell kitchens",
    "faq": [
      {
        "title": "Our restaurant is in an old mill. Can you find the duct route?",
        "body": "We trace what is accessible and compare it with any drawings you have. Hidden or blocked sections are listed in the report."
      },
      {
        "title": "How often should a Cambodian or Vietnamese kitchen be inspected?",
        "body": "If you cook on woks, every three months. Other kitchens depend on fuel, cooking type and volume."
      },
      {
        "title": "Should we schedule before the Folk Festival?",
        "body": "Late spring works well. It gets the inspection done before the summer crowds and leaves time to act on the results."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Lowell kitchen.",
    "coverage": "ZIP codes served: 01850, 01851, 01852, 01854",
    "nearby": [
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "somerville",
        "name": "Somerville"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      },
      {
        "slug": "worcester",
        "name": "Worcester"
      }
    ]
  },
  "lynn": {
    "title": "Hood Cleaning & Fire Inspection in Lynn, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Lynn, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Lynn",
    "lead": "Lynn cooks food from dozens of countries, often in older buildings with tricky ducts. We are patient with both.",
    "image": {
      "src": "/service-areas-images/service-areas/lynn.jpg",
      "width": 1123,
      "height": 796,
      "alt": "Central Square clock in downtown Lynn, Massachusetts",
      "caption": [
        {
          "text": "Central Square clock in downtown Lynn, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Lynn_Central_Square.jpg"
        },
        {
          "text": ": Marc N. Belanger, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Lynn, MA.",
    "localTitle": "Global kitchens around Central Square",
    "paragraphs": [
      "The Central Square clock marks a downtown full of murals, music and restaurants. Dominican, Guatemalan, Cambodian and Greek kitchens share the surrounding blocks.",
      "Older exhaust systems may be short on access panels. If we cannot reach a section, we tell you where it is and what would fix it."
    ],
    "highlight": "Worth checking for Lynn kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Lynn",
    "streets": [
      {
        "title": "Union Street",
        "body": "Latin American restaurants, bakeries and markets."
      },
      {
        "title": "Munroe Street and Central Square",
        "body": "Downtown dining beside the train station."
      },
      {
        "title": "Western Avenue",
        "body": "Family restaurants and takeout across the city."
      },
      {
        "title": "The Lynnway",
        "body": "Larger restaurants and quick service by the shore."
      }
    ],
    "faqTitle": "Questions from Lynn kitchens",
    "faq": [
      {
        "title": "What if part of our duct cannot be reached?",
        "body": "It goes in the report, with the access needed. You will know exactly what to ask a contractor for."
      },
      {
        "title": "Can you talk with the building owner?",
        "body": "Yes. Give us their contact and we will arrange roof access directly."
      },
      {
        "title": "We missed a few dates. Will you judge us?",
        "body": "No. We will check what is overdue, put it in order and get you current."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Lynn kitchen.",
    "coverage": "ZIP codes served: 01901, 01902, 01904, 01905",
    "nearby": [
      {
        "slug": "salem",
        "name": "Salem"
      },
      {
        "slug": "peabody",
        "name": "Peabody"
      },
      {
        "slug": "revere",
        "name": "Revere"
      },
      {
        "slug": "beverly",
        "name": "Beverly"
      }
    ]
  },
  "malden": {
    "title": "Hood Cleaning & Fire Inspection in Malden, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Malden, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Malden",
    "lead": "Malden is a favorite for Chinese, Vietnamese and Malaysian food. Hot woks need steady exhaust care, and we make it easy.",
    "image": {
      "src": "/service-areas-images/service-areas/malden.jpg",
      "width": 1064,
      "height": 796,
      "alt": "Converse Memorial Library in Malden, Massachusetts",
      "caption": [
        {
          "text": "Converse Memorial Library in Malden, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Converse_Memorial_Library_(Malden%2C_MA)_-_angle_view.JPG"
        },
        {
          "text": ": Daderot, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Malden, MA.",
    "localTitle": "Big flavors around Malden Center",
    "paragraphs": [
      "H. H. Richardson’s Converse Memorial Library is a landmark of American architecture. A few steps away, Malden Center has grown into one of the area’s best stops for Asian cooking.",
      "Wok kitchens fall under the state’s quarterly schedule. We watch that date so you can watch the pass."
    ],
    "highlight": "Worth checking for Malden kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Malden",
    "streets": [
      {
        "title": "Pleasant Street",
        "body": "The main dining street beside the Orange Line."
      },
      {
        "title": "Exchange Street",
        "body": "Restaurants, bars and entertainment downtown."
      },
      {
        "title": "Main Street",
        "body": "Bakeries, takeout and family kitchens."
      },
      {
        "title": "Broadway (Route 99)",
        "body": "Larger restaurants and quick service."
      }
    ],
    "faqTitle": "Questions from Malden kitchens",
    "faq": [
      {
        "title": "Do wok kitchens need inspection every three months?",
        "body": "Yes. Massachusetts lists wok cooking as high volume."
      },
      {
        "title": "Is there hood cleaning information in Chinese?",
        "body": "Yes. The state Department of Fire Services publishes it for restaurant owners."
      },
      {
        "title": "Can one person at our restaurant get all the reports?",
        "body": "Yes. Give us one contact and we will send everything there."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Malden kitchen.",
    "coverage": "ZIP codes served: 02148",
    "nearby": [
      {
        "slug": "medford",
        "name": "Medford"
      },
      {
        "slug": "everett",
        "name": "Everett"
      },
      {
        "slug": "revere",
        "name": "Revere"
      },
      {
        "slug": "somerville",
        "name": "Somerville"
      }
    ]
  },
  "marlborough": {
    "title": "Hood Cleaning & Fire Inspection in Marlborough, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Marlborough, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Marlborough",
    "lead": "Hotels, tech campuses and a revived Main Street keep Marlborough’s kitchens busy seven days a week.",
    "image": {
      "src": "/service-areas-images/service-areas/marlborough.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Main Street and City Hall in Marlborough, Massachusetts",
      "caption": [
        {
          "text": "Main Street and City Hall in Marlborough, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Main_St_looking_east%2C_Marlborough_MA.jpg"
        },
        {
          "text": ": John Phelan, "
        },
        {
          "text": "CC BY 3.0",
          "href": "https://creativecommons.org/licenses/by/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Marlborough, MA.",
    "localTitle": "Main Street meets I-495",
    "paragraphs": [
      "City Hall’s clock tower looks down a Main Street with new restaurants and breweries. Out by the highway, hotels and corporate cafeterias cook for a different crowd.",
      "We match visits to each one: early for hotels, evenings for cafeterias, slow days for Main Street."
    ],
    "highlight": "Worth checking for Marlborough kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Marlborough",
    "streets": [
      {
        "title": "Main Street",
        "body": "Independent restaurants and breweries downtown."
      },
      {
        "title": "Boston Post Road (Route 20)",
        "body": "Family dining, chains and the Apex Center area."
      },
      {
        "title": "Donald Lynch Boulevard",
        "body": "Mall-area restaurants and hotels."
      },
      {
        "title": "Lincoln Street",
        "body": "Brazilian bakeries and neighborhood kitchens."
      }
    ],
    "faqTitle": "Questions from Marlborough kitchens",
    "faq": [
      {
        "title": "Can you handle a hotel with a restaurant and banquet kitchen?",
        "body": "Yes. List each kitchen, hood and extinguisher count, and we will build one plan."
      },
      {
        "title": "Can cafeteria service follow office hours?",
        "body": "Yes, subject to scheduling. Tell us when the kitchen is idle."
      },
      {
        "title": "Will you keep records for our corporate safety team?",
        "body": "Yes. We can send each report to more than one contact."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Marlborough kitchen.",
    "coverage": "ZIP codes served: 01752",
    "nearby": [
      {
        "slug": "framingham",
        "name": "Framingham"
      },
      {
        "slug": "worcester",
        "name": "Worcester"
      },
      {
        "slug": "natick",
        "name": "Natick"
      },
      {
        "slug": "leominster",
        "name": "Leominster"
      }
    ]
  },
  "medford": {
    "title": "Hood Cleaning & Fire Inspection in Medford, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Medford, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Medford",
    "lead": "Medford’s kitchens range from old-school Italian to busy campus takeout. One plan covers them all.",
    "image": {
      "src": "/service-areas-images/service-areas/medford.jpg",
      "width": 1062,
      "height": 796,
      "alt": "The Royall House in Medford, Massachusetts",
      "caption": [
        {
          "text": "The Royall House in Medford, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Isaac_Royall_House%2C_Medford%2C_Massachusetts_-_East_(front)_facade.JPG"
        },
        {
          "text": ": Daderot, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Medford, MA.",
    "localTitle": "History, students and good food",
    "paragraphs": [
      "The Royall House and Slave Quarters is one of the city’s most important historic sites, and Tufts University shares the hill with Somerville. Medford Square and the campus edge keep restaurants busy at different hours.",
      "We fit visits around lunch, term time and late takeout, and keep every record in one file."
    ],
    "highlight": "Worth checking for Medford kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Medford",
    "streets": [
      {
        "title": "Medford Square",
        "body": "Restaurants along High, Main and Salem Streets."
      },
      {
        "title": "Boston Avenue",
        "body": "Campus cafés and takeout near Tufts."
      },
      {
        "title": "Mystic Avenue",
        "body": "Family restaurants and quick service near I-93."
      },
      {
        "title": "Revere Beach Parkway",
        "body": "Chains and larger kitchens around Wellington."
      }
    ],
    "faqTitle": "Questions from Medford kitchens",
    "faq": [
      {
        "title": "Can you quote from photos?",
        "body": "For a first estimate, yes. Send photos of the hood, the roof fan and any tags, plus your address."
      },
      {
        "title": "How often do extinguishers need attention?",
        "body": "A quick look every month and a full maintenance check every year by a certified technician."
      },
      {
        "title": "Does a pizza kitchen need hood inspection?",
        "body": "If it has a commercial hood, yes. Wood or coal ovens need it monthly; gas ovens depend on volume."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Medford kitchen.",
    "coverage": "ZIP codes served: 02155",
    "nearby": [
      {
        "slug": "somerville",
        "name": "Somerville"
      },
      {
        "slug": "malden",
        "name": "Malden"
      },
      {
        "slug": "everett",
        "name": "Everett"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      }
    ]
  },
  "methuen": {
    "title": "Hood Cleaning & Fire Inspection in Methuen, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Methuen, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Methuen",
    "lead": "From Middle Eastern bakeries to the chains at The Loop, Methuen kitchens cover a lot of ground. So do we.",
    "image": {
      "src": "/service-areas-images/service-areas/methuen.jpg",
      "width": 1167,
      "height": 796,
      "alt": "Nevins Memorial Library in Methuen, Massachusetts",
      "caption": [
        {
          "text": "Nevins Memorial Library in Methuen, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Nevins_Memorial_Library.jpg"
        },
        {
          "text": ": EraserGirl, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Methuen, MA.",
    "localTitle": "Family tables and busy plazas",
    "paragraphs": [
      "The Nevins Memorial Library and Methuen Memorial Music Hall, with its famous organ, give the city its character. Family-owned restaurants keep it well fed.",
      "Plazas near I-93 add bigger kitchens and tighter schedules. We can group nearby locations to save you time."
    ],
    "highlight": "Worth checking for Methuen kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Methuen",
    "streets": [
      {
        "title": "Pleasant Valley Street",
        "body": "The Loop and its restaurants near I-93 and I-495."
      },
      {
        "title": "Broadway (Route 28)",
        "body": "Family dining, takeout and bakeries."
      },
      {
        "title": "Pelham Street",
        "body": "Restaurants and quick service by the interstate."
      },
      {
        "title": "Osgood Street",
        "body": "Small kitchens near the historic center."
      }
    ],
    "faqTitle": "Questions from Methuen kitchens",
    "faq": [
      {
        "title": "Can you group our Methuen and Lawrence locations?",
        "body": "Yes. We quote and schedule nearby sites together when dates allow."
      },
      {
        "title": "Do delis and bakeries need extinguisher checks?",
        "body": "Yes. Portable extinguishers need a monthly look and yearly maintenance in any business."
      },
      {
        "title": "Will you talk to our plaza manager?",
        "body": "Yes. Share the contact and we will arrange roof access."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Methuen kitchen.",
    "coverage": "ZIP codes served: 01844",
    "nearby": [
      {
        "slug": "lawrence",
        "name": "Lawrence"
      },
      {
        "slug": "haverhill",
        "name": "Haverhill"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "burlington",
        "name": "Burlington"
      }
    ]
  },
  "natick": {
    "title": "Hood Cleaning & Fire Inspection in Natick, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Natick, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Natick",
    "lead": "Mall kitchens on Route 9 and cozy spots in Natick Center have little in common, except the same fire code. Our Wellesley base is right next door.",
    "image": {
      "src": "/service-areas-images/service-areas/natick.jpg",
      "width": 1096,
      "height": 796,
      "alt": "Natick Center in Natick, Massachusetts",
      "caption": [
        {
          "text": "Natick Center in Natick, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Natick_center.jpg"
        },
        {
          "text": ": Marc N. Belanger, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Natick, MA.",
    "localTitle": "Two dining scenes in one town",
    "paragraphs": [
      "Red-brick Natick Center has a tall church spire, an arts center in an old firehouse and a growing list of restaurants. A mile or so north, the Natick Mall area feeds shoppers from across MetroWest.",
      "Being close helps. Site visits are easy to arrange, and so is a quick follow-up."
    ],
    "highlight": "Worth checking for Natick kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Natick",
    "streets": [
      {
        "title": "Main Street",
        "body": "Natick Center’s restaurants and cafés."
      },
      {
        "title": "Worcester Street (Route 9)",
        "body": "Chains and full-service restaurants."
      },
      {
        "title": "Natick Mall",
        "body": "Food court and restaurant kitchens with building rules."
      },
      {
        "title": "Central Street (Route 135)",
        "body": "Small kitchens near the train station."
      }
    ],
    "faqTitle": "Questions from Natick kitchens",
    "faq": [
      {
        "title": "What do you need for a quote?",
        "body": "Your address, hood count, type of cooking, extinguisher count and a photo of the suppression tag."
      },
      {
        "title": "Do food court tenants need their own records?",
        "body": "Yes, keep your own copy even if the mall arranges part of the work."
      },
      {
        "title": "Can you visit before we sign a lease?",
        "body": "Yes. A look at the hood, duct and suppression system can save you a surprise."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Natick kitchen.",
    "coverage": "ZIP codes served: 01760",
    "nearby": [
      {
        "slug": "framingham",
        "name": "Framingham"
      },
      {
        "slug": "newton",
        "name": "Newton"
      },
      {
        "slug": "marlborough",
        "name": "Marlborough"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      }
    ]
  },
  "new-bedford": {
    "title": "Hood Cleaning & Fire Inspection in New Bedford, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in New Bedford, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in New Bedford",
    "lead": "New Bedford is one of the nation’s top fishing ports, and its restaurants make the most of it. Frying, grilling and Portuguese barbecue all call for steady exhaust care.",
    "image": {
      "src": "/service-areas-images/service-areas/new-bedford.jpg",
      "width": 1196,
      "height": 795,
      "alt": "New Bedford Whaling National Historical Park visitor center on a cobblestone street",
      "caption": [
        {
          "text": "New Bedford Whaling National Historical Park visitor center on a cobblestone street. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:New_Bedford_Whaling_National_Historical_Park_Vistor_Center_2006.jpg"
        },
        {
          "text": ": Rolf Müller, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in New Bedford, MA.",
    "localTitle": "Whaling City kitchens, from the port to Acushnet Avenue",
    "paragraphs": [
      "The New Bedford Whaling Museum and the cobblestones around it anchor a compact downtown full of restaurants. Each summer, the Feast of the Blessed Sacrament brings one of the country’s largest Portuguese celebrations to the North End.",
      "Fried seafood is hard on filters and ducts. We measure buildup, clean where the result calls for it, and leave a dated record with your next inspection due."
    ],
    "highlight": "Worth checking for New Bedford kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in New Bedford",
    "streets": [
      {
        "title": "Union Street",
        "body": "Downtown’s main dining street, running down to the waterfront."
      },
      {
        "title": "Acushnet Avenue",
        "body": "The city’s international corridor, with Portuguese and Central American kitchens."
      },
      {
        "title": "Purchase and William Streets",
        "body": "Cafés, pubs and restaurants near the museum and galleries."
      },
      {
        "title": "The waterfront wharves",
        "body": "Seafood restaurants beside the working fishing fleet."
      }
    ],
    "faqTitle": "Questions from New Bedford kitchens",
    "faq": [
      {
        "title": "Does heavy frying mean quarterly inspection?",
        "body": "It may. Kitchens that fry for long hours can reach high volume. Tell us your fryer count and daily hours, and we will review the right interval."
      },
      {
        "title": "Should we service before the August feast?",
        "body": "Yes, if feast week adds to your volume. June or early July leaves time to act on any findings."
      },
      {
        "title": "Do you clean filters as part of the visit?",
        "body": "Filter cleaning can be included. Between visits, your staff should follow the manufacturer’s cleaning routine."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your New Bedford kitchen.",
    "coverage": "ZIP codes served: 02740, 02744, 02745, 02746",
    "nearby": [
      {
        "slug": "fall-river",
        "name": "Fall River"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      },
      {
        "slug": "barnstable",
        "name": "Barnstable"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      }
    ]
  },
  "newton": {
    "title": "Hood Cleaning & Fire Inspection in Newton, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Newton, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Newton",
    "lead": "Newton is made up of 13 villages, and most have a restaurant cluster of their own. Our base in neighboring Wellesley makes site visits and quotes easy to arrange.",
    "image": {
      "src": "/service-areas-images/service-areas/newton.jpg",
      "width": 1035,
      "height": 647,
      "alt": "Newton City Hall in Newton, Massachusetts",
      "caption": [
        {
          "text": "Newton City Hall in Newton, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Newton_City_Hall%2C_Massachusetts.jpg"
        },
        {
          "text": ": Kenneth C. Zirkel, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Newton, MA.",
    "localTitle": "Thirteen villages, from Newton Centre to Nonantum",
    "paragraphs": [
      "Boston Marathon runners know Newton for Heartbreak Hill on Commonwealth Avenue. Diners know it for its village centers, where pizzerias, ramen shops, delis and Italian kitchens sit steps from the train or the river.",
      "Schools, senior living communities and healthcare sites add larger kitchens with detailed record-keeping needs. We give facility managers an organized record, and restaurant owners a clear next inspection date."
    ],
    "highlight": "Worth checking for Newton kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Newton",
    "streets": [
      {
        "title": "Centre, Union and Langley Streets",
        "body": "The restaurant hub of Newton Centre, beside the Green Line."
      },
      {
        "title": "Watertown Street",
        "body": "Nonantum’s Italian restaurants, bakeries and cafés."
      },
      {
        "title": "Needham Street",
        "body": "Freestanding restaurants and quick service between Newton Highlands and Upper Falls."
      },
      {
        "title": "Route 9 in Chestnut Hill",
        "body": "Larger restaurants in shopping centers and mixed-use buildings."
      }
    ],
    "faqTitle": "Questions from Newton kitchens",
    "faq": [
      {
        "title": "Do you serve every Newton village?",
        "body": "Yes. We cover all 13 villages, including Newton Centre, Newtonville, West Newton, Nonantum, Waban and Chestnut Hill."
      },
      {
        "title": "Can one quote cover several locations?",
        "body": "Yes. Send each address with its hood count, and we will put them in one quote."
      },
      {
        "title": "Do you provide records for facility compliance files?",
        "body": "Yes. You receive a dated record of what was inspected or cleaned. Massachusetts requires those records to be kept for at least three years."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Newton kitchen.",
    "coverage": "ZIP codes served: 02458, 02459, 02460, 02461, 02462, 02464, 02465, 02466, 02467, 02468",
    "nearby": [
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "allston",
        "name": "Allston"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      },
      {
        "slug": "back-bay",
        "name": "Back Bay"
      }
    ]
  },
  "north-end": {
    "title": "Hood Cleaning & Fire Inspection in the North End, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in the North End, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in the North End",
    "lead": "The North End packs trattorias, bakeries and pizzerias into some of Boston’s oldest streets. Tight kitchens and shared walls leave no room for a neglected exhaust system.",
    "image": {
      "src": "/service-areas-images/service-areas/north-end.jpg",
      "width": 945,
      "height": 708,
      "alt": "Paul Revere House in the North End, Boston",
      "caption": [
        {
          "text": "Paul Revere House in the North End, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:2017_Paul_Revere_House_from_east.jpg"
        },
        {
          "text": ": Beyond My Ken, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in the North End, Boston, MA.",
    "localTitle": "Old streets, busy ovens and close neighbors",
    "paragraphs": [
      "The Paul Revere House and Old North Church bring visitors along the Freedom Trail, and dinner lines form on Hanover Street most weekends. Summer feasts add even more traffic to already narrow blocks.",
      "We plan for tight street access, small kitchens and homes on the floors above. If you use a wood or coal oven, tell us first. Solid fuel follows its own monthly inspection schedule."
    ],
    "highlight": "Worth checking for North End kitchens",
    "highlightRow": 0,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "The North End falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in the North End",
    "streets": [
      {
        "title": "Hanover Street",
        "body": "The North End’s main restaurant street, busy from lunch to late evening."
      },
      {
        "title": "Salem Street",
        "body": "Smaller dining rooms, bakeries and food shops."
      },
      {
        "title": "Parmenter and Richmond Streets",
        "body": "Side-street restaurants with compact kitchens."
      },
      {
        "title": "North Street and North Square",
        "body": "Dining near the Paul Revere House."
      }
    ],
    "faqTitle": "Questions from North End kitchens",
    "faq": [
      {
        "title": "Does a wood-fired pizza oven need monthly inspection?",
        "body": "Yes. Massachusetts requires monthly inspection for systems serving solid fuel cooking, which includes wood and charcoal."
      },
      {
        "title": "How do you handle parking on Hanover Street?",
        "body": "We plan arrival and equipment around street restrictions and feast dates. Early or off-hours slots are often easiest."
      },
      {
        "title": "Our dining room seats 30. Do we still need service?",
        "body": "Seat count is not the test. If you cook under a commercial hood, your schedule depends on fuel, cooking type and volume."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your North End kitchen.",
    "coverage": "ZIP codes served: 02109, 02113",
    "nearby": [
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "east-boston",
        "name": "East Boston"
      },
      {
        "slug": "beacon-hill",
        "name": "Beacon Hill"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      }
    ]
  },
  "peabody": {
    "title": "Hood Cleaning & Fire Inspection in Peabody, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Peabody, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Peabody",
    "lead": "Peabody mixes chains, function halls and neighborhood favorites. Each has a different rhythm, and one plan can fit them all.",
    "image": {
      "src": "/service-areas-images/service-areas/peabody.jpg",
      "width": 998,
      "height": 748,
      "alt": "Peabody City Hall in Peabody, Massachusetts",
      "caption": [
        {
          "text": "Peabody City Hall in Peabody, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Peabody_City_Hall%2C_February_2021.jpg"
        },
        {
          "text": ": Fletcher, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Peabody, MA.",
    "localTitle": "From City Hall to Route 1",
    "paragraphs": [
      "Peabody’s grand Victorian City Hall recalls its days as a leather capital. Main Street has a growing group of restaurants, while Route 1 and the Northshore Mall draw diners from across the region.",
      "Portuguese and Greek kitchens, steakhouses and banquet halls all cook differently. We ask first, then schedule."
    ],
    "highlight": "Worth checking for Peabody kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Peabody",
    "streets": [
      {
        "title": "Main Street",
        "body": "Downtown restaurants and bakeries near City Hall."
      },
      {
        "title": "Route 1 (Newbury Street)",
        "body": "Large restaurants and banquet venues."
      },
      {
        "title": "Andover Street (Route 114)",
        "body": "Mall kitchens and chains around Northshore Mall."
      },
      {
        "title": "Lowell Street",
        "body": "Family dining and takeout in West Peabody."
      }
    ],
    "faqTitle": "Questions from Peabody kitchens",
    "faq": [
      {
        "title": "Our hall only cooks for events. Do we still need inspections?",
        "body": "Yes. Low-volume kitchens are generally inspected yearly. Suppression and extinguisher dates still apply."
      },
      {
        "title": "Can mall tenants use you?",
        "body": "Yes. Send us the mall’s contractor rules and we will review them."
      },
      {
        "title": "Can we get one invoice for everything?",
        "body": "Ask when you request the quote. We aim to keep billing as simple as the visit."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Peabody kitchen.",
    "coverage": "ZIP codes served: 01960",
    "nearby": [
      {
        "slug": "salem",
        "name": "Salem"
      },
      {
        "slug": "lynn",
        "name": "Lynn"
      },
      {
        "slug": "beverly",
        "name": "Beverly"
      },
      {
        "slug": "woburn",
        "name": "Woburn"
      }
    ]
  },
  "pittsfield": {
    "title": "Hood Cleaning & Fire Inspection in Pittsfield, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Pittsfield, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Pittsfield",
    "lead": "Pittsfield is the Berkshires’ year-round dining center. We plan ahead so distance never becomes a reason to fall behind.",
    "image": {
      "src": "/service-areas-images/service-areas/pittsfield.jpg",
      "width": 1115,
      "height": 697,
      "alt": "Park Square in Pittsfield, Massachusetts",
      "caption": [
        {
          "text": "Park Square in Pittsfield, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Park_Square_Historic_District%2C_Pittsfield%2C_Massachusetts.jpg"
        },
        {
          "text": ": Kenneth C. Zirkel, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Pittsfield, MA.",
    "localTitle": "The heart of the Berkshires",
    "paragraphs": [
      "Park Square’s church tower and old courthouse mark the center of town, with the Berkshire Museum just down South Street. Summer brings music and theater crowds, and winter brings skiers.",
      "We book Berkshire visits in groups. Early planning gets you the best dates and one organized trip."
    ],
    "highlight": "Worth checking for Pittsfield kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Pittsfield",
    "streets": [
      {
        "title": "North Street",
        "body": "Downtown’s main row of restaurants and theaters."
      },
      {
        "title": "South Street",
        "body": "Dining near Park Square and the museum."
      },
      {
        "title": "West Housatonic Street",
        "body": "Family restaurants and quick service."
      },
      {
        "title": "Dalton Avenue",
        "body": "Chains and larger kitchens on the east side."
      }
    ],
    "faqTitle": "Questions from Pittsfield kitchens",
    "faq": [
      {
        "title": "Do you really come to Pittsfield?",
        "body": "Yes, by scheduled visit. Give us some flexibility and we will group the trip."
      },
      {
        "title": "Can you cover hood, extinguishers and suppression on one trip?",
        "body": "We try to line them up. Suppression is done by our contracted partner, so we coordinate dates for you."
      },
      {
        "title": "When should we schedule for summer season?",
        "body": "April or May, before the concert and theater crowds arrive."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Pittsfield kitchen.",
    "coverage": "ZIP codes served: 01201",
    "nearby": [
      {
        "slug": "springfield",
        "name": "Springfield"
      },
      {
        "slug": "chicopee",
        "name": "Chicopee"
      },
      {
        "slug": "worcester",
        "name": "Worcester"
      },
      {
        "slug": "leominster",
        "name": "Leominster"
      }
    ]
  },
  "plymouth": {
    "title": "Hood Cleaning & Fire Inspection in Plymouth, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Plymouth, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Plymouth",
    "lead": "Plymouth’s waterfront kitchens change pace quickly when visitor season starts. The best time to check the hood, duct and exhaust fan is before that happens.",
    "image": {
      "src": "/service-areas-images/service-areas/plymouth.jpg",
      "width": 996,
      "height": 747,
      "alt": "Mayflower II on the waterfront in Plymouth, Massachusetts",
      "caption": [
        {
          "text": "Mayflower II on the waterfront in Plymouth, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Mayflower_II.jpg"
        },
        {
          "text": ": Paul Keleher, "
        },
        {
          "text": "CC BY 2.0",
          "href": "https://creativecommons.org/licenses/by/2.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Plymouth, MA.",
    "localTitle": "Waterfront kitchens steps from Plymouth Rock",
    "paragraphs": [
      "Plymouth Rock and the Mayflower II bring visitors to Water Street from spring through Thanksgiving, and Plimoth Patuxet Museums adds more. Seafood houses, taverns and cafés fill the blocks between the harbor and downtown.",
      "A seasonal kitchen still needs a plan. We help you decide whether yours counts as low volume, or whether a long summer of frying moves it to a shorter schedule."
    ],
    "highlight": "Worth checking for Plymouth kitchens",
    "highlightRow": 3,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Plymouth",
    "streets": [
      {
        "title": "Water Street",
        "body": "Seafood and casual dining along the harbor."
      },
      {
        "title": "Town Wharf",
        "body": "Waterfront restaurants with busy fry stations."
      },
      {
        "title": "Main Street",
        "body": "Downtown restaurants, pubs and cafés."
      },
      {
        "title": "Court Street",
        "body": "Independent kitchens north of the center toward North Plymouth."
      }
    ],
    "faqTitle": "Questions from Plymouth kitchens",
    "faq": [
      {
        "title": "We close for winter. What schedule applies?",
        "body": "Seasonal, low-volume kitchens are generally inspected yearly. If you cook at high volume during the season, a shorter interval may apply."
      },
      {
        "title": "When should we book for summer?",
        "body": "Early spring. That gives you time for cleaning or repairs before the first busy weekends."
      },
      {
        "title": "Does salt air affect rooftop fans?",
        "body": "It can speed up corrosion on metal parts. We look at the fan’s condition during the inspection and report visible problems."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Plymouth kitchen.",
    "coverage": "ZIP codes served: 02360",
    "nearby": [
      {
        "slug": "brockton",
        "name": "Brockton"
      },
      {
        "slug": "barnstable",
        "name": "Barnstable"
      },
      {
        "slug": "quincy",
        "name": "Quincy"
      },
      {
        "slug": "new-bedford",
        "name": "New Bedford"
      }
    ]
  },
  "quincy": {
    "title": "Hood Cleaning & Fire Inspection in Quincy, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Quincy, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Quincy",
    "lead": "Quincy is one of Greater Boston’s strongest cities for Asian food, with seafood, pubs and waterfront dining alongside. Many of its kitchens cook hot, fast and all day.",
    "image": {
      "src": "/service-areas-images/service-areas/quincy.jpg",
      "width": 1062,
      "height": 796,
      "alt": "The Old House at Adams National Historical Park in Quincy, Massachusetts",
      "caption": [
        {
          "text": "The Old House at Adams National Historical Park in Quincy, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Old_House%2C_Quincy%2C_Massachusetts.JPG"
        },
        {
          "text": ": Daderot, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Quincy, MA.",
    "localTitle": "The City of Presidents has a serious food scene",
    "paragraphs": [
      "Adams National Historical Park preserves the homes of two presidents, John Adams and John Quincy Adams. A short walk away, Quincy Center’s restaurants line Hancock Street, and the Marina Bay boardwalk looks across the water to Boston.",
      "Wok cooking is common here, and it falls under the state’s quarterly inspection schedule. We track the date with you and check grease levels from the filters to the rooftop fan."
    ],
    "highlight": "Worth checking for Quincy kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Quincy",
    "streets": [
      {
        "title": "Hancock Street",
        "body": "The city’s main restaurant street, through Quincy Center, Wollaston and North Quincy."
      },
      {
        "title": "Billings Road",
        "body": "North Quincy’s cluster of Asian restaurants and bakeries."
      },
      {
        "title": "Marina Bay",
        "body": "Boardwalk restaurants that peak in summer."
      },
      {
        "title": "Quincy Shore Drive",
        "body": "Fried seafood and casual dining along Wollaston Beach."
      }
    ],
    "faqTitle": "Questions from Quincy kitchens",
    "faq": [
      {
        "title": "How often should a wok kitchen in Quincy be inspected?",
        "body": "Every three months. Massachusetts lists wok cooking as high volume."
      },
      {
        "title": "Our fried seafood business peaks in summer. What should we do?",
        "body": "Inspect before the season and check again if fryers run long hours. A kitchen that is busy all summer may not qualify as low volume."
      },
      {
        "title": "Can you help after a fire department notice?",
        "body": "Yes. Send us the notice and any photos. We will tell you what we can inspect or clean, and what may need another trade."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Quincy kitchen.",
    "coverage": "ZIP codes served: 02169, 02170, 02171",
    "nearby": [
      {
        "slug": "dorchester",
        "name": "Dorchester"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      },
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      }
    ]
  },
  "revere": {
    "title": "Hood Cleaning & Fire Inspection in Revere, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Revere, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Revere",
    "lead": "Summer on Revere Beach means roast beef, fried clams and long lines. We help you get ready before the crowds do.",
    "image": {
      "src": "/service-areas-images/service-areas/revere.jpg",
      "width": 603,
      "height": 452,
      "alt": "Revere Beach in Revere, Massachusetts",
      "caption": [
        {
          "text": "Revere Beach in Revere, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Sunset-after-rain-revere-beach-causevic.jpg"
        },
        {
          "text": ": Reveah-patriot, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Revere, MA.",
    "localTitle": "America’s first public beach, and its kitchens",
    "paragraphs": [
      "Revere Beach opened in 1896 as the first public beach in the country, and its sand sculpting festival still draws huge crowds. Seaside fryers work nonstop when the sun is out.",
      "Away from the water, Cambodian, Colombian, Moroccan and Italian kitchens cook all year. We set the plan by volume, not by season alone."
    ],
    "highlight": "Worth checking for Revere kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Revere",
    "streets": [
      {
        "title": "Revere Beach Boulevard",
        "body": "Roast beef, seafood and pizza facing the ocean."
      },
      {
        "title": "Shirley Avenue",
        "body": "Cambodian, Latin American and Moroccan restaurants."
      },
      {
        "title": "Broadway",
        "body": "Bakeries, pubs and family dining near City Hall."
      },
      {
        "title": "Squire Road and Route 1",
        "body": "Chains, hotels and larger restaurants."
      }
    ],
    "faqTitle": "Questions from Revere kitchens",
    "faq": [
      {
        "title": "When should beach kitchens book?",
        "body": "Early spring. It leaves time for cleaning or repairs before Memorial Day."
      },
      {
        "title": "Do heavy fryers mean more inspections?",
        "body": "They may. Long hours of frying can move you to a shorter interval. We will review it with you."
      },
      {
        "title": "Can you check extinguishers for a seasonal stand?",
        "body": "Yes. We can check them before you open and add the yearly date to your tracker."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Revere kitchen.",
    "coverage": "ZIP codes served: 02151",
    "nearby": [
      {
        "slug": "east-boston",
        "name": "East Boston"
      },
      {
        "slug": "everett",
        "name": "Everett"
      },
      {
        "slug": "malden",
        "name": "Malden"
      },
      {
        "slug": "lynn",
        "name": "Lynn"
      }
    ]
  },
  "salem": {
    "title": "Hood Cleaning & Fire Inspection in Salem, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Salem, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Salem",
    "lead": "Salem’s October is like nowhere else. Get inspected in summer, then enjoy the rush.",
    "image": {
      "src": "/service-areas-images/service-areas/salem.jpg",
      "width": 1063,
      "height": 796,
      "alt": "The House of the Seven Gables in Salem, Massachusetts",
      "caption": [
        {
          "text": "The House of the Seven Gables in Salem, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:House_of_Seven_Gables%2C_Salem_MA_1.jpg"
        },
        {
          "text": ": Upstateherd, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Salem, MA.",
    "localTitle": "Ready before October",
    "paragraphs": [
      "The House of the Seven Gables, the witch trials memorial and the waterfront bring visitors all year, and October fills every table in town. Fryers and grills run far longer than usual.",
      "We suggest late summer for the hood, extinguishers and suppression system, with a quick look afterward if volume stayed high."
    ],
    "highlight": "Worth checking for Salem kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Salem",
    "streets": [
      {
        "title": "Essex Street",
        "body": "The pedestrian mall’s restaurants and cafés."
      },
      {
        "title": "Derby Street and Pickering Wharf",
        "body": "Waterfront dining near the historic wharves."
      },
      {
        "title": "Washington Street",
        "body": "Restaurants from the train station to downtown."
      },
      {
        "title": "Front Street and Lafayette Street",
        "body": "Small independent kitchens and campus-area takeout."
      }
    ],
    "faqTitle": "Questions from Salem kitchens",
    "faq": [
      {
        "title": "When should we book for October?",
        "body": "July or August. That leaves room for any repair before the season."
      },
      {
        "title": "Do we need another check after Halloween?",
        "body": "If you ran much longer hours, it is worth asking. We can review it with you."
      },
      {
        "title": "Can everything be done before the season?",
        "body": "We will try to line up all three services. The tracker shows what is done and what is left."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Salem kitchen.",
    "coverage": "ZIP codes served: 01970",
    "nearby": [
      {
        "slug": "peabody",
        "name": "Peabody"
      },
      {
        "slug": "beverly",
        "name": "Beverly"
      },
      {
        "slug": "lynn",
        "name": "Lynn"
      },
      {
        "slug": "revere",
        "name": "Revere"
      }
    ]
  },
  "seaport-district": {
    "title": "Hood Cleaning & Fire Inspection in the Seaport District, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in the Seaport District, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in the Seaport District",
    "lead": "Seaport restaurants are bigger and newer than most in Boston, often with several hoods and long duct runs through mixed-use towers. New does not mean grease-free.",
    "image": {
      "src": "/service-areas-images/service-areas/seaport-district.jpg",
      "width": 1021,
      "height": 680,
      "alt": "Institute of Contemporary Art on the Seaport waterfront in Boston",
      "caption": [
        {
          "text": "Institute of Contemporary Art on the Seaport waterfront in Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Institute_of_Contemporary_Art%2C_Boston.jpg"
        },
        {
          "text": ": Smart Destinations, "
        },
        {
          "text": "CC BY-SA 2.0",
          "href": "https://creativecommons.org/licenses/by-sa/2.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in the Seaport District, Boston, MA.",
    "localTitle": "High-volume dining on the waterfront",
    "paragraphs": [
      "The Institute of Contemporary Art, the Boston Fish Pier and the convention center keep the Seaport busy in every season. Summer patios and large events can push a kitchen well past its usual volume.",
      "Modern buildings tend to have strict access rules. We work with property managers on permits to work, elevators and roof entry, then document each hood, duct and fan as its own system."
    ],
    "highlight": "Worth checking for Seaport District kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "The Seaport District falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in the Seaport District",
    "streets": [
      {
        "title": "Seaport Boulevard",
        "body": "Large restaurants and rooftop dining in newer buildings."
      },
      {
        "title": "Northern Avenue",
        "body": "Waterfront seafood restaurants near the Fish Pier."
      },
      {
        "title": "Congress Street",
        "body": "Fort Point dining rooms in converted warehouses."
      },
      {
        "title": "Summer Street",
        "body": "Hotels, cafeterias and venues around the convention center."
      }
    ],
    "faqTitle": "Questions from Seaport District kitchens",
    "faq": [
      {
        "title": "Our building is new. Do we still need inspections?",
        "body": "Yes. The schedule is based on fuel, cooking type and volume, not on the age of the building."
      },
      {
        "title": "Can you coordinate with our property manager?",
        "body": "Yes. Give us their contact and the building’s contractor requirements, and we will arrange access before the visit."
      },
      {
        "title": "We host large events. Should we inspect more often?",
        "body": "If events add long hours of charbroiling or frying, your volume category may change. Tell us about your calendar and we will review it with you."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Seaport District kitchen.",
    "coverage": "ZIP codes served: 02210",
    "nearby": [
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "chinatown",
        "name": "Chinatown"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "east-boston",
        "name": "East Boston"
      }
    ]
  },
  "somerville": {
    "title": "Hood Cleaning & Fire Inspection in Somerville, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Somerville, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Somerville",
    "lead": "Somerville’s squares are full of small, inventive restaurants, while Assembly Row brings large new dining spaces. The two call for different exhaust plans.",
    "image": {
      "src": "/service-areas-images/service-areas/somerville.jpg",
      "width": 597,
      "height": 447,
      "alt": "Prospect Hill Monument in Somerville, Massachusetts",
      "caption": [
        {
          "text": "Prospect Hill Monument in Somerville, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Prospect_Hill_Monument_-_Somerville%2C_MA_-_DSC03320.JPG"
        },
        {
          "text": ": Daderot, "
        },
        {
          "text": "CC0",
          "href": "https://creativecommons.org/publicdomain/zero/1.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Somerville, MA.",
    "localTitle": "Prospect Hill, Union Square and beyond",
    "paragraphs": [
      "Prospect Hill Tower looks over Union Square, now a food destination in its own right. Davis Square keeps its own steady crowd, helped by students, theaters and the Red Line.",
      "In a compact storefront kitchen, we protect prep areas and work around your opening time. In newer developments, we arrange roof and corridor access with building management before the crew arrives."
    ],
    "highlight": "Worth checking for Somerville kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Somerville",
    "streets": [
      {
        "title": "Elm Street and Holland Street",
        "body": "Davis Square restaurants, bars and cafés."
      },
      {
        "title": "Somerville Avenue and Bow Street",
        "body": "Union Square’s mix of global kitchens and bakeries."
      },
      {
        "title": "Assembly Row",
        "body": "Full-service restaurants and chains in newer buildings."
      },
      {
        "title": "Broadway",
        "body": "Latin American, Haitian and neighborhood kitchens from East Somerville to Ball Square."
      }
    ],
    "faqTitle": "Questions from Somerville kitchens",
    "faq": [
      {
        "title": "Do small cafés need hood inspections?",
        "body": "If cooking produces grease-laden vapors under a commercial hood, yes. How often depends on what you cook and how much."
      },
      {
        "title": "Our kitchen is tiny. How should we prepare?",
        "body": "Clear the cooking line, move food into storage and make sure the equipment is cool. We cover what stays in place."
      },
      {
        "title": "We are taking over an old restaurant space. Can you inspect it first?",
        "body": "Yes. An inspection before you open shows the condition of the hood, duct and fan, and whether access panels are missing."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Somerville kitchen.",
    "coverage": "ZIP codes served: 02143, 02144, 02145",
    "nearby": [
      {
        "slug": "cambridge",
        "name": "Cambridge"
      },
      {
        "slug": "east-boston",
        "name": "East Boston"
      },
      {
        "slug": "north-end",
        "name": "North End"
      },
      {
        "slug": "allston",
        "name": "Allston"
      }
    ]
  },
  "south-boston": {
    "title": "Hood Cleaning & Fire Inspection in South Boston, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in South Boston, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in South Boston",
    "lead": "Southie’s bars, brunch spots and taverns run hard on weekends. We keep the fire safety work on quiet days and off your mind.",
    "image": {
      "src": "/service-areas-images/service-areas/south-boston.jpg",
      "width": 774,
      "height": 484,
      "alt": "Fort Independence on Castle Island in South Boston",
      "caption": [
        {
          "text": "Fort Independence on Castle Island in South Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Fort_independence_mass.jpg"
        },
        {
          "text": ": victorgrigas, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in South Boston, MA.",
    "localTitle": "Neighborhood kitchens near Castle Island",
    "paragraphs": [
      "Fort Independence has guarded the harbor from Castle Island for generations, and a walk there still ends with something fried. Back on Broadway, brunch lines and late nights keep fryers and flat-tops hot.",
      "Many kitchens share walls with homes. We plan parking, noise and roof access before we arrive."
    ],
    "highlight": "Worth checking for South Boston kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "South Boston falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in South Boston",
    "streets": [
      {
        "title": "West Broadway",
        "body": "Restaurants, bars and brunch near the Red Line."
      },
      {
        "title": "East Broadway",
        "body": "Taverns, pizza and cafés toward City Point."
      },
      {
        "title": "Dorchester Street",
        "body": "Neighborhood takeout and family kitchens."
      },
      {
        "title": "Day Boulevard and Castle Island",
        "body": "Seasonal food by the water."
      }
    ],
    "faqTitle": "Questions from South Boston kitchens",
    "faq": [
      {
        "title": "Can you avoid weekends and parade day?",
        "body": "Yes. We look for weekday slots and steer clear of the St. Patrick’s Day crowds."
      },
      {
        "title": "Our bar only has a fryer and a grill. Do we need all of this?",
        "body": "Fryers and grills make grease-laden vapor, so expect hood, suppression and extinguisher checks. The hood interval depends on volume."
      },
      {
        "title": "Where will our paperwork be?",
        "body": "In your file with us and with you. Ask any time and we will send the latest copy."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your South Boston kitchen.",
    "coverage": "ZIP codes served: 02127",
    "nearby": [
      {
        "slug": "seaport-district",
        "name": "Seaport District"
      },
      {
        "slug": "dorchester",
        "name": "Dorchester"
      },
      {
        "slug": "south-end",
        "name": "South End"
      },
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      }
    ]
  },
  "south-end": {
    "title": "Hood Cleaning & Fire Inspection in the South End, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in the South End, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in the South End",
    "lead": "The South End is one of Boston’s best-loved dining neighborhoods. Its chef-run kitchens deserve exhaust care that is as careful as the cooking.",
    "image": {
      "src": "/service-areas-images/service-areas/south-end.jpg",
      "width": 1062,
      "height": 796,
      "alt": "Union Park brownstones in the South End, Boston",
      "caption": [
        {
          "text": "Union Park brownstones in the South End, Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Union_Park4.jpg"
        },
        {
          "text": ": Boston Starbucks Rebel, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in the South End, Boston, MA.",
    "localTitle": "Chef-driven kitchens under Victorian brownstones",
    "paragraphs": [
      "Rows of Victorian brick townhouses surround the Boston Center for the Arts and the galleries and markets of SoWa. Many restaurants sit at garden or street level, with several floors of homes overhead.",
      "Long vertical ducts and close neighbors make fan performance important. We check the hood, duct and fan together, and report any grease leaks, worn parts or missing access panels we see."
    ],
    "highlight": "Worth checking for South End kitchens",
    "highlightRow": 2,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "The South End falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in the South End",
    "streets": [
      {
        "title": "Tremont Street",
        "body": "The South End’s restaurant row, with patios through the warmer months."
      },
      {
        "title": "Washington Street",
        "body": "Larger dining rooms and newer mixed-use buildings."
      },
      {
        "title": "Shawmut Avenue",
        "body": "Corner cafés and small neighborhood kitchens."
      },
      {
        "title": "Harrison Avenue and SoWa",
        "body": "Restaurants in converted industrial buildings."
      }
    ],
    "faqTitle": "Questions from South End kitchens",
    "faq": [
      {
        "title": "Neighbors complain about cooking smells. Could the hood be the cause?",
        "body": "A dirty or poorly working exhaust fan can contribute. An inspection shows whether cleaning or a repair is the next step."
      },
      {
        "title": "Can you work before brunch service?",
        "body": "Early appointments are available, subject to scheduling. Let us know when your prep team arrives."
      },
      {
        "title": "What do you check in a tall brownstone duct?",
        "body": "Grease buildup, access points, signs of leakage and the condition of the fan at the top. Sections we cannot reach are listed in the report."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your South End kitchen.",
    "coverage": "ZIP codes served: 02118",
    "nearby": [
      {
        "slug": "back-bay",
        "name": "Back Bay"
      },
      {
        "slug": "bay-village",
        "name": "Bay Village"
      },
      {
        "slug": "chinatown",
        "name": "Chinatown"
      },
      {
        "slug": "dorchester",
        "name": "Dorchester"
      }
    ]
  },
  "springfield": {
    "title": "Hood Cleaning & Fire Inspection in Springfield, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Springfield, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Springfield",
    "lead": "Springfield is the restaurant hub of Western Massachusetts, from downtown’s dining district to the Italian kitchens of the South End. Hotels, hospitals and event venues add even more.",
    "image": {
      "src": "/service-areas-images/service-areas/springfield.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Naismith Memorial Basketball Hall of Fame in Springfield, Massachusetts",
      "caption": [
        {
          "text": "Naismith Memorial Basketball Hall of Fame in Springfield, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Naismith_Memorial_Basketball_Hall_of_Fame_(Springfield%2C_MA).jpg"
        },
        {
          "text": ": Quintin Soloviev, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Springfield, MA.",
    "localTitle": "Hoops, history and a growing dining district",
    "paragraphs": [
      "The Naismith Memorial Basketball Hall of Fame overlooks the Connecticut River, and the Springfield Museums celebrate hometown author Dr. Seuss. Downtown, Worthington Street has grown into a dining district a short walk from MGM Springfield.",
      "Large sites need organization as much as cleaning. We prepare a system-by-system record and can schedule one kitchen or wing at a time."
    ],
    "highlight": "Worth checking for Springfield kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Springfield",
    "streets": [
      {
        "title": "Worthington Street",
        "body": "Downtown’s dining district around Stearns Square."
      },
      {
        "title": "Main Street",
        "body": "Restaurants from the North End through downtown to the South End’s Italian kitchens."
      },
      {
        "title": "Sumner Avenue",
        "body": "Neighborhood restaurants around Forest Park and the X."
      },
      {
        "title": "Boston Road",
        "body": "Chains and quick-service kitchens on the east side."
      }
    ],
    "faqTitle": "Questions from Springfield kitchens",
    "faq": [
      {
        "title": "Do you travel to Springfield for a single restaurant?",
        "body": "Yes, subject to scheduling. Flexible dates help, because we can group visits in the area."
      },
      {
        "title": "Can you phase work in a large facility?",
        "body": "Yes. We can plan by kitchen, wing or hood, with a separate record for each system."
      },
      {
        "title": "Can you visit when events are in town?",
        "body": "We would rather avoid your busiest nights. Share the event dates that affect you and we will plan around them."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Springfield kitchen.",
    "coverage": "ZIP codes served: 01103, 01104, 01105, 01107, 01108, 01109, 01118, 01119, 01128, 01129, 01144, 01151, 01152",
    "nearby": [
      {
        "slug": "worcester",
        "name": "Worcester"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      }
    ]
  },
  "taunton": {
    "title": "Hood Cleaning & Fire Inspection in Taunton, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Taunton, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Taunton",
    "lead": "Portuguese favorites, downtown diners and industrial park cafeterias all cook in the Silver City. One plan can cover any of them.",
    "image": {
      "src": "/service-areas-images/service-areas/taunton.jpg",
      "width": 1064,
      "height": 796,
      "alt": "Taunton Green in Taunton, Massachusetts",
      "caption": [
        {
          "text": "Taunton Green in Taunton, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Taunton_Green%2C_Massachusetts.jpg"
        },
        {
          "text": ": Kenneth C. Zirkel, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Taunton, MA.",
    "localTitle": "Around the Green in the Silver City",
    "paragraphs": [
      "Taunton Green, with its fountain and famous holiday lights, is the center of town. The silver industry gave the city its nickname, and Portuguese cooking gives it much of its flavor.",
      "The Myles Standish Industrial Park adds employee cafeterias. We can group nearby sites to keep scheduling simple."
    ],
    "highlight": "Worth checking for Taunton kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Taunton",
    "streets": [
      {
        "title": "Main Street and Taunton Green",
        "body": "Downtown restaurants and lunch spots."
      },
      {
        "title": "Broadway (Route 138)",
        "body": "Family dining and takeout."
      },
      {
        "title": "Winthrop Street (Route 44)",
        "body": "Restaurants and quick service toward Rehoboth."
      },
      {
        "title": "County Street (Route 140)",
        "body": "Chains and larger kitchens near Route 24."
      }
    ],
    "faqTitle": "Questions from Taunton kitchens",
    "faq": [
      {
        "title": "Do you serve employee cafeterias?",
        "body": "Yes, any commercial cooking exhaust system, plus extinguishers."
      },
      {
        "title": "Can social clubs use you?",
        "body": "Yes. If you have a commercial hood, inspections generally apply. We can confirm the interval with you."
      },
      {
        "title": "When is a good time to schedule?",
        "body": "Before the holiday lights season if you are downtown, or any slow week."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Taunton kitchen.",
    "coverage": "ZIP codes served: 02718, 02780",
    "nearby": [
      {
        "slug": "brockton",
        "name": "Brockton"
      },
      {
        "slug": "fall-river",
        "name": "Fall River"
      },
      {
        "slug": "new-bedford",
        "name": "New Bedford"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      }
    ]
  },
  "waltham": {
    "title": "Hood Cleaning & Fire Inspection in Waltham, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Waltham, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Waltham",
    "lead": "Moody Street is known as Waltham’s Restaurant Row, and it has earned the name. Indian, Mexican, Cuban, Italian and Thai kitchens work within a short walk of each other.",
    "image": {
      "src": "/service-areas-images/service-areas/waltham.jpg",
      "width": 1064,
      "height": 796,
      "alt": "Historic Boston Manufacturing Company mill on the Charles River in Waltham, Massachusetts",
      "caption": [
        {
          "text": "Historic Boston Manufacturing Company mill on the Charles River in Waltham, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Boston_Manufacturing_Company_mill_complex%2C_Waltham%2C_MA_-_2.JPG"
        },
        {
          "text": ": Daderot, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Waltham, MA.",
    "localTitle": "Restaurant Row on the Charles River",
    "paragraphs": [
      "The Charles River Museum of Industry and Innovation sits in a historic mill building beside the river, a few steps from Moody Street. When outdoor dining is running in the warmer months, kitchens there carry a much bigger dining room.",
      "Brandeis, Bentley and the Route 128 office parks add dining halls and cafeterias with several hoods. We time work around meal periods and can phase larger sites."
    ],
    "highlight": "Worth checking for Waltham kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Waltham",
    "streets": [
      {
        "title": "Moody Street",
        "body": "The city’s best-known restaurant row, with kitchens almost door to door."
      },
      {
        "title": "Main Street",
        "body": "Restaurants and takeout around Waltham Common and west toward Route 128."
      },
      {
        "title": "Totten Pond Road and Winter Street",
        "body": "Hotels, corporate cafeterias and restaurants near the highway."
      },
      {
        "title": "River Street and South Street",
        "body": "Neighborhood kitchens and campus dining."
      }
    ],
    "faqTitle": "Questions from Waltham kitchens",
    "faq": [
      {
        "title": "Should we inspect before outdoor dining season?",
        "body": "Spring is a sensible time. More tables mean more cooking, and an early check leaves time for repairs."
      },
      {
        "title": "Does a tandoor affect our schedule?",
        "body": "A charcoal tandoor is solid fuel cooking, which is inspected monthly. A gas tandoor is assessed by volume and type of cooking."
      },
      {
        "title": "Can cafeteria work happen on a weekend?",
        "body": "Ask for a weekend slot in your quote request. Availability depends on the date and the building’s access rules."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Waltham kitchen.",
    "coverage": "ZIP codes served: 02451, 02452, 02453",
    "nearby": [
      {
        "slug": "newton",
        "name": "Newton"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      },
      {
        "slug": "allston",
        "name": "Allston"
      },
      {
        "slug": "worcester",
        "name": "Worcester"
      }
    ]
  },
  "watertown": {
    "title": "Hood Cleaning & Fire Inspection in Watertown, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Watertown, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Watertown",
    "lead": "Armenian bakeries, Middle Eastern grills and new restaurants at Arsenal Yards make Watertown a great place to eat, and a varied place to inspect.",
    "image": {
      "src": "/service-areas-images/service-areas/watertown.jpg",
      "width": 1196,
      "height": 770,
      "alt": "Main Street in Watertown, Massachusetts",
      "caption": [
        {
          "text": "Main Street in Watertown, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Main_Street_Watertown_MA_2.jpg"
        },
        {
          "text": ": IFCAR, public domain, cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Watertown, MA.",
    "localTitle": "Old recipes and new restaurants",
    "paragraphs": [
      "The former Watertown Arsenal once built equipment for the U.S. Army. Today the Arsenal Street area holds restaurants, labs and offices, while Mount Auburn Street keeps its long Armenian food tradition.",
      "Charcoal grills and bakery ovens each have their own schedule. Tell us your fuels and we will set the dates."
    ],
    "highlight": "Worth checking for Watertown kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Watertown",
    "streets": [
      {
        "title": "Mount Auburn Street",
        "body": "Armenian and Middle Eastern bakeries, grills and markets."
      },
      {
        "title": "Arsenal Street",
        "body": "Arsenal Yards and newer, larger kitchens."
      },
      {
        "title": "Main Street",
        "body": "Watertown Square restaurants and takeout."
      },
      {
        "title": "Galen Street",
        "body": "Neighborhood kitchens south of the river."
      }
    ],
    "faqTitle": "Questions from Watertown kitchens",
    "faq": [
      {
        "title": "We grill kebabs over charcoal. How often is inspection due?",
        "body": "Monthly. Charcoal is a solid fuel."
      },
      {
        "title": "Our landlord wants proof of service. Can you send it?",
        "body": "Yes. You receive a dated record you can forward, or we can copy the landlord if you ask."
      },
      {
        "title": "Do bakeries need a suppression system?",
        "body": "It depends on the equipment. Cooking that makes grease-laden vapor needs one. We can look and advise."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Watertown kitchen.",
    "coverage": "ZIP codes served: 02472",
    "nearby": [
      {
        "slug": "cambridge",
        "name": "Cambridge"
      },
      {
        "slug": "newton",
        "name": "Newton"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "brighton",
        "name": "Brighton"
      }
    ]
  },
  "west-end": {
    "title": "Hood Cleaning & Fire Inspection in the West End, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in the West End, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in the West End",
    "lead": "When TD Garden fills, West End kitchens go from calm to packed. We plan service around the event calendar.",
    "image": {
      "src": "/service-areas-images/service-areas/west-end.jpg",
      "width": 1196,
      "height": 796,
      "alt": "The Zakim Bridge beside the West End of Boston",
      "caption": [
        {
          "text": "The Zakim Bridge beside the West End of Boston. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Zakim_Bridge_and_railroad_bridge_Boston_P1010835.jpg"
        },
        {
          "text": ": NewtonCourt, "
        },
        {
          "text": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in the West End, Boston, MA.",
    "localTitle": "Game nights and concerts by the Garden",
    "paragraphs": [
      "The Zakim Bridge frames the neighborhood, and TD Garden sets its pace. Celtics, Bruins and concert nights push grills and fryers to the limit for a few intense hours.",
      "Hospital and office crowds fill the gaps. We aim for off-nights and early mornings, and we note every hood and fan separately."
    ],
    "highlight": "Worth checking for West End kitchens",
    "highlightRow": 1,
    "rules": {
      "title": "Working under Boston Fire Department rules",
      "body": "The West End falls under the Boston Fire Department, which adds city rules to the state fire code. If a hood system needs a repair under NFPA 96, you get a written deficiency report, and a copy goes to the city’s Fire Prevention Division. We handle that paperwork and add it to your file."
    },
    "streetsTitle": "Restaurant streets we serve in the West End",
    "streets": [
      {
        "title": "Causeway Street",
        "body": "Large restaurants and food halls at the Garden’s door."
      },
      {
        "title": "Canal Street",
        "body": "Sports bars and grills packed on event nights."
      },
      {
        "title": "Friend and Portland Streets",
        "body": "Pubs and lunch kitchens in the Bulfinch Triangle."
      },
      {
        "title": "Cambridge Street",
        "body": "Quick service near Massachusetts General Hospital."
      }
    ],
    "faqTitle": "Questions from West End kitchens",
    "faq": [
      {
        "title": "Can you work around the Garden schedule?",
        "body": "Yes. We check the event dates with you before we book."
      },
      {
        "title": "Do event-night charbroilers change our hood schedule?",
        "body": "They can. Charbroiling is listed as high volume, which calls for inspection every three months."
      },
      {
        "title": "What happens if a suppression tag expires?",
        "body": "Call us right away. Suppression systems are due every six months, and we will arrange the earliest visit we can."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your West End kitchen.",
    "coverage": "ZIP codes served: 02114",
    "nearby": [
      {
        "slug": "north-end",
        "name": "North End"
      },
      {
        "slug": "beacon-hill",
        "name": "Beacon Hill"
      },
      {
        "slug": "downtown-financial-district",
        "name": "Downtown Boston"
      },
      {
        "slug": "cambridge",
        "name": "Cambridge"
      }
    ]
  },
  "weymouth": {
    "title": "Hood Cleaning & Fire Inspection in Weymouth, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Weymouth, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Weymouth",
    "lead": "Weymouth’s four villages are full of family restaurants, bars and healthcare kitchens. We make fire safety one short call.",
    "image": {
      "src": "/service-areas-images/service-areas/weymouth.jpg",
      "width": 1196,
      "height": 796,
      "alt": "Columbian Square in South Weymouth, Massachusetts",
      "caption": [
        {
          "text": "Columbian Square in South Weymouth, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:South_Weymouth%2C_Massachusetts.jpg"
        },
        {
          "text": ": Quintin Soloviev, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Weymouth, MA.",
    "localTitle": "Four villages, one easy plan",
    "paragraphs": [
      "Abigail Adams was born in Weymouth, and the town’s villages still have their own main streets. Columbian Square and Weymouth Landing both have busy restaurant clusters.",
      "South Shore Hospital makes healthcare a big part of town. In care settings we agree on containment, timing and records with your team first."
    ],
    "highlight": "Worth checking for Weymouth kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Weymouth",
    "streets": [
      {
        "title": "Columbian Square",
        "body": "South Weymouth’s restaurants and cafés."
      },
      {
        "title": "Weymouth Landing",
        "body": "Dining beside the Greenbush train."
      },
      {
        "title": "Washington Street (Route 53)",
        "body": "Family restaurants, chains and takeout."
      },
      {
        "title": "Main Street (Route 18)",
        "body": "Quick service and larger kitchens."
      }
    ],
    "faqTitle": "Questions from Weymouth kitchens",
    "faq": [
      {
        "title": "Do you understand healthcare survey needs?",
        "body": "Yes. We focus on clear, organized records that facility teams can hand over."
      },
      {
        "title": "Can you check extinguishers across a whole building?",
        "body": "Yes. Send the count and a floor plan if you have one."
      },
      {
        "title": "Can you quote a bar with a small kitchen?",
        "body": "Yes. Small kitchens are welcome."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Weymouth kitchen.",
    "coverage": "ZIP codes served: 02188, 02189, 02190, 02191",
    "nearby": [
      {
        "slug": "braintree",
        "name": "Braintree"
      },
      {
        "slug": "quincy",
        "name": "Quincy"
      },
      {
        "slug": "plymouth",
        "name": "Plymouth"
      },
      {
        "slug": "brockton",
        "name": "Brockton"
      }
    ]
  },
  "woburn": {
    "title": "Hood Cleaning & Fire Inspection in Woburn, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Woburn, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Woburn",
    "lead": "Woburn sits where I-93 meets Route 128, so its restaurants never lack customers. We make sure they never lack current tags.",
    "image": {
      "src": "/service-areas-images/service-areas/woburn.jpg",
      "width": 938,
      "height": 703,
      "alt": "Woburn Public Library in Woburn, Massachusetts",
      "caption": [
        {
          "text": "Woburn Public Library in Woburn, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Woburn%2C_Massachusetts%2C_Library_with_statue_of_Benjamin_Thompson.JPG"
        },
        {
          "text": ": Daderot, "
        },
        {
          "text": "CC BY-SA 3.0",
          "href": "https://creativecommons.org/licenses/by-sa/3.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Woburn, MA.",
    "localTitle": "Busy corners around a historic center",
    "paragraphs": [
      "Woburn’s public library is an H. H. Richardson masterpiece, with a statue of hometown scientist Benjamin Thompson out front. The center, the hotels and the business parks all have kitchens close by.",
      "Hotels and function rooms cook in bursts. We base your plan on real use, not guesswork."
    ],
    "highlight": "Worth checking for Woburn kitchens",
    "highlightRow": 2,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Woburn",
    "streets": [
      {
        "title": "Main Street",
        "body": "Downtown restaurants, pubs and bakeries around the common."
      },
      {
        "title": "Washington Street",
        "body": "Chains and family dining near I-93."
      },
      {
        "title": "Montvale Avenue",
        "body": "Quick service and hotel kitchens."
      },
      {
        "title": "Commerce Way and Mishawum Road",
        "body": "Restaurants and hotels by Route 128."
      }
    ],
    "faqTitle": "Questions from Woburn kitchens",
    "faq": [
      {
        "title": "Our function kitchen is only busy on weekends. What applies?",
        "body": "The hood interval depends on how much you cook. We will review your events and set a sensible date."
      },
      {
        "title": "Do hotel extinguishers count too?",
        "body": "We can include every extinguisher in the building, not just the kitchen. Give us the count."
      },
      {
        "title": "How fast can you send a report?",
        "body": "You get a record for each visit. Tell us if you need it for a specific inspection date."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Woburn kitchen.",
    "coverage": "ZIP codes served: 01801",
    "nearby": [
      {
        "slug": "burlington",
        "name": "Burlington"
      },
      {
        "slug": "medford",
        "name": "Medford"
      },
      {
        "slug": "malden",
        "name": "Malden"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      }
    ]
  },
  "worcester": {
    "title": "Hood Cleaning & Fire Inspection in Worcester, MA",
    "description": "One call for hood cleaning, fire extinguisher and suppression inspections in Worcester, MA. We keep your tracker and records current. Free quote.",
    "heading": "Kitchen hood cleaning and fire inspections in Worcester",
    "lead": "Worcester has one of the largest restaurant scenes in Massachusetts. Shrewsbury Street alone is home to more than 40 places to eat.",
    "image": {
      "src": "/service-areas-images/service-areas/worcester.jpg",
      "width": 1064,
      "height": 796,
      "alt": "Union Station in Worcester, Massachusetts",
      "caption": [
        {
          "text": "Union Station in Worcester, Massachusetts. "
        },
        {
          "text": "Photo",
          "href": "https://commons.wikimedia.org/wiki/File:Worcester_Union_Station_in_the_morning_July_2025.jpg"
        },
        {
          "text": ": 4300streetcar, "
        },
        {
          "text": "CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "text": ", cropped."
        }
      ]
    },
    "intro": "You run the kitchen. Boston Hood and Duct looks after the fire safety dates for restaurants in Worcester, MA.",
    "localTitle": "Restaurant Row, the Canal District and Polar Park",
    "paragraphs": [
      "Polar Park, home of the Worcester Red Sox, has helped turn the Canal District into a year-round dining destination. Historic Union Station and Shrewsbury Street’s Restaurant Row are close by, and the city is also famous for its classic diners.",
      "Colleges and hospitals add large kitchens that rarely stop. We can phase work by kitchen or by hood, so meal service continues while each system is inspected and documented."
    ],
    "highlight": "Worth checking for Worcester kitchens",
    "highlightRow": 1,
    "rules": null,
    "streetsTitle": "Restaurant streets we serve in Worcester",
    "streets": [
      {
        "title": "Shrewsbury Street",
        "body": "Worcester’s Restaurant Row, from diners and pizzerias to steakhouses."
      },
      {
        "title": "Water Street and Green Street",
        "body": "Canal District restaurants, bars and food halls near Polar Park."
      },
      {
        "title": "Highland Street",
        "body": "Casual and late-night kitchens near the colleges."
      },
      {
        "title": "Park Avenue",
        "body": "Neighborhood restaurants, takeout and chains across the west side."
      }
    ],
    "faqTitle": "Questions from Worcester kitchens",
    "faq": [
      {
        "title": "Can you schedule around WooSox home games?",
        "body": "Yes. Send your busiest dates and we will look for a gap in the home schedule."
      },
      {
        "title": "We run a 24-hour hospital kitchen. What interval applies?",
        "body": "24-hour cooking is listed as high volume, so inspection is due every three months. Work can be phased to keep service running."
      },
      {
        "title": "Do diners need the same service as larger restaurants?",
        "body": "The system is smaller but the rules are the same. A busy flat-top and fryer in a compact space can build up grease quickly."
      }
    ],
    "cta": "Send your address, a photo of the hood and your extinguisher count. We will reply with a clear quote and one simple plan for your Worcester kitchen.",
    "coverage": "ZIP codes served: 01602, 01603, 01604, 01605, 01606, 01607, 01608, 01609, 01610, 01655",
    "nearby": [
      {
        "slug": "springfield",
        "name": "Springfield"
      },
      {
        "slug": "waltham",
        "name": "Waltham"
      },
      {
        "slug": "lowell",
        "name": "Lowell"
      },
      {
        "slug": "newton",
        "name": "Newton"
      }
    ]
  }
};
