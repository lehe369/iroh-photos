# Open UI: reference library for IROH

Source: https://github.com/21ar/open-ui (gallery: https://openui.lol)

It is a collection of recorded app interactions, each with a written guide. It is not a component package:
there is nothing to install or import. It has no licence file and the recordings show other companies' apps,
so never copy its videos, images or logos into the site. Use the behaviour only, in IROH's own style.

## Look something up

    ./design/open-ui/find.sh carousel        # list interactions with a tag
    ./design/open-ui/find.sh 1266376332      # read one guide

## Used on the site (`site/iroh-buy.js`)

| Element | Reference | What was taken |
| --- | --- | --- |
| 50 g / 100 g selector | 1304148941 Apple AirPods, 1084764030 Airbnb | one highlight that slides |
| Price | open-ui tag "counter" | only the changed digits move; total follows quantity |
| Have it delivered | 1266376332 Shop | press state, label fades to its new text |

Rules: keep IROH colours and fonts, no bounce, respect reduced motion, keep keyboard access.
