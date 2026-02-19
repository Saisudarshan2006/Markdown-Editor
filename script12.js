const markdownInput = document.getElementById("markdownInput");
const preview = document.getElementById("preview");

// Simple markdown parser
function parseMarkdown(text) {
    let html = text;

    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*(.*?)\*/gim, '<em>$1</em>');

    // Inline code
    html = html.replace(/`(.*?)`/gim, '<code>$1</code>');

    // Links [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>');

    // Paragraphs
    html = html.replace(/\n$/gim, '<br>');

    return html;
}

// Event listener
markdownInput.addEventListener("input", () => {
    const markdownText = markdownInput.value;
    preview.innerHTML = parseMarkdown(markdownText);
});
