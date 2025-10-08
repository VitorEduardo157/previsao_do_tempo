document.querySelector('#pesquisa').addEventListener('submit', async (event) => {
    event.preventDefault(); // Evita que a página recarregue ao enviar o formulário

    const cidade_nome = document.querySelector('#cidade_nome').value;
    
    // Se o campo estiver vazio, esconde as informações do clima e mostra um alerta
    if (!cidade_nome) {
        document.querySelector("#weather").classList.remove('show');
        showAlert('Digite o nome de uma cidade...');
        return;
    }

    const apiKey = '5f92716302f709a6378850c0240fed52';
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${cidade_nome}&appid=${apiKey}&units=metric&lang=pt_br`;

    // Faz a requisição para a API
    const results = await fetch(apiurl);
    const json = await results.json();

    // Se encontrou a cidade, mostra as informações do clima
    if (json.cod === 200){
        showInfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            desc: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity    
        });
    }else{
        // Se não encontrou, esconde as informações e mostra um alerta de erro
        document.querySelector("#weather").classList.remove('show');
        showAlert(`
            Não foi possível localizar...

            <img src="src/images/404.svg"/>
        `);
    }
});

// Função para mostrar as informações do clima na tela
function showInfo (json){
    showAlert(''); // Limpa qualquer alerta anterior
    document.querySelector('#weather').classList.add('show'); 
    document.querySelector('#titulo').textContent = `${json.city}, ${json.country}`;
    document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')} <sup>°C</sup>`;
    document.querySelector('#temp_description').textContent = json.desc;
    document.querySelector('#temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);
    document.querySelector('#temp_max').innerHTML = `${json.tempMax.toFixed(1).toString().replace('.', ',')} <sup>°C</sup>`;
    document.querySelector('#temp_min').innerHTML = `${json.tempMin.toFixed(1).toString().replace('.', ',')} <sup>°C</sup>`;
    document.querySelector('#humidity').textContent = `${json.humidity}%`;
    document.querySelector('#wind').textContent = `${json.windSpeed} km/h`;
}

// Função para mostrar alertas ou mensagens ao usuário
function showAlert(msg){
    document.querySelector('#alert').innerHTML = msg;
}