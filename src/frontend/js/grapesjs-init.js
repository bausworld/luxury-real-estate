document.addEventListener('DOMContentLoaded', function() {
    const editor = grapesjs.init({
        container: '#gjs',
        fromElement: true,
        height: '100vh',
        width: 'auto',
        storageManager: {
            type: 'local',
            autosave: true,
            autoload: true,
        },
        plugins: ['gjs-blocks-basic'],
        pluginsOpts: {
            'gjs-blocks-basic': {
                // Options for the basic blocks plugin
            },
        },
        style: {
            'background-color': '#000',
            'color': '#fff',
        },
    });

    editor.on('load', function() {
        console.log('GrapesJS editor loaded');
    });

    // Function to save the content
    document.getElementById('save-btn').addEventListener('click', function() {
        const htmlContent = editor.getHtml();
        const cssContent = editor.getCss();
        // Save the content to the server or local storage
        console.log('HTML:', htmlContent);
        console.log('CSS:', cssContent);
    });
});