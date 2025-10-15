 document.getElementById("bookmarkForm").addEventListener("submit", saveBookmark);

function saveBookmark(e) {
  e.preventDefault();

  const siteName = document.getElementById("siteName").value.trim();
  const siteURL = document.getElementById("siteURL").value.trim();

  if (!siteName || !siteURL) {
    alert("Please fill in both fields!");
    return;
  }

  const bookmark = { name: siteName, url: siteURL };

  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  document.getElementById("bookmarkForm").reset();
  showBookmarks();
}

function showBookmarks() {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  const bookmarksList = document.getElementById("bookmarksList");
  bookmarksList.innerHTML = "";

  bookmarks.forEach((bookmark, i) => {
    const row = `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmark.name}</td>
        <td><a href="${bookmark.url}" target="_blank" class="visit-btn">Visit</a></td>
        <td><button class="delete-btn" onclick="deleteBookmark(${i})">Delete</button></td>
      </tr>
    `;
    bookmarksList.innerHTML += row;
  });
}

function deleteBookmark(index) {
  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  showBookmarks();
}

showBookmarks();
