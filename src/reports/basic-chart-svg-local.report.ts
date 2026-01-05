import { TDocumentDefinitions } from "pdfmake/interfaces";

import { ChartJSNodeCanvas } from 'chartjs-node-canvas';

import { ChartConfiguration } from 'chart.js';

import * as Utils from '../helpers';

import fs from 'fs';

const svg = fs.readFileSync('./src/assets/ford.svg', 'utf8');

const generateChartImage = async (): Promise<string> => {

    const configuration: ChartConfiguration<'bar'> = {

        type: 'bar',

        data: {

            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'],

            datasets: [{

                label: 'Ventas',

                data: [65, 59, 80, 81, 56, 55, 40],

                backgroundColor: 'rgba(75, 192, 192, 0.2)',

                borderColor: 'rgba(75, 192, 192, 1)',

                borderWidth: 1,

            }],

        },

        options: {

            scales: {

                y: {

                    beginAtZero: true,

                },

            },

        },

    };

    const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 450, height: 300 });

    const imageBuffer = await chartJSNodeCanvas.renderToBuffer(configuration);

    return imageBuffer.toString('base64');

}

const generateDonut = async (): Promise<string> => {

    const DATA_COUNT = 5;
    const NUMBER_CFG = { count: DATA_COUNT, min: 0, max: 100 };

    const configuration: ChartConfiguration<'doughnut'> = {

        type: 'doughnut',
        data: {

            labels: ['Red', 'Orange', 'Yellow', 'Green', 'Blue'],

            datasets: [{

                label: 'Dataset 1',

                data: Utils.numbers(NUMBER_CFG) as number[],

                backgroundColor: Object.values(Utils.CHART_COLORS),

                borderColor: Object.values(Utils.CHART_COLORS),

                borderWidth: 1,

            }],
            
        },

        options: {
            

            scales: {

                y: {

                    beginAtZero: true,

                },

            },

        },

    };

    const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 450, height: 300 });

    const imageBuffer = await chartJSNodeCanvas.renderToBuffer(configuration);

    return imageBuffer.toString('base64');

}

export const getSvgReportLocal = async (): Promise<TDocumentDefinitions> => {

    const [chart, chartDonut] = await Promise.all([
      generateChartImage(),
      generateDonut(),
    ]);


    return {

        defaultStyle: { font: 'Poppins' },

        content: [

            {

                image: 'data:image/png;base64,' + chart

            },

            {

                image: 'data:image/png;base64,' + chartDonut

            },

        ],

    }

}