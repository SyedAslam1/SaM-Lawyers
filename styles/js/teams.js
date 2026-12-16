
const teamsList = document.querySelector('#teamsList');
const urlParams = new URLSearchParams(window.location.search);
const teamName = urlParams.get('team') || 'all';

function displayItems(items) {
    if (!teamsList) return;
    teamsList.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card-grid-box team-card';
        const image = document.createElement('img');
        image.src = item.image;
        image.alt = item.title;
        const title = document.createElement('h3');
        title.textContent = item.title;
        const desc = document.createElement('p');
        desc.textContent = item.desc;
        card.append(image, title, desc);
        teamsList.append(card);
    });
}




function openTeam(name) { window.location.href = 'about.html?team=' + encodeURIComponent(name) + '#meet-the-team'; }
function loadPage() {
    if (typeof teams === 'undefined') return;
    if (teamName === 'all') displayItems(Object.values(teams).flat());
    else if (teams[teamName]) displayItems(teams[teamName]);
    else displayItems([]);
}
loadPage();


function highlightSelectedButton() {

    const buttons = document.querySelectorAll('.cat-button');

    buttons.forEach(button => {

        const buttonTeam = button.getAttribute('onclick');

        if (buttonTeam.includes(`'${teamName}'`)) {
            button.classList.add('selected');
        } else {
            button.classList.remove('selected');
        }

    });

}

highlightSelectedButton();
