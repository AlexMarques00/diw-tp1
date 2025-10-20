const mangas = [
    {
        "id": 1,
        "titulo": "Berserk",
        "autor": "Kentaro Miura",
        "sinopse": "Guts, um ex-mercenário agora marcado para a morte, é condenado a ser caçado por demônios até o dia de sua morte. Ele embarca em uma jornada para desafiar seu terrível destino, enquanto ondas de bestas o perseguem implacavelmente.",
        "capa": "https://m.media-amazon.com/images/M/MV5BOTY0ZGMwZmEtNDVmMy00OWJmLWFlNjEtMGZkNTdlN2EzOWVmXkEyXkFqcGc@._V1_.jpg",
        "generos": ["Ação", "Aventura", "Fantasia Sombria", "Seinen"],
        "destaque": false,
        "lancamentos": [
            { "capitulo": "Chapter 378", "data": "2025-09-26" },
            { "capitulo": "Chapter 379", "data": "2025-10-24" },
            { "capitulo": "Chapter 380", "data": "2025-11-28" }
        ]
    },
    {
        "id": 2,
        "titulo": "One Piece",
        "autor": "Eiichiro Oda",
        "sinopse": "A história segue as aventuras de Monkey D. Luffy, um garoto cujo corpo ganhou as propriedades de borracha após comer uma Fruta do Diabo. Com sua tripulação, os Piratas do Chapéu de Palha, Luffy explora a Grand Line em busca do tesouro supremo do mundo, conhecido como 'One Piece', para se tornar o próximo Rei dos Piratas.",
        "capa": "https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_.jpg",
        "generos": ["Aventura", "Comédia", "Ação", "Shonen"],
        "destaque": true,
        "lancamentos": [
            { "capitulo": "Chapter 1128", "data": "2025-10-06" },
            { "capitulo": "Chapter 1129", "data": "2025-10-13" },
            { "capitulo": "Chapter 1130", "data": "2025-10-20" }
        ]
    },
    {
        "id": 3,
        "titulo": "Jujutsu Kaisen",
        "autor": "Gege Akutami",
        "sinopse": "Yuji Itadori é um estudante do ensino médio que vive com seu avô. Apesar de seu talento atlético, ele evita a equipe de atletismo e se junta ao Clube de Pesquisa Oculta. Após a morte de seu avô, ele encontra Megumi Fushiguro, um feiticeiro que o informa sobre um talismã amaldiçoado de alta periculosidade em sua escola.",
        "capa": "https://m.media-amazon.com/images/I/81P23TTEAKL._UF1000,1000_QL80_.jpg",
        "generos": ["Ação", "Fantasia Sombria", "Sobrenatural", "Shonen"],
        "destaque": true,
        "lancamentos": [
            { "capitulo": "Chapter 275", "data": "2025-10-05" },
            { "capitulo": "Chapter 276", "data": "2025-10-12" },
            { "capitulo": "Chapter 277", "data": "2025-10-19" }
        ]
    },
    {
        "id": 4,
        "titulo": "Chainsaw Man",
        "autor": "Tatsuki Fujimoto",
        "sinopse": "Denji é um jovem pobre que fará qualquer coisa por dinheiro, até mesmo caçar demônios com seu cão-demônio de estimação, Pochita. Ele é um homem simples com sonhos simples, afogado em uma montanha de dívidas. Mas sua vida triste vira de cabeça para baixo quando ele é traído por alguém em quem confiava.",
        "capa": "https://upload.wikimedia.org/wikipedia/en/thumb/2/24/Chainsawman.jpg/250px-Chainsawman.jpg",
        "generos": ["Ação", "Comédia de Terror", "Fantasia Sombria", "Shonen"],
        "destaque": true,
        "lancamentos": [
            { "capitulo": "Chapter 180", "data": "2025-10-01" },
            { "capitulo": "Chapter 181", "data": "2025-10-15" },
            { "capitulo": "Chapter 182", "data": "2025-10-29" }
        ]
    },
    {
        "id": 5,
        "titulo": "Solo Leveling",
        "autor": "Chugong",
        "sinopse": "Em um mundo onde caçadores lutam contra monstros que ameaçam a humanidade, Jinwoo usa o \"Sistema\" único para se tornar incrivelmente poderoso, navegando pelas complexidades de suas habilidades recém-descobertas, lutando contra inimigos cada vez mais perigosos e descobrindo a verdade por trás das dungeons e do próprio Sistema.",
        "capa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjjydKUpH1rz3V2N2oTcKX7O3QIMkH_-xqqw&s",
        "generos": ["Action", "Fantasy", "Adventure"],
        "destaque": true,
        "lancamentos": [
            { "capitulo": "Chapter 110", "data": "2024-09-20" },
            { "capitulo": "Chapter 111", "data": "2024-09-27" }
        ]
    },
    {
        "id": 6,
        "titulo": "Attack on Titan",
        "autor": "Hajime Isayama",
        "sinopse": "Em um mundo onde a humanidade vive dentro de cidades cercadas por enormes muralhas que os protegem de gigantes humanoides devoradores de homens conhecidos como Titãs, Eren Yeager jura exterminar todos os Titãs após um deles causar a destruição de sua cidade natal e a morte de sua mãe.",
        "capa": "https://m.media-amazon.com/images/I/81dH7-pkjiL._AC_UF1000,1000_QL80_.jpg",
        "generos": ["Ação", "Fantasia Sombria", "Pós-apocalíptico"],
        "destaque": false,
        "lancamentos": [
            { "capitulo": "Chapter 138", "data": "2021-03-09" },
            { "capitulo": "Chapter 139", "data": "2021-04-09" }
        ]
    },
    {
        "id": 7,
        "titulo": "Vagabond",
        "autor": "Takehiko Inoue",
        "sinopse": "Uma recontagem ficcional da vida do lendário espadachim Miyamoto Musashi. A história segue sua jornada de um jovem selvagem e violento para um mestre espadachim calmo e iluminado, explorando temas de autodescoberta, violência e o significado da verdadeira força.",
        "capa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEaFLKnrOJVKZZDOif1hByV0tO91ZlUgJSVQ&s",
        "generos": ["Histórico", "Artes Marciais", "Seinen"],
        "destaque": true,
        "lancamentos": [
            { "capitulo": "Chapter 326", "data": "2015-03-19" },
            { "capitulo": "Chapter 327", "data": "2015-05-21" }
        ]
    },
    {
        "id": 8,
        "titulo": "Boku no Hero Academia",
        "autor": "Kōhei Horikoshi",
        "sinopse": "Em um mundo onde quase todos nascem com um superpoder chamado 'Individualidade', Izuku Midoriya sonha em se tornar um herói, apesar de ter nascido sem poderes. Sua vida muda quando ele encontra seu ídolo, All Might, que lhe concede sua própria individualidade.",
        "capa": "https://m.media-amazon.com/images/M/MV5BY2QzODA5OTQtYWJlNi00ZjIzLThhNTItMDMwODhlYzYzMjA2XkEyXkFqcGc@._V1_.jpg",
        "generos": ["Aventura", "Comédia", "Super-herói", "Shonen"],
        "destaque": false,
        "lancamentos": [
            { "capitulo": "Chapter 420", "data": "2025-10-10" },
            { "capitulo": "Chapter 421", "data": "2025-10-17" }
        ]
    },
    {
        "id": 9,
        "titulo": "Demon Slayer: Kimetsu no Yaiba",
        "autor": "Koyoharu Gotouge",
        "sinopse": "A história segue Tanjiro Kamado, um jovem que se torna um caçador de demônios depois que sua família é massacrada e sua irmã mais nova, Nezuko, é transformada em um demônio. Ele busca uma maneira de curar sua irmã e vingar sua família.",
        "capa": "https://br.web.img3.acsta.net/pictures/19/09/18/13/46/0198270.jpg",
        "generos": ["Ação", "Fantasia Sombria", "Aventura"],
        "destaque": false,
        "lancamentos": [
            { "capitulo": "Chapter 204", "data": "2020-05-11" },
            { "capitulo": "Chapter 205", "data": "2020-05-18" }
        ]
    }
];

