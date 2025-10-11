// script.js
// Build an interactive table using DataTables

$(document).ready(function() {
    // Build unique options for filters
    const lines = new Set();
    const aromas = new Set();
    const years = new Set();

    podData.forEach(row => {
        if (row.line) lines.add(row.line);
        if (row.aromatic_profile) aromas.add(row.aromatic_profile);
        if (row.year_introduced !== null && row.year_introduced !== undefined && row.year_introduced !== '') years.add(row.year_introduced);
    });
    // Populate aromatic profile filter
    const aromaSelect = $('#aromaFilter');
    Array.from(aromas).sort().forEach(value => {
        aromaSelect.append(new Option(value, value));
    });
    // Populate year introduced filter
    const yearSelect = $('#yearFilter');
    Array.from(years).sort((a,b) => a - b).forEach(value => {
        yearSelect.append(new Option(value, value));
    });

    // Initialise DataTable with custom columns and renderers
    const table = $('#podTable').DataTable({
        data: podData,
        columns: [
            {
                data: 'image',
                title: 'Image',
                orderable: false,
                render: function(data, type, row) {
                    if (type === 'display') {
                        return `<img src="${data}" alt="${row.name}" style="height:32px;width:32px;object-fit:contain;" onerror="this.onerror=null;this.src='images/placeholder.png';" />`;
                    }
                    return data;
                }
            },
            { data: 'name', title: 'Name' },
            { data: 'line', title: 'Line' },
            { data: 'type', title: 'Type' },
            { data: 'ristretto', title: 'Ristretto' },
            { data: 'espresso', title: 'Espresso' },
            { data: 'lungo', title: 'Lungo' },
            { data: 'gran_lungo', title: 'Gran Lungo' },
            { data: 'next_pop', title: 'Next Pop' },
            { data: 'notes', title: 'Notes' },
            { data: 'oz_ml', title: 'Oz / ml' },
            { data: 'includes_robusta', title: 'Includes Robusta' },
            { data: 'aromatic_profile', title: 'Aromatic Profile' },
            { data: 'grams', title: 'Grams', type: 'num' },
            { data: 'intensity', title: 'Intensity', type: 'num' },
            { data: 'bitterness', title: 'Bitterness', type: 'num' },
            { data: 'acidity', title: 'Acidity', type: 'num' },
            { data: 'body', title: 'Body', type: 'num' },
            { data: 'roasting', title: 'Roasting', type: 'num' },
            { data: 'caffeine', title: 'Caffeine (mg)', type: 'num' },
            { data: 'review', title: 'Review' },
            { data: 'year_introduced', title: 'Year Introduced', type: 'num' }
        ],
        order: [[1, 'asc']], // sort by Name by default
        pageLength: 25,
        lengthMenu: [[25, 50, 100, -1], [25, 50, 100, 'All']],
        scrollX: true,
        responsive: true,
        autoWidth: false
    });

    // Filter functions
    $('#lineFilter').on('change', function() {
        table.column(2).search(this.value).draw();
    });
    $('#aromaFilter').on('change', function() {
        table.column(12).search(this.value).draw();
    });
    $('#yearFilter').on('change', function() {
        table.column(21).search(this.value).draw();
    });
});