[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=20726701)
# Trabalho Prático 05 - Semanas 7 e 8

**Páginas de detalhes dinâmicas**

Nessa etapa, vamos evoluir o trabalho anterior, acrescentando a página de detalhes, conforme o  projeto escolhido. Imagine que a página principal (home-page) mostre um visão dos vários itens que existem no seu site. Ao clicar em um item, você é direcionado pra a página de detalhes. A página de detalhe vai mostrar todas as informações sobre o item do seu projeto. seja esse item uma notícia, filme, receita, lugar turístico ou evento.

Leia o enunciado completo no Canvas. 

**IMPORTANTE:** Assim como informado anteriormente, capriche na etapa pois você vai precisar dessa parte para as próximas semanas. 

**IMPORTANTE:** Você deve trabalhar e alterar apenas arquivos dentro da pasta **`public`,** mantendo os arquivos **`index.html`**, **`styles.css`** e **`app.js`** com estes nomes, conforme enunciado. Deixe todos os demais arquivos e pastas desse repositório inalterados. **PRESTE MUITA ATENÇÃO NISSO.**

## Informações Gerais

- Nome: Alex de Castro Mendes Marques
- Matricula: 789896
- Proposta de projeto escolhida: Site de mangás
- Breve descrição sobre seu projeto: Contem a entidade principal de titulos de mangás e seus capitulos como entidade secundária.

## Print da Home-Page

![Print da Home](public/assets/img/home.png)

## Print da página de detalhes do item

![Print dos Detalhes](public/assets/img/detalhes.png)

## Cole aqui abaixo a estrutura JSON utilizada no app.js

```javascript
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
            { "capitulo": "Chapter 379", "data": "2025-10-24" }
        ]
    },
    {
        "id": 2,
        "titulo": "One Piece",
        "autor": "Eiichiro Oda",
        "sinopse": "A história segue as aventuras de Monkey D. Luffy, um garoto cujo corpo ganhou as propriedades de borracha após comer uma Fruta do Diabo. Com sua tripulação, os Piratas do Chapéu de Palha, Luffy explora a Grand Line em busca do tesouro supremo do mundo, conhecido como 'One Piece', para se tornar o próximo Rei dos Piratas.",
        "capa": "https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_.jpg",
        "generos": ["Aventura", "Comédia", "Ação", "Shonen"],
        "destaque": false,
        "lancamentos": [
            { "capitulo": "Chapter 1128", "data": "2025-10-06" },
            { "capitulo": "Chapter 1129", "data": "2025-10-13" }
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
            { "capitulo": "Chapter 276", "data": "2025-10-12" }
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
            { "capitulo": "Chapter 181", "data": "2025-10-15" }
        ]
    },
    {
        "id": 5,
        "titulo": "Solo Leveling",
        "autor": "Chugong",
        "sinopse": "In a world where hunters battle monsters that threaten humanity, Jinwoo uses the unique \"System\" to become incredibly powerful, navigating the complexities of his newfound abilities, fighting increasingly dangerous foes, and uncovering the truth behind the dungeons and the System itself.",
        "capa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjjydKUpH1rz3V2N2oTcKX7O3QIMkH_-xqqw&s",
        "generos": ["Action", "Fantasy", "Adventure"],
        "destaque": true,
        "lancamentos": [
            { "capitulo": "Chapter 110", "data": "2024-09-20" }
        ]
    }
];
```