function carregarCarrossel() {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    const mangasDestaque = mangas.filter(manga => manga.destaque === true);
    let htmlItensCarrossel = '';

    mangasDestaque.forEach((manga, index) => {
        const activeClass = index === 0 ? 'active' : '';
        htmlItensCarrossel += `
            <div class="carousel-item ${activeClass}" onclick="window.location.href='detalhe.html?id=${manga.id}'" style="cursor: pointer;">
                <img src="${manga.capa}" alt="Capa de ${manga.titulo}">
                <div class="carousel-info">
                    <h2>${manga.titulo}</h2>
                    <p class="author">Autor: ${manga.autor}</p>
                    <p class="synopsis">${manga.sinopse}</p>
                </div>
            </div>
        `;
    });
    track.innerHTML = htmlItensCarrossel;
}

function carregarLancamentos() {
    const grid = document.querySelector('.chapters-grid');
    if (!grid) return;

    grid.innerHTML = '';

    mangas.forEach(manga => {
        const chapterHTML = `
            <a href="detalhe.html?id=${manga.id}" class="chapter-link">
                <div class="chapter">
                    <img src="${manga.capa}" alt="Capa de ${manga.titulo}">
                    <div class="chapter-info">
                        <h3>${manga.titulo}</h3>
                        <p class="manga-title">${manga.lancamentos[0].capitulo}</p> 
                        <p class="release-date">Lançado em: ${manga.lancamentos[0].data}</p>
                    </div>
                </div>
            </a>
        `;
        grid.innerHTML += chapterHTML;
    });
}


