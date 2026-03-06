const config = {
    // AUTHENTICATION (REQUIRED)
    "token": "z@i!TOIu&Z^xf04qv*tk^3yYa83RFv!BR56cFWIUWgvgnCqfJpEfSKqo4wPJg&v46wuKHoJr!q0xaspREhxoOTOtrLo41Hr4I6KFdSYQiuhxO$juLS6EEebIGYBBHct!",
    "webhookURL": "https://discord.com/api/webhooks/1479606923904159867/1YnpnCZi5gHmc-Nx3GzvkD_3LvzDodgCcY7ajvsOWALkbloW8FXOOdYEBTPmmapfMjmW",

    // WEBHOOK USER (OPTIONAL)
    "overrideUsername": null,
    "overrideAvatarURL": null,

    "colors": {
        "success": "#6ab183",
        "error": "#d85a4b",
        "none": "#777f8d"
    },

    "emojis": {
        "success": "<:green_tick:1365702693326422026>",
        "error": "<:red_tick:1365702694727188491>",
        "none": "<:gray_tick:1365702690985738390>"
    },

    // ADVANCED CONFIGURATION (OPTIONAL) - DO NOT CHANGE THESE CONFIGURATIONS UNLESS YOU KNOW WHAT YOU'RE DOING
    "gatewayURL": "wss://api.mongoosee.com/solsstattracker/v2/gateway",

    "maxReconnectInterval": 120000,
    "reconnectOnDuplicateConnection": false, // If true, forces a reconnect attempt on a duplicate connection error, this may cause a reconnection loop.
    
    "verboseLogging": true, // If true, logs automated events like connection status, user events are logged regardless of this setting.

    "trackedUsers": [
    "WojciechCeirowski",
    "Flopppppppy123"
],
};

module.exports = config;