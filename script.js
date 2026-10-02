const STORAGE_KEY = "B-Manage"
let query = ""
let editingId = null;
let pendingDelete = null;
let toastTimer = null;
let activeTag = null;
let sortBy = "new";
const COLORS = [
    "#7C2B2B",
    "#B08820",
    "#5E7C55",
    "#3F5C75",
    "#B5651D",
    "#6A3D6B",
    "#2F6B63",
    "#8C3F1F"
]
let bookmarks = [
    {
        id: 1,
        title: 'Youtube',
        url: "https://youtube.com",
        tags: ["videos", "tutorial"],
        note: "Awesome video tutorials",
        created: Date.now(),
        color: colorForInitial()
    }
]


function colorForInitial() {
    const randomIndex = Math.floor(Math.random() * COLORS.length)
    return COLORS[randomIndex]
}
const $ = (id) => document.getElementById(id);

function save() {
    const json = JSON.stringify(bookmarks);
    localStorage.setItem(STORAGE_KEY, json)
}

function getVisibleBookmarks() {
    const search = query.trim().toLowerCase()

    const matches = bookmarks.filter((bookmark) => {
        if (activeTag && !bookmark.tags.includes(activeTag)) {
            return false
        }
        if (!search) return true

        const text = `
        ${bookmark.title}
        ${bookmark.url}
        ${bookmark.note}
        ${bookmark.tags.join(" ")}
        `.toLocaleLowerCase()
        return text.includes(search)
    })
    return matches.sort((a, b) => {
        if (sortBy === "old") return a.created - b.created
        return b.created - a.created
    })
}

function load() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return JSON.parse(saved) || [];
    } catch (error) {
        return []
    }
}

//Validating url is https
function normalizeUrl(value) {
    const trimmed = value.trim()
    if (!trimmed) {
        return ""
    }

    if (/^https?:\/\//i.test(trimmed)) {
        return trimmed
    }

    return `https://${trimmed}`;
}

//get domain name from the url
function hostOf(url) {
    try {
        return new URL(url).hostname.replace(/^www\./, "")
    } catch (error) {
        return null
    }
}


//creating title from Url

function titleFromUrl(url) {
    const host = hostOf(url);
    const name = host.split(".")[0] || host;
    return name.charAt(0).toUpperCase() + name.slice(1)
}


//convert coma-separated tags into array 
function parseTags(value) {
    return value
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter((tag, index, allTags) => tag && allTags.indexOf(tag) === index)
}
bookmarks = load()
console.log("Saved Bookmarks : ", bookmarks);

function relativeDate(timestamp) {
    const days = Math.floor((Date.now() - timestamp) / 86400000);

    if (days <= 0) return "Today"
    if (days === 1) return "Yesterday"
    if (days < 30) return `${days} days ago`;
    if (days < 365) return `${Math.round(days / 30)} Month ago`
    return ` ${Math.round(days / 365)} year ago`
}

function renderEntry(bookmark) {
    const initial = bookmark.title.charAt(0).toUpperCase();
    const tags = bookmark.tags.map(
        (tag) => `<span class="tag-chip">${tag}</span>`,).join("")

    const note = bookmark.note
        ? `<p class="entry-note">${bookmark.note}</p>`
        : ""

    return `
          <li class="entry">
          <div class="monogram" style="background:${bookmark.color}">${initial}</div>
          <div>
          <a class="entry-title" href="${bookmark.url}" target="_blank">
            ${bookmark.title}
          </a>
          
          <span class= "entry-url">${hostOf(bookmark.url)}</span>
          ${note}
          <div class="entry-meta">
          <span class="meta-stat">Saved ${relativeDate(bookmark.created)}</span>
          ${tags}
         </div>
         </div>
          <div class="entry-actions"> 
          <button class="btn btn-quiet" type="button" data-edit="${bookmark.id}" >Edit</button>
           <button class="btn btn-quiet is-danger" type="button" data-delete="${bookmark.id}">Delete</button>
           </div>
           </l1> `;
}


function render() {
    const results = $("results")
    const visibleBookmarks = getVisibleBookmarks()

    renderTags()

    if (bookmarks.length === 0) {
        results.innerHTML = `
        <div class="empty">
        <h2>Nothing on the shelf yet </h2>
        <p>Save your first bookmark and it will appear here. </p>
        </div>
        `;

        $("bookmark-count").textContent = "0 saved"
        return
    }

    if (visibleBookmarks.length === 0) {
        results.innerHTML = `
        <div class="empty">
        <h2>No Matches</h2>
        <p>Try changing your search or tag filter. </p>
        </div>
        `
        $("bookmark-count").textContent = `0 of ${bookmarks.length} saved`
        return
    }

    results.innerHTML = `
    <ul class="list">
    ${visibleBookmarks.map(renderEntry).join("")}
    </ul>
    `
    if (visibleBookmarks.length === bookmarks.length) {
        $("bookmark-count").textContent = `${bookmarks.length} saved`
    } else {
        $("bookmark-count").textContent = `${visibleBookmarks.length} of ${bookmarks.length} saved`
    }


}

