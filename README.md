<div align="center">

# 🌾 Prakriti

**Know your crop better.**

A crop and soil care companion for Indian farmers.

![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)
![Express 5](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/Templates-EJS-a91e50)
[![MIT License](https://img.shields.io/badge/License-MIT-7e7b55)](LICENSE)

![Prakriti home page](docs/home.jpg)

</div>

Prakriti (Sanskrit for *nature*) suggests crops for your state, gives practical steps for common soil problems, shows what plant diseases look like, and keeps a diary of your farm work.

## Features

| | |
|---|---|
| 🗺️ **Crop suggestions** | Pick one of 16 Indian states and see three crops suited to it. |
| 🌱 **Soil advice** | Get steps for 10 soil issues. Where it matters, the advice changes with the crop: tea likes acidic soil, so Prakriti won't tell you to lime it. |
| 🍂 **Disease guide** | Compare photos of six common diseases and pests, with signs and actions. |
| 📒 **Farm diary** | Log daily work, see a summary and download it as a text report. Entries stay in your browser. |

![Soil advice for tea in Assam](docs/advice.jpg)

## Quick start

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/AspectCR07/Prakriti-Farmer_app.git
cd Prakriti-Farmer_app
npm install
npm start
```

Open <http://localhost:3000>. To use another port, set the `PORT` environment variable.

| Command | What it does |
|---|---|
| `npm start` | Runs the app |
| `npm run dev` | Runs the app and restarts it when server files change |
| `npm test` | Runs the tests |

## API

```http
GET /api/advice?state=Assam&crop=Tea&issue=acidic
```

Returns `state`, `crop`, `issue`, `summary`, `steps` and `cropNote` (which can be `null`) as JSON. An invalid combination returns status 400 with an `error` message.

Issue values: `acidic`, `alkaline`, `compacted`, `erosion`, `dry`, `nutrient`, `weeds`, `drought`, `hardpan`, `cracked`.

## Project structure

```text
server.js             Express app and routes
lib/data.js           States, crops, soil issues and diseases
lib/advice.js         Matches advice to the crop and issue
views/index.ejs       Page template
public/               Styles, browser scripts and photos
test/app.test.js      Tests
```

To add a state, crop, issue or disease, edit `lib/data.js`. The page picks it up after a restart, and the tests flag missing crop profiles and photos.

## Good to know

Prakriti gives general guidance, not a diagnosis. Crop suggestions are a short list for each state, and pH ranges are approximate. Before applying lime, gypsum, fertiliser or pesticide, get a soil test and talk to your local [Krishi Vigyan Kendra](https://kvk.icar.gov.in).

## License

The code is released under the [MIT License](LICENSE), © 2026 Mitthilesh.

The photos are not covered by the MIT License. They were resized and compressed, and keep their own licenses:

| Photo | Credit | License |
|---|---|---|
| Hero field | [Arno Smit](https://commons.wikimedia.org/wiki/File:Arno_Smit_2016_(Unsplash).jpg) | CC0 |
| Tomatoes | [Unsplash](https://images.unsplash.com/photo-1534940519139-f860fb3c6e38) | [Unsplash License](https://unsplash.com/license) |
| Downy mildew | [Lucyin](https://commons.wikimedia.org/wiki/File:Mildiou_vegne_foye_blancåsse_plake.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Fusarium wilt | [Scot Nelson](https://commons.wikimedia.org/wiki/File:Panama_disease_Banana_2.jpg) | CC0 |
| Mosaic virus | [DieterO](https://commons.wikimedia.org/wiki/File:Gurkenmosaikvirus.JPG) | Public domain |
| Nematodes | [Plant pests and diseases](https://commons.wikimedia.org/wiki/File:Tomato_(Solanum_lycopersicum)-_Galling_from_root-knot_nematodes.jpg) | CC0 |
| Powdery mildew | [M.E. Bartolo, Bugwood.org](https://commons.wikimedia.org/wiki/File:Cucumis_melo_-_powdery_mildews_(Family_Erysiphaceae)-M.E._Bartolo,_Bugwood.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Black spot | [Stephen James McWilliam](https://commons.wikimedia.org/wiki/File:Diplocarpon_rosae_149161411.jpg) | CC0 |
