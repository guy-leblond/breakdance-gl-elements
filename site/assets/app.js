const candidates = [
  { nom: 'Camille Martin', parti: 'Mouvement Horizon', statut: 'Déclarée' },
  { nom: 'Karim Bernard', parti: 'Union Citoyenne', statut: 'Déclaré' },
  { nom: 'Sofia Laurent', parti: 'Génération Demain', statut: 'Pressentie' },
  { nom: 'Thomas Moreau', parti: 'Alliance Républicaine', statut: 'Retiré' },
  { nom: 'Nadia Petit', parti: 'Parti Social', statut: 'Déclarée' },
  { nom: 'Julien Roux', parti: 'Sans étiquette', statut: 'Déclaré' }
];

const searchInput = document.querySelector('#candidate-search');
const rowsContainer = document.querySelector('#candidate-rows');
const countLabel = document.querySelector('#candidate-count');
const emptyState = document.querySelector('#empty-state');

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function createCell(text) {
  const cell = document.createElement('td');
  cell.textContent = text;
  return cell;
}

function renderCandidates(filter = '') {
  const query = normalize(filter.trim());
  const visibleCandidates = candidates.filter((candidate) => {
    const searchableText = normalize(`${candidate.nom} ${candidate.parti} ${candidate.statut}`);
    return searchableText.includes(query);
  });

  rowsContainer.replaceChildren();

  visibleCandidates.forEach((candidate) => {
    const row = document.createElement('tr');
    row.append(
      createCell(candidate.nom),
      createCell(candidate.parti),
      createCell(candidate.statut)
    );
    rowsContainer.append(row);
  });

  countLabel.textContent = `${visibleCandidates.length} candidat${visibleCandidates.length > 1 ? 's' : ''} affiché${visibleCandidates.length > 1 ? 's' : ''}`;
  emptyState.hidden = visibleCandidates.length !== 0;
}

searchInput.addEventListener('input', (event) => {
  renderCandidates(event.target.value);
});

renderCandidates();
