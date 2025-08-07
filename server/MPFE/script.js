document.addEventListener('DOMContentLoaded', function () {
    function fetchFiles(directoryPath = '') {
        fetch(`/files?path=${encodeURIComponent(directoryPath)}`)
            .then(response => response.json())
            .then(files => {
                populateTreeView(files, directoryPath);
                populateFileList(files);
            })
            .catch(error => console.error('Error fetching files:', error));
    }

    function populateTreeView(files, currentPath) {
        const tree = document.getElementById('directoryTree');
        tree.innerHTML = '';

        files.filter(file => file.type === 'directory').forEach(dir => {
            const li = document.createElement('li');
            li.textContent = dir.name;
            li.classList.add('folder');
            li.addEventListener('click', () => {
                fetchFiles(dir.path);
            });
            tree.appendChild(li);
        });
    }

    function populateFileList(files) {
        const fileList = document.querySelector('#fileList tbody');
        fileList.innerHTML = '';

        files.forEach(file => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${file.name}</td>
                <td>${file.type}</td>
                <td>${file.path}</td>
            `;

            if (file.type === 'file') {
                row.addEventListener('click', () => {
                    window.open(file.path, '_blank');
                });
            }

            fileList.appendChild(row);
        });
    }

    fetchFiles();
});
