const fs = require('fs');

const comunas = fs.readFileSync('comunas.js', 'utf8').replace('export default chileCities;', '');

const baseScript = fs.readFileSync('script.js', 'utf8');
const regex = /\/\/ Base de datos de ciudades de Chile(.|\n)*?\};\n/g;

let newScript = baseScript.replace(regex, comunas + '\n');

// Extraer el código después de '// Variable para el control del reloj'
let scriptBodyRegex = /\/\/ Variable para el control del reloj(.|\n)*/g;
let bodyMatch = baseScript.match(scriptBodyRegex)[0];

const newDomLoaded = `
document.addEventListener("DOMContentLoaded", () => {
    const selector = document.getElementById("citySearch");
    const datalist = document.getElementById("cityOptionsList");

    // Populate initial giant list
    for (let key in chileCities) {
        if (!chileCities.hasOwnProperty(key)) continue;
        let option = document.createElement("option");
        option.value = chileCities[key].name;
        datalist.appendChild(option);
    }

    let timeoutId;
    selector.addEventListener("input", async (e) => {
        const query = e.target.value;
        const matchedKey = Object.keys(chileCities).find(k => chileCities[k].name.toLowerCase() === query.toLowerCase());
        
        if (matchedKey) {
            loadDataForCity(matchedKey);
            return;
        }

        if (query.length < 3) return;

        // Dynamic API search for any other place
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
            try {
                const res = await fetch(\`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(query)}&count=10&language=es&format=json\`);
                const data = await res.json();
                if (data.results) {
                    data.results.forEach(city => {
                        if (city.country_code !== "CL") return;
                        
                        const newKey = \`api_\${city.id}\`;
                        if (!chileCities[newKey]) {
                            // Automatically infer bg or use default
                            let tz = city.timezone || "America/Santiago";
                            // Special checks
                            if (city.admin1 && city.admin1.toLowerCase().includes("magallanes")) tz = "America/Punta_Arenas";
                            if (city.name.toLowerCase().includes("pascua") || city.name.toLowerCase().includes("rapa nui")) tz = "Pacific/Easter";

                            chileCities[newKey] = {
                                name: city.name + (city.admin1 ? \`, \${city.admin1}\` : ''),
                                lat: city.latitude,
                                lon: city.longitude,
                                tz: tz,
                                bg: "https://images.unsplash.com/photo-1518182170546-076616fdcbac?q=80&w=2000&auto=format&fit=crop"
                            };
                            let option = document.createElement("option");
                            option.value = chileCities[newKey].name;
                            datalist.appendChild(option);
                        }
                    });
                }
            } catch(e) {}
        }, 500);
    });

    loadDataForCity("santiago");
});
`;

let finalBody = bodyMatch.replace(/document\.addEventListener\("DOMContentLoaded"(.|\n)*/g, newDomLoaded);

fs.writeFileSync('script.js', comunas + '\n' + finalBody);
console.log("updated");
