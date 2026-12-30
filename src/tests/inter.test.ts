import fs from 'fs';
import path from 'path';
import { NoteParser, NegotiationNote } from '../notes-parser';

const assets = new NoteParser();
const possiblePasswords: string[] = ['123', '456'];

describe('multiple KDIFs', () => {
  const expected: NegotiationNote[] = [{
    "number": "18772836",
    "buyTotal": "2056.61",
    "sellTotal": "0.00",
    "buyFees": "0.61",
    "sellFees": "0.00",
    "fees": "0.61",
    "date": "29/11/2022",
    "holder": "inter",
    "deals": [{
      "type": "buy",
      "code": "KDIF11",
      "quantity": 16,
      "average": "128.54",
      "price": "2056.61",
      "grossPrice": "2056.00",
      "fee": "0.61",
      "grossAverage": "128.50",
      "date": "29/11/2022",
      "cnpj": "26.324.298/0001-89",
      "isFII": false
    }]
  }];
  test('without password', async () => {
    const filePath: string = path.join(__dirname, 'notes', 'inter_single_page.pdf');
    if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

    const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
    expect<NegotiationNote[]>(parseResult).toEqual(expected);
  });
});

test('suppress error for unknown asset', async () => {
  const expected: NegotiationNote[] = [{
    buyFees: "1.34",
    buyTotal: "4491.01",
    date: "04/01/2024",
    deals: [
      {
        average: "99.80",
        cnpj: "38.065.012/0001-77",
        code: "CPTI11",
        date: "04/01/2024",
        isFII: false,
        price: "4491.01",
        grossPrice: "4489.67",
        fee: "1.34",
        grossAverage: "99.77",
        quantity: 45,
        type: "buy",
      },
      {
        average: "139.43",
        cnpj: "26.324.298/0001-89",
        code: "KDIF11",
        date: "04/01/2024",
        isFII: false,
        price: "4461.86",
        grossPrice: "4463.19",
        fee: "1.33",
        grossAverage: "139.47",
        quantity: 32,
        type: "sell",
      },
    ],
    fees: "2.67",
    holder: "inter",
    number: "24402609",
    sellFees: "1.33",
    sellTotal: "4461.86",
  }];
  const filePath: string = path.join(__dirname, 'notes', 'inter_cpti_kdif.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords, true);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('53 KDIFs', async () => {
  const expected: NegotiationNote[] = [{
    "number": "12694096",
    "buyTotal": "6971.58",
    "sellTotal": "0.00",
    "buyFees": "2.08",
    "sellFees": "0.00",
    "fees": "2.08",
    "date": "16/08/2021",
    "holder": "inter",
    "deals": [{
      "type": "buy",
      "code": "KDIF11",
      "quantity": 53,
      "average": "131.54",
      "price": "6971.58",
      "grossPrice": "6969.50",
      "fee": "2.08",
      "grossAverage": "131.50",
      "date": "16/08/2021",
      "cnpj": "26.324.298/0001-89",
      "isFII": false
    }]
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_kdif_53.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('sell 250 KDIFs', async () => {
  const expected: NegotiationNote[] = [{
    "number": "22710914",
    "buyTotal": "30309.08",
    "sellTotal": "34176.02",
    "buyFees": "9.09",
    "sellFees": "10.25",
    "fees": "19.34",
    "date": "19/09/2023",
    "holder": "inter",
    "deals": [{
      "type": "sell",
      "code": "KDIF11",
      "quantity": 250,
      "average": "136.70",
      "price": "34176.02",
      "grossPrice": "34186.27",
      "fee": "10.25",
      "grossAverage": "136.75",
      "date": "19/09/2023",
      "cnpj": "26.324.298/0001-89",
      "isFII": false
    }, {
      "type": "buy",
      "code": "CPTI11",
      "quantity": 300,
      "average": "101.03",
      "price": "30309.08",
      "grossPrice": "30299.99",
      "fee": "9.09",
      "grossAverage": "101.00",
      "date": "19/09/2023",
      "cnpj": "38.065.012/0001-77",
      "isFII": false
    }]
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_kdif_250.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  assets.defineStock('CPTI11', 'FIC IE CAP', '38.065.012/0001-77');
  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('ABEV', async () => {
  const expected: NegotiationNote[] = [{
    "number": "16682230",
    "buyTotal": "2656.79",
    "sellTotal": "0.00",
    "buyFees": "0.79",
    "sellFees": "0.00",
    "fees": "0.79",
    "date": "13/06/2022",
    "holder": "inter",
    "deals": [{
      "type": "buy",
      "code": "ABEV3",
      "quantity": 200,
      "average": "13.28",
      "price": "2656.79",
      "grossPrice": "2656.00",
      "fee": "0.79",
      "grossAverage": "13.28",
      "date": "13/06/2022",
      "cnpj": "07.526.557/0001-00",
      "isFII": false
    }]
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_abev.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('AES', async () => {
  const expected: NegotiationNote[] = [{
    "buyFees": "0.00",
    "buyTotal": "0.00",
    "date": "21/05/2024",
    "deals": [{
      "average": "11.13",
      "cnpj": "37.663.076/0001-07",
      "code": "AESB3",
      "date": "21/05/2024",
      "isFII": false,
      "price": "1357.41",
      "grossPrice": "1357.86",
      "fee": "0.45",
      "grossAverage": "11.13",
      "quantity": 122,
      "type": "sell",
    }],
    "fees": "0.45",
    "holder": "inter",
    "number": "26862093",
    "sellFees": "0.45",
    "sellTotal": "1357.41",
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_aes.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('INBR', async () => {
  const expected: NegotiationNote[] = [{
    "number": "20961166",
    "buyTotal": "0.00",
    "sellTotal": "12.17",
    "buyFees": "0.00",
    "sellFees": "0.00",
    "fees": "0.00",
    "date": "25/05/2023",
    "holder": "inter",
    "deals": [{
      "type": "sell",
      "code": "INBR32",
      "quantity": 1,
      "average": "12.17",
      "price": "12.17",
      "grossPrice": "12.17",
      "fee": "0.00",
      "grossAverage": "12.17",
      "date": "25/05/2023",
      "cnpj": "42.737.954/0001-21",
      "isFII": false
    }]
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_inbr32.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('KDIF with another name', async () => {
  const expected: NegotiationNote[] = [{
    "number": "16097271",
    "buyTotal": "1077.91",
    "sellTotal": "0.00",
    "buyFees": "0.32",
    "sellFees": "0.00",
    "fees": "0.32",
    "date": "26/04/2022",
    "holder": "inter",
    "deals": [{
      "type": "buy",
      "code": "KDIF11",
      "quantity": 8,
      "average": "134.74",
      "price": "1077.91",
      "grossPrice": "1077.59",
      "fee": "0.32",
      "grossAverage": "134.70",
      "date": "26/04/2022",
      "cnpj": "26.324.298/0001-89",
      "isFII": false
    }]
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_kdif_with_another_name.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('4 KDIFs', async () => {
  const expected: NegotiationNote[] = [{
    "number": "11184165",
    "buyTotal": "538.27",
    "sellTotal": "0.00",
    "buyFees": "0.15",
    "sellFees": "0.00",
    "fees": "0.15",
    "date": "26/05/2021",
    "holder": "inter",
    "deals": [{
      "type": "buy",
      "code": "KDIF11",
      "quantity": 4,
      "average": "134.57",
      "price": "538.27",
      "grossPrice": "538.12",
      "fee": "0.15",
      "grossAverage": "134.53",
      "date": "26/05/2021",
      "cnpj": "26.324.298/0001-89",
      "isFII": false
    }]
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_4_kdif.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('Real estate', async () => {
  const expected: NegotiationNote[] = [{
    "buyFees": "7.74",
    "buyTotal": "25819.58",
    "date": "20/07/2023",
    "deals": [{
      "average": "40.43",
      "cnpj": "02.558.157/0001-62",
      "code": "VIVT3",
      "date": "20/07/2023",
      "isFII": false,
      "price": "4043.21",
      "grossPrice": "4042.00",
      "fee": "1.21",
      "grossAverage": "40.42",
      "quantity": 100,
      "type": "buy",
    }, {
      "average": "87.26",
      "cnpj": "28.830.325/0001-10",
      "code": "IRDM11",
      "date": "20/07/2023",
      "isFII": true,
      "price": "959.82",
      "grossPrice": "959.53",
      "fee": "0.29",
      "grossAverage": "87.23",
      "quantity": 11,
      "type": "buy",
    }, {
      "average": "142.41",
      "cnpj": "09.072.017/0001-29",
      "code": "HGRE11",
      "date": "20/07/2023",
      "isFII": true,
      "price": "996.89",
      "grossPrice": "996.59",
      "fee": "0.30",
      "grossAverage": "142.37",
      "quantity": 7,
      "type": "buy",
    }, {
      "average": "1050.12",
      "cnpj": "32.317.313/0001-64",
      "code": "KEVE11",
      "date": "20/07/2023",
      "isFII": true,
      "price": "2100.23",
      "grossPrice": "2099.60",
      "fee": "0.63",
      "grossAverage": "1049.80",
      "quantity": 2,
      "type": "buy",
    }, {
      "average": "12.05",
      "cnpj": "07.859.971/0001-30",
      "code": "TAEE3",
      "date": "20/07/2023",
      "isFII": false,
      "price": "2410.72",
      "grossPrice": "2410.00",
      "fee": "0.72",
      "grossAverage": "12.05",
      "quantity": 200,
      "type": "buy",
    }, {
      "average": "161.03",
      "cnpj": "12.005.956/0001-65",
      "code": "KNRI11",
      "date": "20/07/2023",
      "isFII": true,
      "price": "1610.28",
      "grossPrice": "1609.80",
      "fee": "0.48",
      "grossAverage": "160.98",
      "quantity": 10,
      "type": "buy",
    }, {
      "average": "88.75",
      "cnpj": "28.152.272/0001-26",
      "code": "RECR11",
      "date": "20/07/2023",
      "isFII": true,
      "price": "1508.69",
      "grossPrice": "1508.24",
      "fee": "0.45",
      "grossAverage": "88.72",
      "quantity": 17,
      "type": "buy",
    }, {
      "average": "222.59",
      "cnpj": "08.431.747/0001-06",
      "code": "HGBS11",
      "date": "20/07/2023",
      "isFII": true,
      "price": "890.35",
      "grossPrice": "890.08",
      "fee": "0.27",
      "grossAverage": "222.52",
      "quantity": 4,
      "type": "buy",
    }, {
      "average": "4.14",
      "cnpj": "76.484.013/0001-45",
      "code": "SAPR4",
      "date": "20/07/2023",
      "isFII": false,
      "price": "2070.62",
      "grossPrice": "2070.00",
      "fee": "0.62",
      "grossAverage": "4.14",
      "quantity": 500,
      "type": "buy",
    }, {
      "average": "11.71",
      "cnpj": "37.663.076/0001-07",
      "code": "AESB3",
      "date": "20/07/2023",
      "isFII": false,
      "price": "2342.70",
      "grossPrice": "2342.00",
      "fee": "0.70",
      "grossAverage": "11.71",
      "quantity": 200,
      "type": "buy",
    }, {
      "average": "28.47",
      "cnpj": "53.113.791/0001-22",
      "code": "TOTS3",
      "date": "20/07/2023",
      "isFII": false,
      "price": "2846.85",
      "grossPrice": "2846.00",
      "fee": "0.85",
      "grossAverage": "28.46",
      "quantity": 100,
      "type": "buy",
    }, {
      "average": "9.69",
      "cnpj": "61.532.644/0001-15",
      "code": "ITSA4",
      "date": "20/07/2023",
      "isFII": false,
      "price": "1938.58",
      "grossPrice": "1938.00",
      "fee": "0.58",
      "grossAverage": "9.69",
      "quantity": 200,
      "type": "buy",
    }, {
      "average": "4.20",
      "cnpj": "89.637.490/0001-45",
      "code": "KLBN4",
      "date": "20/07/2023",
      "isFII": false,
      "price": "2100.63",
      "grossPrice": "2100.00",
      "fee": "0.63",
      "grossAverage": "4.20",
      "quantity": 500,
      "type": "buy",
    }],
    "fees": "7.74",
    "holder": "inter",
    "number": "21748806",
    "sellFees": "0.00",
    "sellTotal": "0.00",
  }];

  const filePath: string = path.join(__dirname, 'notes', 'inter_real_state.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});

test('Note with event', async () => {
  const expected: NegotiationNote[] = [
    {
      "buyFees": "3.82",
      "buyTotal": "12787.91",
      "date": "25/08/2023",
      "deals": [
        {
          "average": "4.51",
          "cnpj": "89.637.490/0001-45",
          "code": "KLBN4",
          "date": "25/08/2023",
          "isFII": false,
          "price": "216.54",
          "grossPrice": "216.48",
          "fee": "0.06",
          "grossAverage": "4.51",
          "quantity": 48,
          "type": "buy",
        },
        {
          "average": "40.49",
          "cnpj": "07.206.816/0001-15",
          "code": "MDIA3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "2146.08",
          "grossPrice": "2145.44",
          "fee": "0.64",
          "grossAverage": "40.48",
          "quantity": 53,
          "type": "buy",
        },
        {
          "average": "13.94",
          "cnpj": "07.526.557/0001-00",
          "code": "ABEV3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "1812.16",
          "grossPrice": "1811.62",
          "fee": "0.54",
          "grossAverage": "13.94",
          "quantity": 130,
          "type": "buy",
        },
        {
          "average": "17.91",
          "cnpj": "50.746.577/0001-15",
          "code": "CSAN3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "1450.33",
          "grossPrice": "1449.90",
          "fee": "0.43",
          "grossAverage": "17.90",
          "quantity": 81,
          "type": "buy",
        },
        {
          "average": "41.38",
          "cnpj": "02.558.157/0001-62",
          "code": "VIVT3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "1241.47",
          "grossPrice": "1241.10",
          "fee": "0.37",
          "grossAverage": "41.37",
          "quantity": 30,
          "type": "buy",
        },
        {
          "average": "13.61",
          "cnpj": "09.346.601/0001-25",
          "code": "B3SA3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "1102.74",
          "grossPrice": "1102.41",
          "fee": "0.33",
          "grossAverage": "13.61",
          "quantity": 81,
          "type": "buy",
        },
        {
          "average": "36.28",
          "cnpj": "84.429.695/0001-11",
          "code": "WEGE3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "1596.36",
          "grossPrice": "1595.88",
          "fee": "0.48",
          "grossAverage": "36.27",
          "quantity": 44,
          "type": "buy",
        },
        {
          "average": "9.39",
          "cnpj": "61.532.644/0001-15",
          "code": "ITSA4",
          "date": "25/08/2023",
          "isFII": false,
          "price": "572.96",
          "grossPrice": "572.79",
          "fee": "0.17",
          "grossAverage": "9.39",
          "quantity": 61,
          "type": "buy",
        },
        {
          "average": "15.07",
          "cnpj": "60.840.055/0001-31",
          "code": "FLRY3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "874.32",
          "grossPrice": "874.06",
          "fee": "0.26",
          "grossAverage": "15.07",
          "quantity": 58,
          "type": "buy",
        },
        {
          "average": "27.18",
          "cnpj": "61.585.865/0001-51",
          "code": "RADL3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "978.41",
          "grossPrice": "978.12",
          "fee": "0.29",
          "grossAverage": "27.17",
          "quantity": 36,
          "type": "buy",
        },
        {
          "average": "41.92",
          "cnpj": "02.474.103/0001-19",
          "code": "EGIE3",
          "date": "25/08/2023",
          "isFII": false,
          "price": "796.53",
          "grossPrice": "796.29",
          "fee": "0.24",
          "grossAverage": "41.91",
          "quantity": 19,
          "type": "buy",
        },
      ],
      "fees": "3.82",
      "holder": "inter",
      "number": "22328121",
      "sellFees": "0.00",
      "sellTotal": "0.00",
    },
  ];

  const filePath: string = path.join(__dirname, 'notes', 'inter_events.pdf');
  if (!fs.existsSync(filePath)) throw new Error(`Path ${filePath} doesn't exist`);

  const parseResult = await assets.parseNote(filePath, fs.readFileSync(filePath), possiblePasswords);
  expect<NegotiationNote[]>(parseResult).toEqual(expected);
});
