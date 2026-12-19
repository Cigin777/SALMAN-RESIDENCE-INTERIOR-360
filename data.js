var APP_DATA = {
  "scenes": [
    {
      "id": "0-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.6484428703499177,
          "pitch": 0.365679487297502,
          "rotation": 0,
          "target": "1-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-kitchen",
      "name": "KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.01507057988504279,
        "pitch": 0.07594335773297445,
        "fov": 0.8505656422647979
      },
      "linkHotspots": [
        {
          "yaw": 1.6814594511232102,
          "pitch": -0.0007542343796220763,
          "rotation": 0,
          "target": "0-dining"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.898593532684206,
          "pitch": 0.11883606610598285,
          "title": "WORKAREA",
          "text": "<br>"
        }
      ]
    }
  ],
  "name": "SALMANEEEY",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