function renderTags() {
    const counts = {}
    bookmarks.forEach((bookmark) => {
        bookmark.tags.forEach((tag) => {
            counts[tag] = (counts[tag] || 0) + 1
        })
    })

    const names = Object.keys(counts).sort(
        (a, b) => counts[b] - counts[a] || a.localeCompare(b),
    )
    const cloud = $("tagCloud")

    if (names.length === 0) {
        cloud.innerHTML = `
        <p class="meta-stat">Tags you add will collect here</p>`
        return
    }

    const chips = names.map((name) => `
    <button class="tag-chip" type="button" data-tag="${name}" aria-pressed="${activeTag === name}">
      ${name}
      <span class="count">${counts[name]}</span>
      </button>`).join("")

    cloud.innerHTML = chips

}

$("searchInput").addEventListener("input", (e) => {
    query = e.target.value
    render()

})

$("results").addEventListener("click", (e) => {
    const editButton = e.target.closest("[data-edit]");

    if (editButton) {
        const id = editButton.dataset.edit
        openEditor(id);
        return
    }

    const deleteButton = e.target.closest("[data-delete]");

    if (deleteButton) {
        deleteBookmark(deleteButton.dataset.delete)
        return
    }
})

function openEditor(id) {
    const bookmark = bookmarks.find((bookmark) => bookmark.id === id);

    if (!bookmark) return;

    editingId = id

    $("editUrl").value = bookmark.url
    $("editTitle").value = bookmark.title
    $("editTags").value = bookmark.tags.join(", ")
    $("editNote").value = bookmark.note

    $("editDialog").showModal()
}


$("editForm").addEventListener("submit", (e) => {
    if (e.submitter && e.submitter.value === "cancel") return

    const bookmark = bookmarks.find((bookmark) => bookmark.id === editingId)

    if (!bookmark) return

    bookmark.url = normalizeUrl($("editUrl").value)
    bookmark.title = $("editTitle").value.trim() || titleFromUrl(bookmark.url)
    bookmark.tags = parseTags($("editTags").value)
    bookmark.note = $("editNote").value.trim();

    save();
    render();
})

render()


$("addForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const url = normalizeUrl($("urlInput").value)

    if (!url) return;

    const bookmark = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        url: url,
        title: $("titleInput").value.trim() || titleFromUrl(url),
        tags: parseTags($("tagsInput").value),
        note: $("noteInput").value.trim(),
        created: Date.now(),
        color: colorForInitial()
    }
    bookmarks.push(bookmark)
    save()
    render()
    toggleDrawer(false)
    e.target.reset()
    $("urlInput").focus()
})



function deleteBookmark(id) {
    const index = bookmarks.findIndex((bookmark) => bookmark.id === id)

    if (index === -1) return

    pendingDelete = {
        item: bookmarks[index],
        index: index
    }
    bookmarks.splice(index, 1)

    save()
    render()


    showToast(`Deleted "${pendingDelete.item.title}"`)
}

function showToast(message) {
    $("toastText").textContent = message;
    $("toast").hidden = false;

    clearTimeout(toastTimer)
    toastTimer = setTimeout(hideToast, 7000)
}

function hideToast() {
    $("toast").hidden = true;
    pendingDelete = null;
}

$("undoBtn").addEventListener("click", () => {
    if (!pendingDelete) return

    bookmarks.splice(pendingDelete.index, 0, pendingDelete.item)
    hideToast()
    save()
    render()
})

$("tagCloud").addEventListener("click", (e) => {
    const tagButton = e.target.closest("[data-tag]")

    if (!tagButton) return

    const tag = tagButton.dataset.tag
    activeTag = tag === activeTag ? null : tag

    render()
})

$("sortSelect").addEventListener("change", (e) => {
    sortBy = e.target.value;
    render()
})

const sidebar=$("sidebar")
const overlay=$("overlay")
const addFab=$("addFab")


function toggleDrawer(open){
    sidebar.classList.toggle("is-open",open)
    overlay.classList.toggle("is-open",open)
}

addFab.addEventListener("click",()=>toggleDrawer(true))
overlay.addEventListener("click",()=>toggleDrawer(false))
$("sidebarClose").addEventListener("click",()=>toggleDrawer(false))

//Day1   1.5hr
//Day2   1.5hr 
//Day3   2.10 hr
//Day 4  2hr
//Day5   1.5hr
//Day6   1.2hr
//Day7   1hr