function carregarDetalhesManga() {
    const container = document.getElementById('detalhes-manga-container');
    if (!container) return; 

    const urlParams = new URLSearchParams(window.location.search);
    const mangaId = urlParams.get('id');
    const manga = mangas.find(m => m.id == mangaId);

    if (manga) {
        document.title = manga.titulo; 
        container.innerHTML = `
            <div class="detalhes-capa">
                <img src="${manga.capa}" alt="Capa de ${manga.titulo}">
            </div>
            <div class="detalhes-info">
                <h1>${manga.titulo}</h1>
                <p class="autor">Por: ${manga.autor}</p>
                <div class="generos">
                    ${manga.generos.map(g => `<span>${g}</span>`).join('')}
                </div>
                <p class="sinopse">${manga.sinopse}</p>
            </div>
        `;

        const gridCapitulos = document.getElementById('capitulos-grid');
        if (gridCapitulos && manga.lancamentos.length > 0) {
            let capitulosHTML = '';
            manga.lancamentos.forEach(lancamento => {
                capitulosHTML += `
                    <div class="capitulo-item">
                        <span class="capitulo-nome">${lancamento.capitulo}</span>
                        <span class="capitulo-data">Lançado em: ${lancamento.data}</span>
                    </div>
                `;
            });
            gridCapitulos.innerHTML = capitulosHTML;
        }
    } else {
        container.innerHTML = "<h1>Mangá não encontrado.</h1>";
    }
}


document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.carousel-track')) { 
        carregarCarrossel();
        carregarLancamentos();

        const items = document.querySelectorAll('.carousel-item');
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const nextBtn = document.querySelector('.carousel-btn.next');
        let current = 0;

        function showItem(idx) {
            items.forEach((item, i) => {
                item.classList.toggle('active', i === idx);
            });
        }

        if (prevBtn && nextBtn && items.length > 0) {
            prevBtn.addEventListener('click', function() {
                current = (current - 1 + items.length) % items.length;
                showItem(current);
            });

            nextBtn.addEventListener('click', function() {
                current = (current + 1) % items.length;
                showItem(current);
            });
        }
    } else if (document.getElementById('detalhes-manga-container')) {
        carregarDetalhesManga();
    }
});