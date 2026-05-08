document.addEventListener('DOMContentLoaded', () => {
    const subscribeButton = document.querySelector('.subscribe-button');
    const teamsContainer = document.getElementById('teams-container');
    const uploadButton = document.querySelector('.upload-button');
    const avatarInput = document.getElementById('avatar-input');
    const avatarImage = document.getElementById('avatar');
    let isSubscribed = false;



    function updateTeamsDisplay() {
        teamsContainer.innerHTML = '';

        if (!isSubscribed) {
            teamsContainer.innerHTML = '<p class="no-teams">You haven\'t subscribed to any plans yet.</p>';
            return;
        }

        teams.forEach(team => {
            const teamCard = document.createElement('div');
            teamCard.className = 'team-card';
            teamCard.innerHTML = `
                <span class="team-name">${team.name}</span>
                <span class="team-members">${team.members} members</span>
            `;
            teamsContainer.appendChild(teamCard);
        });
    }

    subscribeButton.addEventListener('click', () => {
        isSubscribed = !isSubscribed;
        subscribeButton.textContent = isSubscribed ? 'Unsubscribe' : 'Subscribe';
        subscribeButton.classList.toggle('subscribed', isSubscribed);
        updateTeamsDisplay();
    });

    uploadButton.addEventListener('click', () => {
        avatarInput.click();
    });

    avatarInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                avatarImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Initial display
    updateTeamsDisplay();
});