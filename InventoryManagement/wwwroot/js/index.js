$(function () {
    getStockData();
    getMutationData();

    var data = {
        // status: { labels: ['Open', 'In Progress', 'Done', 'Closed'], values: [12, 19, 35, 8] },
        status: { labels: [], values: [] },
        // project: { labels: ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'], values: [120, 90, 150, 60, 110] },
        project: { labels: [], values: [] },
        monthly: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
            values: [10, 14, 9, 18, 22, 17, 25, 21, 28, 24, 30, 27]
        }
    };

    function getStockData() {
        $.getJSON('/api/DashboardAPI/StockData')
            .done(function (response) {

                console.log('Stock Data:', response);

                // Masukkan data API ke dalam array
                for (var i = 0; i < response.length; i++) {
                    data.status.labels.push(response[i].goodName);
                    data.status.values.push(response[i].goodStock);
                }

                console.log("Data label Pie Chart:", data.status.labels);
                console.log("Data value Pie Chart:", data.status.values);

                // 2. Inisialisasi chart setelah data tersedia
                renderPieChart();

            })
            .fail(function (xhr, status, error) {
                console.error('Error GetStockData:', error);
                console.error('Response:', xhr.responseText);
            });
    }

    function getMutationData() {
        $.getJSON('/api/DashboardAPI/MutationData')
            .done(function (response) {

                console.log('Mutation Data:', response);

                // Masukkan data API ke dalam array
                for (var i = 0; i < response.length; i++) {
                    data.project.labels.push(response[i].status);
                    data.project.values.push(response[i].amount);
                }

                // 2. Inisialisasi chart setelah data tersedia
                renderBarChart();

            })
            .fail(function (xhr, status, error) {
                console.error('Error GetStockData:', error);
                console.error('Response:', xhr.responseText);
            });
    }

    Chart.defaults.color = '#000000';
    Chart.defaults.borderColor = '#e3e6ea';
    Chart.defaults.maintainAspectRatio = false;

    var colors = ['#4e79a7', '#f28e2b', '#59a14f', '#e15759', '#b07aa1'];

    // new Chart($('#pie'), {
    //     type: 'pie',
    //     data: { labels: data.status.labels, datasets: [{ data: data.status.values, backgroundColor: colors }] }
    // });

    function renderPieChart() {
        var colors = [
            '#4e79a7',
            '#f28e2b',
            '#59a14f',
            '#e15759',
            '#b07aa1'
        ];

        new Chart($('#pie'), {
            type: 'pie',
            data: {
                labels: data.status.labels,
                datasets: [{
                    data: data.status.values,
                    backgroundColor: colors
                }]
            }
        });
    }

    // new Chart($('#bar'), {
    //     type: 'bar',
    //     data: { labels: data.project.labels, datasets: [{ label: 'Jam', data: data.project.values, backgroundColor: colors }] },
    //     options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    // });

    function renderBarChart() {
        var colors = [
            '#4e79a7',
            '#f28e2b',
            '#59a14f',
            '#e15759',
            '#b07aa1'
        ];

        new Chart($('#bar'), {
            type: 'bar',
            data: {
                labels: data.project.labels,
                datasets: [{
                    label: 'Amount',
                    data: data.project.values,
                    backgroundColor: colors
                }]
            },
            options: {
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    new Chart($('#line'), {
        type: 'line',
        data: {
            labels: data.monthly.labels, datasets: [{
                label: 'Selesai', data: data.monthly.values,
                borderColor: '#4e79a7', backgroundColor: 'rgba(78,121,167,.2)', fill: true, tension: .3
            }]
        },
        options: { scales: { y: { beginAtZero: true } } }
    });
});