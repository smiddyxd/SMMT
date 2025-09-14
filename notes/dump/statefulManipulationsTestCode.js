import { sortDomainsAndTheirContents, reconstructDomains } from '../helpers'

export default (state, action) => {
  state.domains = sortDomainsAndTheirContents(state.domains)

  let altered = state.domains
    .map(domain => {
      if (domain.name === 'cats') {
        return {
          ...domain,
          subreddits: [
            ...domain.subreddits,
            {
              "name": "OddlySatisfying",
              "manual": true,
              "used": true,
              "linkedFrom": []
            }
          ]
        }
      }
      return domain
    })
  console.log('altered', altered)

  let reconstructed = reconstructDomains(altered)
  reconstructed = sortDomainsAndTheirContents(reconstructed)
  console.log('reconstructed', reconstructed)
  console.log('m', test2)
  let sortedTest1 = sortDomainsAndTheirContents(test2)
  console.log('equal', JSON.stringify(reconstructed) === JSON.stringify(sortedTest1))
}

// 1 add oddlysatisfying to catsOnly
const test1 = [
  {
    "name": "all",
    "description": "all domains linked into one",
    "linkedTo": [
      "animals",
      "catsOnly",
      "dogsOnly",
      "visuallyAppealing"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "catpics",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "catsOnly",
          "visuallyAppealing"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      }
    ]
  },
  {
    "name": "allAnimals",
    "description": "animals in general + specific animals",
    "linkedTo": [
      "animals",
      "cats",
      "catsOnly",
      "dogsOnly"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals",
          "cats"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals",
          "cats"
        ]
      },
      {
        "name": "catpics",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "cats",
          "catsOnly"
        ]
      },
      {
        "name": "catvideos",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "cats",
          "catsOnly"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "cats",
          "catsOnly"
        ]
      }
    ]
  },
  {
    "name": "allAnimals2",
    "description": "allAnimals2 desc",
    "linkedTo": [
      "allAnimals"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "catpics",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      }
    ]
  },
  {
    "name": "animals",
    "description": "animals in general",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "aww",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "cats",
    "description": "cats and general animals",
    "linkedTo": [
      "animals",
      "catsOnly"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "catpics",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      }
    ]
  },
  {
    "name": "catsOnly",
    "description": "only cats",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "catpics",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "OddlySatisfying",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "dogs",
    "description": "dogs and general animals",
    "linkedTo": [
      "animals",
      "dogsOnly"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      }
    ]
  },
  {
    "name": "dogsOnly",
    "description": "only dogs",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "rarepuppers",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "shiba",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "visuallyAppealing",
    "description": "visually appealing",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "OddlySatisfying",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  }
]
// 2 add oddlysatisfying to cats
const test2 = [
  {
    "name": "all",
    "description": "all domains linked into one",
    "linkedTo": [
      "animals",
      "catsOnly",
      "dogsOnly",
      "visuallyAppealing"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "catpics",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "visuallyAppealing"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      }
    ]
  },
  {
    "name": "allAnimals",
    "description": "animals in general + specific animals",
    "linkedTo": [
      "animals",
      "cats",
      "catsOnly",
      "dogsOnly"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals",
          "cats"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals",
          "cats"
        ]
      },
      {
        "name": "catpics",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "cats",
          "catsOnly"
        ]
      },
      {
        "name": "catvideos",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "cats",
          "catsOnly"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "cats"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      }
    ]
  },
  {
    "name": "allAnimals2",
    "description": "allAnimals2 desc",
    "linkedTo": [
      "allAnimals"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "catpics",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "allAnimals"
        ]
      }
    ]
  },
  {
    "name": "animals",
    "description": "animals in general",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "aww",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "cats",
    "description": "cats and general animals",
    "linkedTo": [
      "animals",
      "catsOnly"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "catpics",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": [
          "catsOnly"
        ]
      },
      {
        "name": "OddlySatisfying",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "catsOnly",
    "description": "only cats",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "catpics",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "catvideos",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "dogs",
    "description": "dogs and general animals",
    "linkedTo": [
      "animals",
      "dogsOnly"
    ],
    "subreddits": [
      {
        "name": "animalsBeingJerks",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "aww",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "animals"
        ]
      },
      {
        "name": "rarepuppers",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      },
      {
        "name": "shiba",
        "manual": false,
        "used": true,
        "linkedFrom": [
          "dogsOnly"
        ]
      }
    ]
  },
  {
    "name": "dogsOnly",
    "description": "only dogs",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "rarepuppers",
        "manual": true,
        "used": true,
        "linkedFrom": []
      },
      {
        "name": "shiba",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  },
  {
    "name": "visuallyAppealing",
    "description": "visually appealing",
    "linkedTo": [],
    "subreddits": [
      {
        "name": "OddlySatisfying",
        "manual": true,
        "used": true,
        "linkedFrom": []
      }
    ]
  }
]
