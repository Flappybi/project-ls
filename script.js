//    const chart = LightweightCharts.createChart(document.getElementById('chart-container'), {
        //     width: document.getElementById('chart-container').clientWidth,
        //     height: 600,
        //     layout: {
        //         background: { color: 'black' },
        //         textColor: 'yellow',
        //     },
        //     grid: {
        //         vertLines: { color: '#2c2c2c' },
        //         horzLines: { color: '#2c2c2c' },
        //     },
        //     crosshair: {
        //         mode: LightweightCharts.CrosshairMode.Normal,
        //     },
        //     timeScale: {
        //         borderColor: '#71649C',
        //     },
        // });

        // // Tambahkan candlestick series
        // const candleSeries = chart.addCandlestickSeries({
        //     upColor: '#4fff4f',
        //     borderUpColor: '#4fff4f',
        //     wickUpColor: '#4fff4f',
        //     downColor: '#ff4976',
        //     borderDownColor: '#ff4976',
        //     wickDownColor: '#ff4976',
        // });

        // // Ambil data BTC/USDT dari Binance (1 hari per candle)
        // fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=100')
        //     .then(response => response.json())
        //     .then(data => {
        //         const formattedData = data.map(d => ({
        //             time: d[0] / 1000,
        //             open: parseFloat(d[1]),
        //             high: parseFloat(d[2]),
        //             low: parseFloat(d[3]),
        //             close: parseFloat(d[4]),
        //         }));
        //         candleSeries.setData(formattedData);
        //     })
        //     .catch(err => console.error('Error fetching data:', err));

        // // Responsif saat window diresize
        // window.addEventListener('resize', () => {
        //     chart.applyOptions({
        //         width: document.getElementById('chart-container').clientWidth,
        //     });
        // });
   const chart = LightweightCharts.createChart(document.getElementById('chart-container'), {
            width: document.getElementById('chart-container').clientWidth,
            height: 600,
            layout: {
                background: { color: 'black' },
                textColor: 'yellow',
            },
            grid: {
                vertLines: { color: '#2c2c2c' },
                horzLines: { color: '#2c2c2c' },
            },
            crosshair: {
                mode: LightweightCharts.CrosshairMode.Normal,
            },
            timeScale: {
                borderColor: '#71649C',
            },
        });

        // Tambahkan candlestick series
        const candleSeries = chart.addCandlestickSeries({
            upColor: '#4fff4f',
            borderUpColor: '#4fff4f',
            wickUpColor: '#4fff4f',
            downColor: '#ff4976',
            borderDownColor: '#ff4976',
            wickDownColor: '#ff4976',
        });

        // Ambil data BTC/USDT dari Binance (1 hari per candle)
        fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=100')
            .then(response => response.json())
            .then(data => {
                const formattedData = data.map(d => ({
                    time: d[0] / 1000,
                    open: parseFloat(d[1]),
                    high: parseFloat(d[2]),
                    low: parseFloat(d[3]),
                    close: parseFloat(d[4]),
                }));
                candleSeries.setData(formattedData);
            })
            .catch(err => console.error('Error fetching data:', err));

        // Responsif saat window diresize
        window.addEventListener('resize', () => {
            chart.applyOptions({
                width: document.getElementById('chart-container').clientWidth,
            });
        });        