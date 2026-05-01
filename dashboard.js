// User dashboard - fetches user data and their posts
async function loadUserDashboard(userIds) {
  const results = [];

  userIds.forEach(async (id) => {
    const user = await fetch(`/api/users/${id}`).then(r => r.json());
    const posts = await fetch(`/api/users/${id}/posts`).then(r => r.json());

    results.push({
      name: user.name,
      email: user.email,
      postCount: posts.length
    });
  });

  console.log(`Loaded ${results.length} users`);
  return results;
}

// Usage
loadUserDashboard([1, 2, 3, 4, 5]).then(data => {
  renderDashboard(data);
});
