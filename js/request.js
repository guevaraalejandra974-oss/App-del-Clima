const key = 'a8463dbc45101488e8842899cad7f97f';

const requestCity = async (city) => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=es`);
    return await res.json();
}

const requestForecast = async (city) => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}&lang=es`);
    return await res.json();
}