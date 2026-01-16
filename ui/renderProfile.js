export function renderProfile(user) {
  const card = document.getElementById("profileCard");

  card.innerHTML = `
    <div class="profile-header">
      <img src="${user.avatar_url}" alt="avatar" class="avatar" />
      <div>
        <h2>${user.name || user.login}</h2>
        <p class="username">@${user.login}</p>
      </div>
    </div>

    <p class="bio">${user.bio || "No bio provided."}</p>

    <div class="stats">
      <div><strong>${user.followers}</strong><span>Followers</span></div>
      <div><strong>${user.public_repos}</strong><span>Repos</span></div>
    </div>

    <a href="${user.html_url}" target="_blank" class="profile-link">
      View GitHub Profile →
    </a>
  `;
}
