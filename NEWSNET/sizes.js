module.exports = {

    'inside-full-top': {
        sizes: {
            dfp: [[760, 190], [300, 250], [320, 155], [1200, 250], [300, 200], [320, 416], [994, 233]],
            appnexus: [[760, 190], [300, 250], [300, 200], [320, 155], [320, 416], [994, 233]]
        },

        forcedSizes: {
            all: [],
            mobile: [],
            desktop: [[728, 90]]
        },
        blockedSizes: {
            dfp: [[994, 500], [994, 560], [994, 118], [728, 90]],
            appnexus: [[994, 500], [994, 560], [994, 118], [728, 90], [760, 190]]
        }
    },

    'inside-full': {
        sizes: {
            dfp: [[320, 416], [300, 600], [760, 420], [300, 600], [320, 480], [994, 500], [320, 481], [320, 480], [994, 501]],
            appnexus: [[320, 416], [300, 600], [994, 500], [320, 481], [320, 480], [994, 501], [994, 251], [300, 251]]
        },
        forcedSizes: {
            all: [[300, 250]],
            mobile: [[320, 569], [371, 660], [338, 600]],
            desktop: []
        }
    },

    // DASB-6537 app slot limited to a max height of 160px, the forced sizes of inside-full are cleared
    // TOTM adds 1x1 and fluid to the GAM request anyway
    'inside-full-app': {
        overwrites: 'inside-full',
        sizes: {
            dfp: [[320, 160], [320, 155], [320, 64], [320, 50]],
            appnexus: [[320, 160], [320, 155], [320, 64], [320, 50]]
        },
        forcedSizes: {
            all: [],
            mobile: [],
            desktop: []
        }
    },

    'inside-full-pos1': {
        extends: 'inside-full',
        options: {
            explicit: true // this config will only work for pos1 not for pos10 or pos11
        },
        sizes: {
            dfp: [[994, 560], [300, 200]],
            appnexus: [[994, 560], [300, 200]]
        }
    },
    'inside-video-pos': {
        sizes: {
            dfp: [[300,600], [300,250], [320,416], [320,480], [320,481],[320,569], [371,660], [338,600]],
            appnexus: [[300,600], [300,250], [320,416], [320,480], [320,481],[320,569], [371,660], [338,600]]
        },

    },

    'inside-full-content': {
        sizes: {
            dfp: [[300, 250], [320, 416], [300, 600], [994, 500], [320, 481], [320, 480], [994, 501]],
            appnexus: [[300, 250], [320, 416], [300, 600], [994, 500], [320, 481], [320, 480], [994, 501], [994, 251], [300, 251]]
        },

        forcedSizes: {
            all: [],
            mobile: [[320, 569],[371, 660], [338, 600]],
            desktop: [[300, 250]]
        }
    },
    'inside-full-content-pos1': {
        extends: 'inside-full-content',
        options: {
            explicit: true // this config will only work for pos1 not for pos10 or pos11
        },
        sizes: {
            dfp: [[994, 560], [300, 200]],
            appnexus: [[994, 560], [300, 200]]
        }
    },
    // DASB-6392 the P4 and Nau special formats on 320x481 (mobile) and 994x501 (desktop) clash with the paywall below the article
    'inside-full-content-end': {
        extends: 'inside-full-content',
        blockedSizes: {
            dfp: [[320, 481], [994, 501]],
            appnexus: [[320, 481], [994, 501]]
        }
    },

    'outside-right': {
        sizes: {
            dfp: [[500, 1000]],
            appnexus: [[500, 1000]]
        }
    },

    'outside-left': {

        sizes: {
            dfp: [[160, 600],[300, 600]],
            appnexus: [[160, 600],[300, 600]]
        }
    },


    'inside-half': {
        sizes: {
            dfp: [[640, 400]],
            appnexus: [[640, 400]]
        }
    },

    'content-ad': {
        sizes: {
            dfp: [[1, 1]],
            appnexus: []
        }
    },

    'paid-inside': {
        sizes: {
            dfp: [[1, 1]],
            appnexus: []
        }
    },

    'inside-full-recommender': {
        sizes: {
            dfp: [],
            appnexus: []
        }
    },

    'inside-quarter': {
        sizes: {
            dfp: [[926, 380], [447, 380], [287, 320], [320, 380], [728, 250], [300, 416], [300, 250]],
            appnexus: []
        }
    },

    // DASB-6434 320x481 (mobile) and 994x501 (desktop) are not wanted in the comments either, 994x501 still came through on the tablet app
    'inside-full-comment': {
        extends: 'inside-full',
        blockedSizes: {
            dfp: [[320,481], [994, 501], [320, 480],[960,800],[828,910]],
            appnexus: [[320,481], [994, 501], [320, 480] ,[960,800],[828,910]]
        }
    },
}
