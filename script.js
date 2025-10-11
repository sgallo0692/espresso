// script.js
// Build an interactive table using DataTables with a mobile‑friendly filter modal.

$(document).ready(function() {
    // Gather unique values from the data for dynamic filter dropdowns
    const typeValues = new Set();
    const aromaValues = new Set();
    const yearValues = new Set();
    const lineValues = new Set();

    podData.forEach(row => {
        if (row.type) typeValues.add(row.type);
        if (row.aromatic_profile) aromaValues.add(row.aromatic_profile);
        if (row.year_introduced !== null && row.year_introduced !== undefined && row.year_introduced !== '') yearValues.add(row.year_introduced);
        if (row.line) lineValues.add(row.line);
    });

    // Populate type filter options
    const typeSelect = $('#modalTypeFilter');
    Array.from(typeValues).sort().forEach(val => {
        typeSelect.append(new Option(val, val));
    });

    // Populate aromatic profile filter options
    const aromaSelect = $('#modalAromaFilter');
    Array.from(aromaValues).sort().forEach(val => {
        aromaSelect.append(new Option(val, val));
    });

    // Populate year introduced filter options
    const yearSelect = $('#modalYearFilter');
    Array.from(yearValues).sort((a, b) => a - b).forEach(val => {
        yearSelect.append(new Option(val, val));
    });

    // Add additional line options if dataset contains more than the static ones
    const lineSelect = $('#modalLineFilter');
    lineValues.forEach(val => {
        if (lineSelect.find(`option[value="${val}"]`).length === 0) {
            lineSelect.append(new Option(val, val));
        }
    });

    /*
     * Define DataTable columns. Caffeine is positioned directly after the pod
     * name for quick reference. Columns that serve as filter targets (line,
     * type and brew sizes) are hidden from the table but remain searchable.
     */
    const columns = [
        {
            data: 'image',
            title: 'Image',
            orderable: false,
            render: function(data, type, row) {
                if (type === 'display') {
                    // Include brand and product in the alt text for SEO and accessibility
                    const alt = `Nespresso ${row.name} coffee pod`;
                    return `<img src="${data}" alt="${alt}" style="height:32px;width:32px;object-fit:contain;" onerror="this.onerror=null;this.src='images/placeholder.png';" />`;
                }
                return data;
            }
        },
        { data: 'name', title: 'Name' },
        { data: 'caffeine', title: 'Caffeine (mg)', type: 'num' },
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
        { data: 'review', title: 'Review' },
        { data: 'year_introduced', title: 'Year Introduced', type: 'num' },
        // Hidden columns for filter fields
        { data: 'line', title: 'Line', visible: false },
        { data: 'type', title: 'Type', visible: false },
        { data: 'ristretto', title: 'Ristretto', visible: false },
        { data: 'espresso', title: 'Espresso', visible: false },
        { data: 'lungo', title: 'Lungo', visible: false },
        { data: 'gran_lungo', title: 'Gran Lungo', visible: false },
        { data: 'next_pop', title: 'Next Pop', visible: false }
    ];

    // Column index mapping for easy reference when filtering
    //
    // Note: the index values must correspond to the order of columns defined above.
    // After removing the Image column, the positions of the hidden fields shifted
    // down by one. The mapping below reflects the current column order:
    //  0: name
    //  1: caffeine
    //  2: notes
    //  3: oz_ml
    //  4: includes_robusta
    //  5: aromatic_profile
    //  6: grams
    //  7: intensity
    //  8: bitterness
    //  9: acidity
    // 10: body
    // 11: roasting
    // 12: year_introduced
    // 13: origin
    // 14: line (hidden)
    // 15: type (hidden)
    // 16: ristretto (hidden)
    // 17: espresso (hidden)
    // 18: lungo (hidden)
    // 19: gran_lungo (hidden)
    // 20: next_pop (hidden)
    const colIndex = {
        line: 14,
        type: 15,
        ristretto: 16,
        espresso: 17,
        lungo: 18,
        gran_lungo: 19,
        next_pop: 20,
        // 'aromatic_profile' refers to the visible Aromatic Profile column
        aromatic_profile: 5,
        // 'year_introduced' refers to the visible Year Introduced column
        year_introduced: 12
    };

    // Initialise DataTable
    const table = $('#podTable').DataTable({
        data: podData,
        columns: columns,
        order: [[1, 'asc']],
        pageLength: 25,
        lengthMenu: [[25, 50, 100, -1], [25, 50, 100, 'All']],
        scrollX: true,
        responsive: true,
        autoWidth: false
    });

    /*
     * Inject JSON‑LD structured data into the page. Search engines
     * leverage structured data to better understand the content. Here
     * we build an ItemList containing a ListItem for each pod in
     * podData. Each ListItem references a Product schema with
     * additional properties such as caffeine, grams, intensity and
     * brewing sizes. The domain is derived from the current location to
     * produce absolute image URLs. Replace the URL prefix with your
     * actual domain in production if necessary.
     */
    (function buildStructuredData() {
        try {
            const origin = window.location.origin === 'null' ? '' : window.location.origin;
            const items = podData.map((item, idx) => {
                // build a slug for the anchor url
                const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                const additionalProperties = [];
                // Helper to push property if value is present
                function addProp(name, value) {
                    if (value !== null && value !== undefined && value !== '') {
                        additionalProperties.push({
                            "@type": "PropertyValue",
                            "name": name,
                            "value": value
                        });
                    }
                }
                addProp('Caffeine (mg)', item.caffeine);
                addProp('Grams', item.grams);
                addProp('Intensity', item.intensity);
                addProp('Bitterness', item.bitterness);
                addProp('Acidity', item.acidity);
                addProp('Body', item.body);
                addProp('Roasting', item.roasting);
                addProp('Line', item.line);
                addProp('Type', item.type);
                addProp('Ristretto', item.ristretto);
                addProp('Espresso', item.espresso);
                addProp('Lungo', item.lungo);
                addProp('Gran Lungo', item.gran_lungo);
                addProp('Next Pop', item.next_pop);
                return {
                    "@type": "ListItem",
                    "position": idx + 1,
                    "url": `https://example.com/#${slug}`,
                    "name": item.name,
                    "item": {
                        "@type": "Product",
                        "name": item.name,
                        "description": item.notes || '',
                        "image": origin ? `${origin}/${item.image}` : item.image,
                        "brand": {
                            "@type": "Brand",
                            "name": "Nespresso"
                        },
                        "identifier": item.name,
                        "additionalProperty": additionalProperties
                    }
                };
            });
            const schema = {
                "@context": "https://schema.org",
                "@type": "ItemList",
                "name": "Nespresso Pod Caffeine Database",
                "description": "A comprehensive list of Nespresso OriginalLine and VertuoLine coffee pods with caffeine content, flavor notes, intensity ratings and more.",
                "itemListElement": items
            };
            const ldScript = document.createElement('script');
            ldScript.type = 'application/ld+json';
            ldScript.text = JSON.stringify(schema);
            document.head.appendChild(ldScript);
        } catch (e) {
            console.error('Failed to build structured data', e);
        }
    })();

    /*
     * Apply yes/no filters to boolean columns. A value of 'yes' corresponds
     * to a ✓ in the underlying data. A value of 'no' corresponds to an
     * empty string. Any other value clears the search on that column.
     */
    function applyYesNoFilter(selectId, key) {
        const val = $(selectId).val();
        const index = colIndex[key];
        if (val === 'yes') {
            table.column(index).search('✓', false, false);
        } else if (val === 'no') {
            table.column(index).search('^$', true, false);
        } else {
            table.column(index).search('');
        }
    }

    /*
     * Apply all filters based on the current values in the modal. Each
     * selection maps to a hidden DataTable column. The filters are stored
     * in localStorage so they persist across page reloads.
     */
    function applyFilters() {
        // Line filter
        const lineVal = $('#modalLineFilter').val();
        if (lineVal) {
            table.column(colIndex.line).search('^' + lineVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', true, false);
        } else {
            table.column(colIndex.line).search('');
        }

        // Type filter
        const typeVal = $('#modalTypeFilter').val();
        if (typeVal) {
            table.column(colIndex.type).search('^' + typeVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', true, false);
        } else {
            table.column(colIndex.type).search('');
        }

        // Yes/no brew size filters
        applyYesNoFilter('#modalRistrettoFilter', 'ristretto');
        applyYesNoFilter('#modalEspressoFilter', 'espresso');
        applyYesNoFilter('#modalLungoFilter', 'lungo');
        applyYesNoFilter('#modalGranLungoFilter', 'gran_lungo');
        applyYesNoFilter('#modalNextPopFilter', 'next_pop');

        // Aromatic profile filter
        const aromaVal = $('#modalAromaFilter').val();
        if (aromaVal) {
            table.column(colIndex.aromatic_profile).search('^' + aromaVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', true, false);
        } else {
            table.column(colIndex.aromatic_profile).search('');
        }

        // Year introduced filter
        const yearVal = $('#modalYearFilter').val();
        if (yearVal) {
            table.column(colIndex.year_introduced).search('^' + yearVal + '$', true, false);
        } else {
            table.column(colIndex.year_introduced).search('');
        }

        table.draw();

        // Persist selections
        const selections = {
            line: lineVal,
            type: typeVal,
            ristretto: $('#modalRistrettoFilter').val(),
            espresso: $('#modalEspressoFilter').val(),
            lungo: $('#modalLungoFilter').val(),
            gran_lungo: $('#modalGranLungoFilter').val(),
            next_pop: $('#modalNextPopFilter').val(),
            aromatic_profile: aromaVal,
            year_introduced: yearVal
        };
        localStorage.setItem('podFilters', JSON.stringify(selections));
    }

    /* Reset all filter selects to empty and clear searches */
    function resetFilters() {
        $('#modalLineFilter').val('');
        $('#modalTypeFilter').val('');
        $('#modalRistrettoFilter').val('');
        $('#modalEspressoFilter').val('');
        $('#modalLungoFilter').val('');
        $('#modalGranLungoFilter').val('');
        $('#modalNextPopFilter').val('');
        $('#modalAromaFilter').val('');
        $('#modalYearFilter').val('');
        applyFilters();
    }

    // Modal open/close handlers
    const modal = $('#filterModal');
    $('#filterBtn').on('click', function() {
        modal.addClass('open');
    });
    $('#closeFilters').on('click', function() {
        modal.removeClass('open');
    });

    $('#applyFilters').on('click', function() {
        applyFilters();
        modal.removeClass('open');
    });
    $('#resetFilters').on('click', function() {
        resetFilters();
    });

    // Close modal if the user clicks outside the content area
    modal.on('click', function(event) {
        if (event.target === this) {
            modal.removeClass('open');
        }
    });

    // Restore saved filters on load
    const saved = localStorage.getItem('podFilters');
    if (saved) {
        const filters = JSON.parse(saved);
        $('#modalLineFilter').val(filters.line || '');
        $('#modalTypeFilter').val(filters.type || '');
        $('#modalRistrettoFilter').val(filters.ristretto || '');
        $('#modalEspressoFilter').val(filters.espresso || '');
        $('#modalLungoFilter').val(filters.lungo || '');
        $('#modalGranLungoFilter').val(filters.gran_lungo || '');
        $('#modalNextPopFilter').val(filters.next_pop || '');
        $('#modalAromaFilter').val(filters.aromatic_profile || '');
        $('#modalYearFilter').val(filters.year_introduced || '');
        applyFilters();
    }
});