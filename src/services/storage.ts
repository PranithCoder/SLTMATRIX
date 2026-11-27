import { InventoryItem, LedgerTransaction, SubCategoryCode, UserPersona, CustomerIssuance, StockTransfer, SystemAlert } from '../types/inventory';
import {
  pushInventoryToFirestore,
  pushLedgerToFirestore,
  pushIssuancesToFirestore,
  pushTransfersToFirestore,
  pushUsersToFirestore,
  pushSingleUser,
  deleteSingleUser,
  fetchUsersFromFirestore,
} from './firestoreService';

const STORAGE_KEYS = {
  INVENTORY: 'slt_matrix_inventory_v5',
  LEDGER: 'slt_matrix_ledger_v5',
  OFFLINE_QUEUE: 'slt_matrix_offline_queue_v1',
  ACTIVE_USER: 'slt_matrix_active_user_v1',
  IS_OFFLINE_SIMULATED: 'slt_matrix_offline_simulated',
  HIGH_CONTRAST: 'slt_matrix_high_contrast',
  CUSTOMER_ISSUANCES: 'slt_matrix_customer_issuances_v2',
  TRANSFERS: 'slt_matrix_transfers_v3',
  AUTH_SESSION: 'slt_matrix_auth_session_v1',
  USERS: 'slt_matrix_users_prod_v1',
  SYSTEM_ALERTS: 'slt_matrix_alerts_v1',
};

export const MOCK_AUTH_CREDENTIALS = {
  email: 'kanishka@slt.lk',
  password: 'kanishka@123',
  name: 'Mr. Kanishka',
  role: 'ADMIN_IBT',
  title: 'IBT Lead & Infrastructure Supervisor',
  branch: 'SLT-MOBITEL Colombo HQ / Regional Ops',
};

export const INITIAL_USERS: UserPersona[] = [
  {
    id: 'USR-KANISHKA',
    name: 'Mr. Kanishka',
    email: 'kanishka@slt.lk',
    password: 'kanishka@123',
    role: 'ADMIN_IBT',
    title: 'IBT Lead & Infrastructure Supervisor',
    branch: 'SLT-MOBITEL Colombo HQ / Regional Ops',
    isOnline: true,
    lastActive: 'Just now',
    createdDate: '2025-01-01',
  },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    "id": "nc-1",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPERTR042",
    "description": "ADSL ROUTER 4-PORT (WI-FI) - FIBERHOME HG-180 (DOT LOGO)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-2",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPERTR022S",
    "description": "ADSL ROUTER 4-PORT (WI-FI) - TP LINK TD-W8951ND (DOT LOGO) (SERIAL ENABLED)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 7,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-3",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "NWKWFM066",
    "description": "ARUBA AP-503 (RW) UNIFIED AP",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250502-999",
    "locator": "TC-01-SF-250502-999"
  },
  {
    "id": "nc-4",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC011",
    "description": "BOLT & NUT - L117 (6 1/2\" x 1/2\")",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 40,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-5",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC012",
    "description": "BOLT & NUT - L118 (7\" x 1/2\")",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 30,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-6",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "NWKEAC084",
    "description": "C1121X-8P ISR 1100 8P DUAL GE SFP WAN 8GB ROUTER",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 4,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-7",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEFTH075S",
    "description": "C-DATA FD614GS1-R580 ONT with WiFi 6 and 04 GE ports",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 200,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [
      "DFCD22E0880C",
      "DFCD22E09181",
      "DFCD22E083C2",
      "DFCD22E083D4",
      "DFCD22E08EC3",
      "DFCD22E0C031",
      "DFCD22E0C094",
      "DFCD22E08E96",
      "DFCD22E0BEDB",
      "DFCD22E0AEEE",
      "DFCD22E0AF1B",
      "DFCD22E08B12",
      "DFCD22E08B1B",
      "DFCD22E08B24",
      "DFCD22E08B36",
      "DFCD22E09139",
      "DFCD22E08878",
      "DFCD22E08881",
      "DFCD22E089BC",
      "DFCD22E089C5",
      "DFCD22E089CE",
      "DFCD22E089D7",
      "DFCD22E089E0",
      "DFCD22E08440",
      "DFCD22E0C0AF",
      "DFCD22E0C199",
      "DFCD22E0C1FC",
      "DFCD22E0C20E",
      "DFCD22E0C232",
      "DFCD22E083A7",
      "DFCD22E08E7B",
      "DFCD22E0BEB7",
      "DFCD22E0AF09",
      "DFCD22E08B48",
      "DFCD22E0885D",
      "DFCD22E08452",
      "DFCD22E0C190",
      "DFCD22E0C1C6",
      "DFCD22E0C1CF",
      "DFCD22E0BF23",
      "DFCD22E0C055",
      "DFCD22E0C05E",
      "DFCD22E0AEB8",
      "DFCD22E0AECA",
      "DFCD22E08974",
      "DFCD22E0842E",
      "DFCD22E0C0C1",
      "DFCD22E083EF",
      "DFCD22E083F8",
      "DFCD22E08E4E",
      "DFCD22E0BED2",
      "DFCD22E09130",
      "DFCD22E0914B",
      "DFCD22E08998",
      "DFCD22E0C229",
      "DFCD22E08E60",
      "DFCD22E08EA8",
      "DFCD22E08EBA",
      "DFCD22E0AE9D",
      "DFCD22E0AF24",
      "DFCD22E08ADC",
      "DFCD22E091A5",
      "DFCD22E08842",
      "DFCD22E08947",
      "DFCD22E0C0CA",
      "DFCD22E0C187",
      "DFCD22E0BF2C",
      "DFCD22E08EB1",
      "DFCD22E0AEF7",
      "DFCD22E09178",
      "DFCD22E08413",
      "DFCD22E0BF62",
      "DFCD22E08E3C",
      "DFCD22E08E69",
      "DFCD22E089AA",
      "DFCD22E08449",
      "DFCD22E0C1D8",
      "DFCD22E0C1E1",
      "DFCD22E083CB",
      "DFCD22E0C067",
      "DFCD22E0BEED",
      "DFCD22E0AEE5",
      "DFCD22E09166",
      "DFCD22E08830",
      "DFCD22E0C1B4",
      "DFCD22E08EDE",
      "DFCD22E08E9F",
      "DFCD22E0BEF6",
      "DFCD22E0AED3",
      "DFCD22E08AF7",
      "DFCD22E0888A",
      "DFCD22E089B3",
      "DFCD22E0C1A2",
      "DFCD22E0C1F3",
      "DFCD22E0C03A",
      "DFCD22E0BEC0",
      "DFCD22E0AF12",
      "DFCD22E0881E",
      "DFCD22E0897D",
      "DFCD22E0C09D",
      "DFCD22E0BEE4",
      "DFCD22E08AB8",
      "DFCD22E09154",
      "DFCD22E08854",
      "DFCD22E0896B",
      "DFCD22E083B0",
      "DFCD22E08E45",
      "DFCD22E0AF36",
      "DFCD22E0AF00",
      "DFCD22E08B09",
      "DFCD22E0919C",
      "DFCD22E08815",
      "DFCD22E089A1",
      "DFCD22E0C1EA",
      "DFCD22E0BF50",
      "DFCD22E0AEC1",
      "DFCD22E08B51",
      "DFCD22E0C205",
      "DFCD22E0C028",
      "DFCD22E0AEA6",
      "DFCD22E08AAF",
      "DFCD22E087E8",
      "DFCD22E08866",
      "DFCD22E089E9",
      "DFCD22E0840A",
      "DFCD22E0BF08",
      "DFCD22E0BEC9",
      "DFCD22E0AE8B",
      "DFCD22E08ACA",
      "DFCD22E08803",
      "DFCD22E08401",
      "DFCD22E09127",
      "DFCD22E0BF59",
      "DFCD22E0911E",
      "DFCD22E0918A",
      "DFCD22E087FA",
      "DFCD22E0AEAF",
      "DFCD22E08E72",
      "DFCD22E0AEDC",
      "DFCD22E08950",
      "DFCD22E0C1AB",
      "DFCD22E08E33",
      "DFCD22E08B00",
      "DFCD22E087F1",
      "DFCD22E0C0B8",
      "DFCD22E08ECC",
      "DFCD22E0AF2D",
      "DFCD22E09142",
      "DFCD22E0915D",
      "DFCD22E0898F",
      "DFCD22E0BF1A",
      "DFCD22E0AE94",
      "DFCD22E08AC1",
      "DFCD22E087DF",
      "DFCD22E08986",
      "DFCD22E0C043",
      "DFCD22E08B2D",
      "DFCD22E08437",
      "DFCD22E0BF3E",
      "DFCD22E08839",
      "DFCD22E0C0A6",
      "DFCD22E0BF47",
      "DFCD22E0C08B",
      "DFCD22E09103",
      "DFCD22E08962",
      "DFCD22E0C04C",
      "DFCD22E08AE5",
      "DFCD22E09193",
      "DFCD22E0C1BD",
      "DFCD22E0C079",
      "DFCD22E08AEE",
      "DFCD22E083E6",
      "DFCD22E08E57",
      "DFCD22E0916F",
      "DFCD22E0C217",
      "DFCD22E08E84",
      "DFCD22E09115",
      "DFCD22E08959",
      "DFCD22E08E8D",
      "DFCD22E08827",
      "DFCD22E0BF35",
      "DFCD22E0BF11",
      "DFCD22E0BEFF",
      "DFCD22E0841C",
      "DFCD22E08B3F",
      "DFCD22E0884B",
      "DFCD22E089F2",
      "DFCD22E08425",
      "DFCD22E083B9",
      "DFCD22E08AD3",
      "DFCD22E0886F",
      "DFCD22E091AE",
      "DFCD22E0C082",
      "DFCD22E0910C",
      "DFCD22E0C01F",
      "DFCD22E08ED5",
      "DFCD22E0C220",
      "DFCD22E08B5A",
      "DFCD22E0C070",
      "DFCD22E083DD"
    ],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-8",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC016",
    "description": "CLEAT DROPWIRE",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2200,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240302-999",
    "locator": "TC-01-SF-240302-999"
  },
  {
    "id": "nc-9",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPCPL009",
    "description": "CONCRETE POLE LOW COST - L22 (22 FT / 6.7 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 27,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240302-999",
    "locator": "TC-01-SF-240302-999"
  },
  {
    "id": "nc-10",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPCPL007",
    "description": "CONCRETE POLE SPUN - L22 (22 FT / 6.7 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 7,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240302-999",
    "locator": "TC-01-SF-240302-999"
  },
  {
    "id": "nc-11",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPCNT017",
    "description": "CONNECTOR (DROPWIRE CABLE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 205,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260001-999",
    "locator": "TC-01-SF-260001-999"
  },
  {
    "id": "nc-12",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT004",
    "description": "CPE 1424 SHDSL ADVANCED EFM/ATM FEE 1-PORT",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-13",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT004S",
    "description": "CPE 1424 SHDSL ADVANCED EFM/ATM FEE 1-PORT (SERIAL ENABLE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 5,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260504-999",
    "locator": "TC-01-SF-260504-999"
  },
  {
    "id": "nc-14",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT006",
    "description": "CPE 1432 SHDSL ATM V.35 1-PORT",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-162802-999",
    "locator": "TC-01-SF-162802-999"
  },
  {
    "id": "nc-15",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT081S",
    "description": "CPE ONEACCESS ONE421",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 7,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240504-999",
    "locator": "TC-01-SF-240504-999"
  },
  {
    "id": "nc-16",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPERD007",
    "description": "EARTH ROD 120 cm (DRIVING SPIKE-END SLEEVE) 0.56 mm",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 70,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240302-999",
    "locator": "TC-01-SF-240302-999"
  },
  {
    "id": "nc-17",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "NWKWFM067",
    "description": "ETHERNET MIDSPAN INJECTOR (POE+ 30W)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250502-999",
    "locator": "TC-01-SF-250502-999"
  },
  {
    "id": "nc-18",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPFTA002",
    "description": "FAC CONNECTOR",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 320,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-19",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPFTA003",
    "description": "FIBER DROP WIRE",
    "rev": "",
    "primaryUom": "km",
    "unit": "METERS",
    "quantity": 42,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-20",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPFTA005",
    "description": "FIBER DROP WIRE RETAINER (WHITE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2850,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-21",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPFTA007",
    "description": "FIBRE ROSETTE BOX",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 15,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-22",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "NWKSRG261",
    "description": "FORTIGATE-40F",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-23",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEFTH064S",
    "description": "FTTH ONT - TENDA / HG7",
    "rev": "",
    "primaryUom": "Pkg",
    "unit": "SETS",
    "quantity": 5,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [
      "TDTCE4CA6178",
      "TDTCE4CA6100",
      "TDTCE4C84730",
      "TDTCE4C81BE8",
      "TDTCE4C84768"
    ],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-24",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEFTH065S",
    "description": "FTTH ONT/ONU - C-DATA/ FD602GW-DX-R410",
    "rev": "",
    "primaryUom": "Pkg",
    "unit": "SETS",
    "quantity": 290,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [
      "DFCD249B4F54",
      "DFCD249B3E14",
      "DFCD249B511C",
      "DFCD249B3EC8",
      "DFCD249B4570",
      "DFCD249B40F0",
      "DFCD249B3610",
      "DFCD249B3C58",
      "DFCD249B4DF8",
      "DFCD249B4B4C",
      "DFCD249B4BDC",
      "DFCD249B382C",
      "DFCD249B3C7C",
      "DFCD249B4EE8",
      "DFCD249B3E08",
      "DFCD249B5044",
      "DFCD249B5068",
      "DFCD249B3F64",
      "DFCD249B40C0",
      "DFCD249B3634",
      "DFCD249B3C64",
      "DFCD249B4E7C",
      "DFCD249B4E34",
      "DFCD249B4C0C",
      "DFCD249B3964",
      "DFCD249B4B10",
      "DFCD249B3820",
      "DFCD249B4138",
      "DFCD249B4F90",
      "DFCD249B3E74",
      "DFCD249B50F8",
      "DFCD249B3F40",
      "DFCD249B412C",
      "DFCD249B4DC8",
      "DFCD249B4C30",
      "DFCD249B4C84",
      "DFCD249B4B70",
      "DFCD249B3868",
      "DFCD249B4AB0",
      "DFCD249B3DD8",
      "DFCD249B502C",
      "DFCD249B50E0",
      "DFCD249B43F0",
      "DFCD249B3EE0",
      "DFCD249B4558",
      "DFCD249B45DC",
      "DFCD249B4E10",
      "DFCD249B3988",
      "DFCD249B4B34",
      "DFCD249B4BD0",
      "DFCD249B3898",
      "DFCD249B38F8",
      "DFCD249B4EF4",
      "DFCD249B4F00",
      "DFCD249B4360",
      "DFCD249B3E38",
      "DFCD249B5008",
      "DFCD249B45D0",
      "DFCD249B40FC",
      "DFCD249B4E28",
      "DFCD249B3850",
      "DFCD249B4F0C",
      "DFCD249B4F60",
      "DFCD249B4330",
      "DFCD249B3E2C",
      "DFCD249B43FC",
      "DFCD249B3EEC",
      "DFCD249B40E4",
      "DFCD249B4114",
      "DFCD249B36A0",
      "DFCD249B3BEC",
      "DFCD249B39B8",
      "DFCD249B38EC",
      "DFCD249B4144",
      "DFCD249B433C",
      "DFCD249B3DC0",
      "DFCD249B50D4",
      "DFCD249B4534",
      "DFCD249B409C",
      "DFCD249B3658",
      "DFCD249B36C4",
      "DFCD249B36D0",
      "DFCD249B4DEC",
      "DFCD249B4ABC",
      "DFCD249B4BC4",
      "DFCD249B4FB4",
      "DFCD249B3DB4",
      "DFCD249B3E8C",
      "DFCD249B3EA4",
      "DFCD249B5038",
      "DFCD249B3F28",
      "DFCD249B454C",
      "DFCD249B3670",
      "DFCD249B36B8",
      "DFCD249B3C28",
      "DFCD249B3C4C",
      "DFCD249B4E4C",
      "DFCD249B39AC",
      "DFCD249B4AF8",
      "DFCD249B36E8",
      "DFCD249B4FE4",
      "DFCD249B4414",
      "DFCD249B3F4C",
      "DFCD249B3628",
      "DFCD249B4B58",
      "DFCD249B36DC",
      "DFCD249B4F9C",
      "DFCD249B3DFC",
      "DFCD249B50B0",
      "DFCD249B43CC",
      "DFCD249B44E0",
      "DFCD249B3BC8",
      "DFCD249B4D98",
      "DFCD249B4B04",
      "DFCD249B4B64",
      "DFCD249B4FCC",
      "DFCD249B5080",
      "DFCD249B3F58",
      "DFCD249B3640",
      "DFCD249B4B40",
      "DFCD249B3838",
      "DFCD249B3E68",
      "DFCD249B5098",
      "DFCD249B439C",
      "DFCD249B45E8",
      "DFCD249B3994",
      "DFCD249B4B94",
      "DFCD249B38C8",
      "DFCD249B3C94",
      "DFCD249B4384",
      "DFCD249B5050",
      "DFCD249B45F4",
      "DFCD249B364C",
      "DFCD249B4BAC",
      "DFCD249B4F3C",
      "DFCD249B4354",
      "DFCD249B43C0",
      "DFCD249B4408",
      "DFCD249B3664",
      "DFCD249B36AC",
      "DFCD249B4C24",
      "DFCD249B3DA8",
      "DFCD249B508C",
      "DFCD249B40CC",
      "DFCD249B3694",
      "DFCD249B3BB0",
      "DFCD249B4EB8",
      "DFCD249B4E1C",
      "DFCD249B4B7C",
      "DFCD249B4F48",
      "DFCD249B4FF0",
      "DFCD249B505C",
      "DFCD249B43D8",
      "DFCD249B3F34",
      "DFCD249B3C34",
      "DFCD249B4EAC",
      "DFCD249B4C18",
      "DFCD249B3844",
      "DFCD249B4EDC",
      "DFCD249B4C78",
      "DFCD249B4F18",
      "DFCD249B3F04",
      "DFCD249B4B1C",
      "DFCD249B4564",
      "DFCD249B3EBC",
      "DFCD249B45AC",
      "DFCD249B38B0",
      "DFCD249B3ED4",
      "DFCD249B3BD4",
      "DFCD249B4ED0",
      "DFCD249B5074",
      "DFCD249B3BBC",
      "DFCD249B3F1C",
      "DFCD249B3814",
      "DFCD249B4F6C",
      "DFCD249B5020",
      "DFCD249B3F10",
      "DFCD249B406C",
      "DFCD249B3BE0",
      "DFCD249B4AD4",
      "DFCD249B3C70",
      "DFCD249B4FC0",
      "DFCD249B3E44",
      "DFCD249B50C8",
      "DFCD249B4078",
      "DFCD249B367C",
      "DFCD249B4DA4",
      "DFCD249B4AE0",
      "DFCD249B38D4",
      "DFCD249B4348",
      "DFCD249B3C04",
      "DFCD249B4C54",
      "DFCD249B4BE8",
      "DFCD249B3808",
      "DFCD249B3E5C",
      "DFCD249B5128",
      "DFCD249B4510",
      "DFCD249B4090",
      "DFCD249B4C00",
      "DFCD249B4BA0",
      "DFCD249B385C",
      "DFCD249B36F4",
      "DFCD249B4F84",
      "DFCD249B5134",
      "DFCD249B4084",
      "DFCD249B4AEC",
      "DFCD249B4F24",
      "DFCD249B436C",
      "DFCD249B43B4",
      "DFCD249B4540",
      "DFCD249B3688",
      "DFCD249B4E04",
      "DFCD249B4BB8",
      "DFCD249B4FA8",
      "DFCD249B4390",
      "DFCD249B50EC",
      "DFCD249B361C",
      "DFCD249B4E64",
      "DFCD249B4BF4",
      "DFCD249B3D90",
      "DFCD249B3DCC",
      "DFCD249B4FFC",
      "DFCD249B5110",
      "DFCD249B4588",
      "DFCD249B3C1C",
      "DFCD249B4E94",
      "DFCD249B4E58",
      "DFCD249B38A4",
      "DFCD249B38BC",
      "DFCD249B5014",
      "DFCD249B40B4",
      "DFCD249B3958",
      "DFCD249B3D9C",
      "DFCD249B3E80",
      "DFCD249B4108",
      "DFCD249B4DBC",
      "DFCD249B3904",
      "DFCD249B40A8",
      "DFCD249B4C6C",
      "DFCD249B37F0",
      "DFCD249B3EF8",
      "DFCD249B4D8C",
      "DFCD249B3874",
      "DFCD249B4F30",
      "DFCD249B451C",
      "DFCD249B4EC4",
      "DFCD249B3E98",
      "DFCD249B45C4",
      "DFCD249B4E70",
      "DFCD249B4F78",
      "DFCD249B5104",
      "DFCD249B3EB0",
      "DFCD249B4120",
      "DFCD249B4E88",
      "DFCD249B4AC8",
      "DFCD249B4528",
      "DFCD249B4DB0",
      "DFCD249B4B28",
      "DFCD249B4B88",
      "DFCD249B43E4",
      "DFCD249B4060",
      "DFCD249B3E50",
      "DFCD249B50BC",
      "DFCD249B50A4",
      "DFCD249B4D80",
      "DFCD249B4C3C",
      "DFCD249B3BF8",
      "DFCD249B3E20",
      "DFCD249B43A8",
      "DFCD249B40D8",
      "DFCD249B4C60",
      "DFCD249B45A0",
      "DFCD249B388C",
      "DFCD249B4DE0",
      "DFCD249B4C48",
      "DFCD249B457C",
      "DFCD249B4DD4",
      "DFCD249B4594",
      "DFCD249B3880",
      "DFCD249B3DF0",
      "DFCD249B3C88",
      "DFCD249B3C40",
      "DFCD249B45B8",
      "DFCD249B4378",
      "DFCD249B3DE4",
      "DFCD249B3C10",
      "DFCD249B4E40",
      "DFCD249B37FC",
      "DFCD249B4FD8",
      "DFCD249B4EA0"
    ],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-25",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC018",
    "description": "HOOK \"C\"",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 135,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250103-999",
    "locator": "TC-01-SF-250103-999"
  },
  {
    "id": "nc-26",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC018",
    "description": "HOOK \"C\"",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 150,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-27",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC017",
    "description": "HOOK \"L\"",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 433,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-28",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT039",
    "description": "IADS WITH 4 ANALOG RJ-11 PORTS (WITH LOCAL SURVIVABILITY)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-29",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT074",
    "description": "IP PHONE - GRANDSTREAM GRP-2602P + POWER ADAPTER",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-30",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEDAT068",
    "description": "IP PHONE - GRANDSTREAM GXP-1782",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-31",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "NWKEAC053",
    "description": "ISR1100-4G ISR1100 SERIES ROUTER, 4 ETH LAN/WAN PORTS, 4G RAM",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-32",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "NWKWFM055",
    "description": "MOUNT BASIC WHITE KIT (AP-220-MNT-W1W )",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250502-999",
    "locator": "TC-01-SF-250502-999"
  },
  {
    "id": "nc-33",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEFTH038S",
    "description": "NOKIA G-1425G-A/B DUAL BAND GPON INDOOR ONT, 1POTS, 4GE, WIFI 200MW, SC/APC, SLT LOGO, 5DBI EXT ANTENNA. UK PLUG",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 5,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-190106-999",
    "locator": "TC-01-SF-190106-999"
  },
  {
    "id": "nc-34",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC070",
    "description": "PVC CASINGS (16mm x 12.5mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 1296,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-35",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC070",
    "description": "PVC CASINGS (16mm x 12.5mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 123,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250103-999",
    "locator": "TC-01-SF-250103-999"
  },
  {
    "id": "nc-36",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPWIR026",
    "description": "PVC EARTH WIRE 7/0.67 (2.5 Sq.mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 265,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240302-999",
    "locator": "TC-01-SF-240302-999"
  },
  {
    "id": "nc-37",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPWIR011",
    "description": "PVC TWIN CABLE 1/10 (0.65 mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 600,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-38",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "ITEACC038",
    "description": "RJ45 CONNECTOR",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 700,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-39",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "ITEACC038",
    "description": "RJ45 CONNECTOR",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 669,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250103-999",
    "locator": "TC-01-SF-250103-999"
  },
  {
    "id": "nc-40",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPESTB038V",
    "description": "SET TOP BOX (STB) - SEIE00SLT (PACK)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 47,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [
      "2CD8AED0E1EA",
      "2CD8AED0E216",
      "2CD8AED0E43B",
      "2CD8AED0F921",
      "2CD8AED0E2EA",
      "2CD8AED0E2A7",
      "2CD8AED0FAF3",
      "2CD8AED1245B",
      "2CD8AED0FA19",
      "2CD8AED0E270",
      "2CD8AED0E363",
      "2CD8AED0E396",
      "2CD8AED1014B",
      "2CD8AED0F99E",
      "2CD8AED0D8DE",
      "2CD8AED0EC0B",
      "2CD8AED0E38F",
      "2CD8AED0EBB6",
      "2CD8AED12175",
      "2CD8AED12028",
      "2CD8AED0E433",
      "2CD8AED0E293",
      "2CD8AED0EA9B",
      "2CD8AED0FC2E",
      "2CD8AED0F9B1",
      "2CD8AED0EC26",
      "2CD8AED0D8D8",
      "2CD8AED0E338",
      "2CD8AED1213B",
      "2CD8AED0F9B7",
      "2CD8AED0E366",
      "2CD8AED0F91D",
      "2CD8AED0FA23",
      "2CD8AED0FB34",
      "2CD8AED0E9C0",
      "2CD8AED10B19",
      "2CD8AED0F924",
      "2CD8AED0E2F2",
      "2CD8AED0EC6F",
      "2CD8AED0E3AA",
      "2CD8AED0D73A",
      "2CD8AED0D967",
      "2CD8AED0D966",
      "2CD8AED12434",
      "2CD8AED0F9C0",
      "2CD8AED0E0FD",
      "2CD8AED0FAF7"
    ],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF--",
    "locator": "TC-01-SF--"
  },
  {
    "id": "nc-41",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC004",
    "description": "STAPLE WIRE CABLE CLIP (4 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 100,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250103-999",
    "locator": "TC-01-SF-250103-999"
  },
  {
    "id": "nc-42",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC004",
    "description": "STAPLE WIRE CABLE CLIP (4 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 6200,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-43",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPACC005",
    "description": "STAPLE WIRE CABLE CLIP (5 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 6805,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-44",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "OSPSTP007",
    "description": "STATION PROTECTOR",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 11,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-240302-999",
    "locator": "TC-01-SF-240302-999"
  },
  {
    "id": "nc-45",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEPST048S",
    "description": "TELEPHONE KAER/TS-500 (SERIAL ENABLED)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 60,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250201-999",
    "locator": "TC-01-SF-250201-999"
  },
  {
    "id": "nc-46",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "CPEPST013S",
    "description": "TELEPHONE PANASONIC KX TS 500MXW (IVORY) (SERIAL ENABLED)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": true,
    "serialNumbers": [],
    "minThreshold": 1,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260001-999",
    "locator": "TC-01-SF-260001-999"
  },
  {
    "id": "nc-47",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "ITEACC046",
    "description": "UTP CABLE CAT 5E",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 1830,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-260103-999",
    "locator": "TC-01-SF-260103-999"
  },
  {
    "id": "nc-48",
    "org": "OTC",
    "subCategory": "TCOPNC",
    "mainCategory": "New Connection",
    "materialCode": "ITEACC046",
    "description": "UTP CABLE CAT 5E",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 305,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SF-250103-999",
    "locator": "TC-01-SF-250103-999"
  },
  {
    "id": "cdr-1",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFIT001",
    "description": "AERIAL CABLE FITTING - MILD ANGLED",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 16,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-02-CDR-260107-999",
    "locator": "TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-2",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFIT002",
    "description": "AERIAL CABLE FITTING - SHARP ANGLED",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 9,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999 / TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-3",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFIT003",
    "description": "AERIAL CABLE FITTING - STRAIGHT",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 65,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-02-CDR-260107-999",
    "locator": "TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-4",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFIT011",
    "description": "AERIAL CABLE FITTING FOR SPUN POLE - SHARP ANGLED",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 5,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999"
  },
  {
    "id": "cdr-5",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "HDBHDW351",
    "description": "BARBED WIRE GALVANIZED",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-6",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC010",
    "description": "BOLT & NUT - L116 (6\" x 1/2\")",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 4,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH--"
  },
  {
    "id": "cdr-7",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCACC064",
    "description": "BRANCH OFF KIT (LARGE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-8",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCACC062",
    "description": "BRANCH OFF KIT (SMALL)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-9",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC015",
    "description": "BRIDLE RING",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 157,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999 / TC-01-REH-260001-999 / TC-01-REH-162103-999"
  },
  {
    "id": "cdr-10",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCARL009",
    "description": "CABLE AERIAL (0.5 mm/10 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 1400,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999"
  },
  {
    "id": "cdr-11",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "BCPCARL014",
    "description": "CABLE AERIAL (0.5 mm/100 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 457,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SSD-160203-999",
    "locator": "TC-01-SSD-160203-999 / TC-01-REH-130307-999"
  },
  {
    "id": "cdr-12",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCARL014",
    "description": "CABLE AERIAL (0.5 mm/100 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 885,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999 / TC-01-REH-160203-999"
  },
  {
    "id": "cdr-13",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "BCPCARL015",
    "description": "CABLE AERIAL (0.5 mm/150 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 15,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-150202-999",
    "locator": "TC-01-REH-150202-999"
  },
  {
    "id": "cdr-14",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCARL015",
    "description": "CABLE AERIAL (0.5 mm/150 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 420,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-162103-999",
    "locator": "TC-01-REH-162103-999"
  },
  {
    "id": "cdr-15",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCARL010",
    "description": "CABLE AERIAL (0.5 mm/20 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 244,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999"
  },
  {
    "id": "cdr-16",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "BCPCARL012",
    "description": "CABLE AERIAL (0.5 mm/50 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 597,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-162103-999",
    "locator": "TC-01-REH-162103-999 / TC-01-SSD-160203-999 / TC-01-REH-130307-999"
  },
  {
    "id": "cdr-17",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCARL012",
    "description": "CABLE AERIAL (0.5 mm/50 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 100,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-162103-999",
    "locator": "TC-01-REH-162103-999"
  },
  {
    "id": "cdr-18",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "BCPCARL016",
    "description": "CABLE AERIAL S/S U/TWIN (0.5 mm/200 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 218,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH-- / TC-01-REH-260001-999"
  },
  {
    "id": "cdr-19",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "BCPCARL011",
    "description": "CABLE AERIAL S/S U/TWIN (0.5 mm/30 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 28,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SSD-160202-999",
    "locator": "TC-01-SSD-160202-999"
  },
  {
    "id": "cdr-20",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCUGC056",
    "description": "CABLE UG (0.5 mm/10 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 37,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999"
  },
  {
    "id": "cdr-21",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "BCPCUGC056",
    "description": "CABLE UG (0.5 mm/10 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 114,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SSD-160203-999",
    "locator": "TC-01-SSD-160203-999"
  },
  {
    "id": "cdr-22",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCUGC057",
    "description": "CABLE UG (0.5 mm/20 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 530,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999"
  },
  {
    "id": "cdr-23",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCUGC062",
    "description": "CABLE UG (0.5 mm/200 PR)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 260,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999"
  },
  {
    "id": "cdr-24",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCCT023",
    "description": "CCT PROTECTED EXTERNAL (10PR)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 27,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999 / TC-01-CDR-250002-999 / TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-25",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "CPCACC002",
    "description": "CLOSURE UG (43-8-200)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 15,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-26",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCPL003",
    "description": "CONCRETE POLE - L24 (24 FT / 7.5 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 11,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260001-999",
    "locator": "TC-01-CDR-260001-999"
  },
  {
    "id": "cdr-27",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCPL004",
    "description": "CONCRETE POLE - L26 (26 FT / 8.0 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 20,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260001-999",
    "locator": "TC-01-CDR-260001-999 / TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-28",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCPL005",
    "description": "CONCRETE POLE - L30 (30 FT / 9.0 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 12,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999 / TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-29",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCPL009",
    "description": "CONCRETE POLE LOW COST - L22 (22 FT / 6.7 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 43,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-02-CDR-260107-999",
    "locator": "TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-30",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCPL007",
    "description": "CONCRETE POLE SPUN - L22 (22 FT / 6.7 m)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 8,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999 / TC-01-SSD-160203-999 / TC-01-SSD--"
  },
  {
    "id": "cdr-31",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCNT017",
    "description": "CONNECTOR (DROPWIRE CABLE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 3600,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999 / TC-01-CDR-250002-999 / TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-32",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCNT002",
    "description": "CONNECTOR UY 2 (0.4 mm - 0.9 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1000,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-33",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCBM049",
    "description": "CROSS CONNECTION CABINET WITH LOCK - KRONE 59M2",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH--"
  },
  {
    "id": "cdr-34",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCBM052",
    "description": "DOOR RETAINER - KRONE 59M2",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH--"
  },
  {
    "id": "cdr-35",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPWIR001",
    "description": "DROP WIRE SELF SUPPORTING (0.65 mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 500,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999 / TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-36",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCBM045",
    "description": "EARTH CONNECTOR OF CABINET - KRONE 83A/59M2",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH--"
  },
  {
    "id": "cdr-37",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPERD007",
    "description": "EARTH ROD 120 cm (DRIVING SPIKE-END SLEEVE) 0.56 mm",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 67,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999 / TC-02-CDR-260107-999 / TC-01-REH-250104-999"
  },
  {
    "id": "cdr-38",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFTA002",
    "description": "FAC CONNECTOR",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 20,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-39",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFTA001",
    "description": "FIBER DISTRIBUTION POINT",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 17,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-02-CDR-260107-999",
    "locator": "TC-02-CDR-260107-999 / TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-40",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC061",
    "description": "FIBER DISTRIBUTION POINT - POLE MOUNT",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-190106-999",
    "locator": "TC-01-REH-190106-999"
  },
  {
    "id": "cdr-41",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFTA003",
    "description": "FIBER DROP WIRE",
    "rev": "",
    "primaryUom": "km",
    "unit": "METERS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-42",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC076",
    "description": "FIBER DROP WIRE RETAINER (NON-METALLIC)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 250,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999"
  },
  {
    "id": "cdr-43",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFTA005",
    "description": "FIBER DROP WIRE RETAINER (WHITE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 222,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250002-999",
    "locator": "TC-01-CDR-250002-999 / TC-01-CDR-260104-999 / TC-01-REH-230101-999"
  },
  {
    "id": "cdr-44",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFTA015",
    "description": "FIBER SLEEVE 60 MM (DOUBLE ROD) WITH A PROTECTION BOX",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 50,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-45",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPFTA004",
    "description": "FIBER SPLITTER 1:8 (PLC TYPE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 6,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999 / TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-46",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OFCACC032",
    "description": "FIBER SPLITTER 1:8 (PLC TYPE)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999"
  },
  {
    "id": "cdr-47",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCBM060",
    "description": "FIBER TERMINATION CABINET (POLE MOUNT 16 PORTS)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 1,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-190106-999",
    "locator": "TC-01-REH-190106-999"
  },
  {
    "id": "cdr-48",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCBM050",
    "description": "FIXING MATERIAL FOR BACK MOUNT FRAME - KRONE 59M2",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 4,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH--"
  },
  {
    "id": "cdr-49",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC022",
    "description": "GRIP WIRE PREFORMED STAINLESS STEEL CABLE (14 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 10,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-50",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC023",
    "description": "GRIP WIRE PREFORMED STAINLESS STEEL CABLE (18 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 106,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999 / TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-51",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC026",
    "description": "GRIP WIRE PREFORMED STAINLESS STEEL CABLE (38 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 43,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999"
  },
  {
    "id": "cdr-52",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC072",
    "description": "GRIP WIRE PREFORMED STAINLESS STEEL CABLE (8 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 50,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-53",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC018",
    "description": "HOOK \"C\"",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-54",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC017",
    "description": "HOOK \"L\"",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 17,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999"
  },
  {
    "id": "cdr-55",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPCBM046",
    "description": "IRON CLAMP OF CABINET - KRONE 83A/59M2",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 2,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH--",
    "locator": "TC-01-REH--"
  },
  {
    "id": "cdr-56",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OFCARL023",
    "description": "OPTICAL FIBER CABLE AERIAL 4-CORE - NON RIBBON TYPE",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 4456,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-02-CDR-260107-999",
    "locator": "TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-57",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPWIR026",
    "description": "PVC EARTH WIRE 7/0.67 (2.5 Sq.mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 300,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-02-CDR-260107-999",
    "locator": "TC-02-CDR-260107-999 / TC-01-CDR-260104-999 / TC-01-REH-250104-999"
  },
  {
    "id": "cdr-58",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPWIR011",
    "description": "PVC TWIN CABLE 1/10 (0.65 mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 300,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-260104-999",
    "locator": "TC-01-CDR-260104-999 / TC-01-REH-250104-999"
  },
  {
    "id": "cdr-59",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC014",
    "description": "RETAINER DROPWIRE",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 560,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-250104-999",
    "locator": "TC-01-REH-250104-999 / TC-01-CDR-250104-999 / TC-01-CDR-250002-999 / TC-01-REH-260001-999 / TC-01-CDR-260104-999"
  },
  {
    "id": "cdr-60",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC019",
    "description": "ROD STAY COMPLETE",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 18,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-260001-999",
    "locator": "TC-01-REH-260001-999"
  },
  {
    "id": "cdr-61",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC029",
    "description": "STAINLESS STEEL BAND (10 mm)",
    "rev": "",
    "primaryUom": "m",
    "unit": "METERS",
    "quantity": 616,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-SSD-160202-999",
    "locator": "TC-01-SSD-160202-999 / TC-01-CDR-260104-999 / TC-01-CDR-250104-999 / TC-01-REH-260001-999 / TC-01-CDR-250107-999 / TC-02-CDR-260107-999"
  },
  {
    "id": "cdr-62",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC005",
    "description": "STAPLE WIRE CABLE CLIP (5 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 100,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-63",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPSTP007",
    "description": "STATION PROTECTOR",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 70,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-CDR-250104-999",
    "locator": "TC-01-CDR-250104-999"
  },
  {
    "id": "cdr-64",
    "org": "OTC",
    "subCategory": "TC-OPCDR",
    "mainCategory": "Rehabilitation",
    "materialCode": "OSPACC032",
    "description": "STEEL BUCKLE (13.5 mm)",
    "rev": "",
    "primaryUom": "Ea",
    "unit": "UNITS",
    "quantity": 105,
    "receiving": 0,
    "inbound": 0,
    "isSerialized": false,
    "serialNumbers": [],
    "minThreshold": 5,
    "lastUpdated": "2026-11-27",
    "binLocation": "TC-01-REH-230101-999",
    "locator": "TC-01-REH-230101-999 / TC-01-CDR-250107-999 / TC-01-CDR-260104-999 / TC-02-CDR-260107-999"
  }
];

export const INITIAL_LEDGER: LedgerTransaction[] = [];

export const INITIAL_CUSTOMER_ISSUANCES: CustomerIssuance[] = [];

export const INITIAL_TRANSFERS: StockTransfer[] = [];

class StorageService {
  constructor() {
    this.runCleanSlateMigration();
  }

  runCleanSlateMigration(): void {
    if (typeof window === 'undefined') return;
    const PURGE_KEY = 'SLT_PURGE_DATABASE_RESET_2026_V7';
    if (!localStorage.getItem(PURGE_KEY)) {
      localStorage.setItem(PURGE_KEY, 'true');
      localStorage.removeItem('slt_matrix_inventory_v4');
      localStorage.removeItem('slt_matrix_ledger_v4');
      localStorage.removeItem('slt_matrix_customer_issuances_v1');
      localStorage.removeItem('slt_matrix_transfers_v2');
      localStorage.removeItem('slt_matrix_offline_queue_v1');
      localStorage.removeItem('SLT_PURGE_TEST_DATA_2026_PROD_CLEAN_V2');
      localStorage.removeItem('SLT_CLEAN_SLATE_PROD_OCT2026_FINAL');
      localStorage.removeItem('SLT_PURGE_DUMMY_SERIALS_2026_V1');
      localStorage.removeItem('SLT_PURGE_DATABASE_RESET_2026_V1');
      localStorage.removeItem('SLT_PURGE_DATABASE_RESET_2026_V2');

      // Initialize fresh inventory baseline
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(INITIAL_INVENTORY));
      localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.CUSTOMER_ISSUANCES, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.SYSTEM_ALERTS, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify([]));
    }
  }
  isOffline(): boolean {
    if (typeof window === 'undefined') return false;
    const simulated = localStorage.getItem(STORAGE_KEYS.IS_OFFLINE_SIMULATED) === 'true';
    return simulated || !navigator.onLine;
  }

  setSimulatedOffline(value: boolean) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.IS_OFFLINE_SIMULATED, String(value));
  }

  getHighContrast(): boolean {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEYS.HIGH_CONTRAST) === 'true';
  }

  setHighContrast(value: boolean) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.HIGH_CONTRAST, String(value));
  }

  getActiveUser(): UserPersona {
    if (typeof window === 'undefined') return INITIAL_USERS[0];
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return INITIAL_USERS[0];
  }

  setActiveUser(user: UserPersona) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(user));
  }

  getUsers(): UserPersona[] {
    if (typeof window === 'undefined') return INITIAL_USERS;
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!saved) {
      this.saveUsers(INITIAL_USERS);
      return INITIAL_USERS;
    }
    try {
      const users: UserPersona[] = JSON.parse(saved);
      // Ensure Kanishka admin always exists
      if (!users.some(u => u.role === 'ADMIN_IBT')) {
        const merged = [INITIAL_USERS[0], ...users.filter(u => u.id !== 'USR-KANISHKA')];
        this.saveUsers(merged);
        return merged;
      }
      return users;
    } catch {
      return INITIAL_USERS;
    }
  }

  saveUsers(users: UserPersona[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    pushUsersToFirestore(users).catch((err) =>
      console.warn('[Firestore] Users sync failed:', err)
    );
  }

  addUser(user: Omit<UserPersona, 'id'>): UserPersona {
    const users = this.getUsers();
    const id = `USR-${Date.now().toString(36).toUpperCase()}`;
    const newUser: UserPersona = {
      ...user,
      id,
      isOnline: false,
      lastActive: 'Never',
      createdDate: new Date().toISOString().split('T')[0],
    };
    users.push(newUser);
    this.saveUsers(users);
    pushSingleUser(newUser).catch((err) =>
      console.warn('[Firestore] pushSingleUser failed:', err)
    );
    return newUser;
  }

  updateUser(updated: UserPersona): void {
    const users = this.getUsers().map(u => u.id === updated.id ? updated : u);
    this.saveUsers(users);
    pushSingleUser(updated).catch((err) =>
      console.warn('[Firestore] pushSingleUser failed:', err)
    );
    const active = this.getActiveUser();
    if (active.id === updated.id) {
      this.setActiveUser(updated);
    }
  }

  deleteUser(id: string): boolean {
    const users = this.getUsers();
    const target = users.find(u => u.id === id);
    if (target?.role === 'ADMIN_IBT' || target?.id === 'USR-KANISHKA') {
      return false; // Cannot delete Super Admin Kanishka
    }
    const filtered = users.filter(u => u.id !== id);
    this.saveUsers(filtered);
    deleteSingleUser(id).catch((err) =>
      console.warn('[Firestore] deleteSingleUser failed:', err)
    );
    return true;
  }

  /**
   * Real-Time Stream Inbound Setters (Updates local cache without re-triggering outgoing pushes)
   */
  setLiveInventory(items: InventoryItem[]): void {
    if (typeof window === 'undefined' || !items || items.length === 0) return;
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(items));
  }

  setLiveLedger(txs: LedgerTransaction[]): void {
    if (typeof window === 'undefined' || !txs) return;
    localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify(txs));
  }

  setLiveUsers(users: UserPersona[]): void {
    if (typeof window === 'undefined' || !users || users.length === 0) return;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  setLiveCustomerIssuances(issuances: CustomerIssuance[]): void {
    if (typeof window === 'undefined' || !issuances) return;
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_ISSUANCES, JSON.stringify(issuances));
  }

  setLiveTransfers(transfers: StockTransfer[]): void {
    if (typeof window === 'undefined' || !transfers) return;
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(transfers));
  }

  setUserOnlineStatus(userId: string, isOnline: boolean): void {
    const users = this.getUsers().map(u => {
      if (u.id === userId) {
        return {
          ...u,
          isOnline,
          lastActive: isOnline ? 'Just now' : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
      }
      return u;
    });
    this.saveUsers(users);
    const active = this.getActiveUser();
    if (active.id === userId) {
      this.setActiveUser({
        ...active,
        isOnline,
        lastActive: isOnline ? 'Just now' : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    }
  }

  getInventory(): InventoryItem[] {
    if (typeof window === 'undefined') return INITIAL_INVENTORY;
    const saved = localStorage.getItem(STORAGE_KEYS.INVENTORY);
    if (!saved) {
      this.saveInventory(INITIAL_INVENTORY);
      return INITIAL_INVENTORY;
    }
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      return INITIAL_INVENTORY;
    } catch {
      return INITIAL_INVENTORY;
    }
  }

  updateItemStockStages(itemId: string, stages: { quantity?: number; receiving?: number; inbound?: number }): InventoryItem[] {
    const items = this.getInventory();
    const idx = items.findIndex((i) => i.id === itemId);
    if (idx >= 0) {
      items[idx] = {
        ...items[idx],
        ...stages,
        lastUpdated: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };
      this.saveInventory(items);
    }
    return items;
  }

  saveInventory(items: InventoryItem[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(items));
    // Fire-and-forget Firestore sync
    pushInventoryToFirestore(items).catch((err) =>
      console.warn('[Firestore] Inventory sync failed:', err)
    );
  }

  getLedger(): LedgerTransaction[] {
    if (typeof window === 'undefined') return INITIAL_LEDGER;
    const saved = localStorage.getItem(STORAGE_KEYS.LEDGER);
    if (!saved) {
      this.saveLedger(INITIAL_LEDGER);
      return INITIAL_LEDGER;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_LEDGER;
    }
  }

  saveLedger(txs: LedgerTransaction[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify(txs));
    // Fire-and-forget Firestore sync
    pushLedgerToFirestore(txs).catch((err) =>
      console.warn('[Firestore] Ledger sync failed:', err)
    );
  }

  getOfflineQueue(): LedgerTransaction[] {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }

  saveOfflineQueue(queue: LedgerTransaction[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(queue));
  }

  /**
   * Commit a transaction:
   * 1. Updates inventory counts and serials
   * 2. Adds transaction to ledger or offline queue
   */
  executeTransaction(txData: Omit<LedgerTransaction, 'id' | 'timestamp' | 'syncStatus'>): {
    transaction: LedgerTransaction;
    isQueuedOffline: boolean;
  } {
    const isOffline = this.isOffline();
    const syncStatus = isOffline ? 'QUEUED_OFFLINE' : 'SYNCED';
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timePart = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const datePart = txData.entryDate || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const timestamp = `${datePart} ${timePart}`;

    const tx: LedgerTransaction = {
      ...txData,
      id: `TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp,
      syncStatus,
    };

    // Update Inventory
    const inventory = this.getInventory();
    const itemIndex = inventory.findIndex(
      (item) => item.materialCode.toUpperCase() === tx.materialCode.toUpperCase() && item.subCategory === tx.subCategory
    );

    if (itemIndex >= 0) {
      const item = { ...inventory[itemIndex] };
      item.quantity = Math.max(0, item.quantity + tx.quantityDelta);
      item.lastUpdated = timestamp.slice(0, 16);

      // Handle serialized devices (single serial or bulk batch array)
      const incomingSerials: string[] = tx.serialNumbers && tx.serialNumbers.length > 0
        ? tx.serialNumbers
        : (tx.serialNumber && !tx.serialNumber.includes('Devices (Batch Intake)') ? [tx.serialNumber] : []);

      if (incomingSerials.length > 0 || item.isSerialized) {
        if (incomingSerials.length > 0) {
          item.isSerialized = true;
        }
        const serials = item.serialNumbers ? [...item.serialNumbers] : [];
        if (tx.quantityDelta < 0) {
          // Remove serials on allocation/consumption/transfer
          incomingSerials.forEach((sn) => {
            const sIdx = serials.indexOf(sn);
            if (sIdx >= 0) serials.splice(sIdx, 1);
          });
        } else if (tx.quantityDelta > 0) {
          // Add serials on receive/return
          incomingSerials.forEach((sn) => {
            if (!serials.includes(sn)) {
              serials.push(sn);
            }
          });
        }
        item.serialNumbers = serials;
        // CRITICAL FIX: NEVER overwrite item.quantity with serials.length!
        // item.quantity is already accurately updated via item.quantity = Math.max(0, item.quantity + tx.quantityDelta)
      }
      inventory[itemIndex] = item;
    } else if (tx.quantityDelta > 0) {
      // Create new inventory item entry if new material received in this category
      const newItem: InventoryItem = {
        id: `item-${Date.now()}`,
        materialCode: tx.materialCode.toUpperCase(),
        description: tx.materialDescription || tx.materialCode,
        subCategory: tx.subCategory,
        mainCategory: tx.mainCategory,
        quantity: tx.quantityDelta,
        unit: (tx.unit as InventoryItem['unit']) || 'PCS',
        isSerialized: Boolean(tx.serialNumber),
        serialNumbers: [],
        minThreshold: 5,
        lastUpdated: timestamp.slice(0, 16),
        binLocation: tx.locatorId || 'DEFAULT-BIN',
      };
      inventory.push(newItem);
    }
    this.saveInventory(inventory);

    // Save to Ledger
    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);

    // If offline, queue it for background sync
    if (isOffline) {
      const queue = this.getOfflineQueue();
      queue.push(tx);
      this.saveOfflineQueue(queue);
    }

    return { transaction: tx, isQueuedOffline: isOffline };
  }

  /**
   * Customer Issuances Management
   */
  getCustomerIssuances(): CustomerIssuance[] {
    if (typeof window === 'undefined') return INITIAL_CUSTOMER_ISSUANCES;
    const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMER_ISSUANCES);
    const MIGRATION_WIPE_ISSUANCE_SERIALS = 'SLT_PURGE_ISSUANCE_SERIALS_2026_V1';
    if (false as boolean) {
      localStorage.setItem(MIGRATION_WIPE_ISSUANCE_SERIALS, 'true');
      const base = saved ? JSON.parse(saved) : INITIAL_CUSTOMER_ISSUANCES;
      const cleaned = base.map((i: any) => ({ ...i, serialNumber: undefined }));
      this.saveCustomerIssuances(cleaned);
      return cleaned;
    }

    if (!saved) {
      this.saveCustomerIssuances(INITIAL_CUSTOMER_ISSUANCES);
      return INITIAL_CUSTOMER_ISSUANCES;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_CUSTOMER_ISSUANCES;
    }
  }

  saveCustomerIssuances(issuances: CustomerIssuance[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_ISSUANCES, JSON.stringify(issuances));
    // Fire-and-forget Firestore sync
    pushIssuancesToFirestore(issuances).catch((err) =>
      console.warn('[Firestore] Customer Issuances sync failed:', err)
    );
  }

  addCustomerIssuance(issuance: CustomerIssuance) {
    const list = this.getCustomerIssuances();
    list.unshift(issuance);
    this.saveCustomerIssuances(list);
  }

  /**
   * Process a customer equipment return / collection:
   * Per user requirement:
   * - "here collective means direct collect from the customer"
   * - "retunr means from the workshops return"
   * - "when the customer details clicked the return its directly need to add under the collective only (TCOPNC-C)"
   */
  processCustomerReturn(params: {
    issuanceId?: string;
    materialCode: string;
    materialDescription?: string;
    serialNumber?: string;
    quantity: number;
    unit?: string;
    returnType?: 'TCOPNC-C' | 'TCOPNC-R'; // Defaults to TCOPNC-C (Collective)
    returnDate: string; // YYYY-MM-DD
    itemCondition: 'GOOD_REUSABLE' | 'FAULTY_REPAIR' | 'SCRAP';
    accountNo: string;
    customerName: string;
    returnNotes?: string;
    operatorName: string;
    operatorId: string;
  }): { transaction: LedgerTransaction; updatedIssuance?: CustomerIssuance } {
    const {
      issuanceId,
      materialCode,
      materialDescription,
      serialNumber,
      quantity,
      unit = 'UNITS',
      returnType = 'TCOPNC-C', // Strictly Collective for direct customer returns!
      returnDate,
      itemCondition,
      accountNo,
      customerName,
      returnNotes,
      operatorName,
      operatorId,
    } = params;

    // 1. Update Customer Issuance in registry
    const issuances = this.getCustomerIssuances();
    let updatedIssuance: CustomerIssuance | undefined;
    const targetIdx = issuanceId 
      ? issuances.findIndex(i => i.id === issuanceId)
      : issuances.findIndex(i => 
          i.status === 'ACTIVE' && 
          ((serialNumber && i.serialNumber === serialNumber) || (i.accountNo === accountNo && i.materialCode === materialCode))
        );

    if (targetIdx >= 0) {
      issuances[targetIdx] = {
        ...issuances[targetIdx],
        status: 'RETURNED_DIRECT',
        returnDate,
        returnType,
        returnCondition: itemCondition,
        returnNotes,
        returnedBy: operatorName,
      };
      updatedIssuance = issuances[targetIdx];
      this.saveCustomerIssuances(issuances);
    }

    // 2. Direct stock credit into Collective (TCOPNC-C)
    const desc = materialDescription || (updatedIssuance?.materialDescription ?? materialCode);

    const result = this.executeTransaction({
      userId: operatorId,
      userName: operatorName,
      actionType: 'CUSTOMER_COLLECT',
      mainCategory: 'New Connection',
      subCategory: returnType, // 'TCOPNC-C'
      materialCode: materialCode.toUpperCase(),
      materialDescription: desc,
      quantityDelta: quantity,
      unit,
      serialNumber: serialNumber?.trim() || undefined,
      accountNo,
      customerName,
      entryDate: returnDate,
      itemCondition,
      reasonCode: 'Direct Customer Collection to Collective (TCOPNC-C)',
      notes: `Condition: ${itemCondition} | Directly collected from customer A/C ${accountNo} into Collective Stock (TCOPNC-C) | ${returnNotes || ''}`.trim(),
    });

    return { transaction: result.transaction, updatedIssuance };
  }

  /**
   * Product Management: Add New Product across any of the 5 categories
   */
  addProduct(
    itemData: Omit<InventoryItem, 'id' | 'lastUpdated'> & { id?: string },
    operatorName: string = 'Mr. Kanishka',
    operatorId: string = 'USR-KANISHKA'
  ): InventoryItem {
    const inventory = this.getInventory();
    const cleanCode = itemData.materialCode.toUpperCase().trim();
    
    // Check if item with same materialCode and subCategory already exists
    const existingIdx = inventory.findIndex(
      (i) => i.materialCode.toUpperCase() === cleanCode && i.subCategory === itemData.subCategory
    );

    const today = new Date().toISOString().slice(0, 10);
    let finalItem: InventoryItem;

    if (existingIdx >= 0) {
      // Merge / increase quantity
      const existing = inventory[existingIdx];
      const mergedSerials = itemData.serialNumbers
        ? Array.from(new Set([...(existing.serialNumbers || []), ...itemData.serialNumbers]))
        : existing.serialNumbers;

      finalItem = {
        ...existing,
        ...itemData,
        id: existing.id,
        quantity: existing.quantity + itemData.quantity,
        serialNumbers: mergedSerials,
        lastUpdated: today,
      };
      inventory[existingIdx] = finalItem;
    } else {
      finalItem = {
        ...itemData,
        id: itemData.id || `item-prod-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        materialCode: cleanCode,
        quantity: Math.max(0, itemData.quantity || 0),
        receiving: itemData.receiving || 0,
        inbound: itemData.inbound || 0,
        minThreshold: itemData.minThreshold ?? 5,
        binLocation: itemData.binLocation || 'BIN-01',
        lastUpdated: today,
      };
      inventory.unshift(finalItem);
    }

    this.saveInventory(inventory);

    // Audit log
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const tx: LedgerTransaction = {
      id: `TX-ADD-${Date.now()}`,
      timestamp,
      entryDate: today,
      userId: operatorId,
      userName: operatorName,
      actionType: 'PRODUCT_CREATE',
      mainCategory: finalItem.mainCategory,
      subCategory: finalItem.subCategory,
      materialCode: finalItem.materialCode,
      materialDescription: finalItem.description,
      quantityDelta: finalItem.quantity,
      unit: finalItem.unit,
      notes: `New product SKU added: ${finalItem.materialCode} in ${finalItem.subCategory} category (${finalItem.quantity} ${finalItem.unit}).`,
      syncStatus: this.isOffline() ? 'QUEUED_OFFLINE' : 'SYNCED',
    };

    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);

    return finalItem;
  }

  /**
   * Product Management: Edit Product
   */
  updateProduct(
    id: string,
    updates: Partial<InventoryItem>,
    operatorName: string = 'Mr. Kanishka',
    operatorId: string = 'USR-KANISHKA'
  ): InventoryItem {
    const inventory = this.getInventory();
    const idx = inventory.findIndex((i) => i.id === id);
    if (idx < 0) {
      throw new Error(`Product with ID "${id}" was not found in active inventory.`);
    }

    const oldItem = inventory[idx];
    const oldQty = oldItem.quantity;
    const today = new Date().toISOString().slice(0, 10);

    const updatedItem: InventoryItem = {
      ...oldItem,
      ...updates,
      materialCode: (updates.materialCode || oldItem.materialCode).toUpperCase().trim(),
      lastUpdated: today,
    };

    // Preserves explicit quantity set by user

    inventory[idx] = updatedItem;
    this.saveInventory(inventory);

    const delta = (updatedItem.quantity ?? oldQty) - oldQty;
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const tx: LedgerTransaction = {
      id: `TX-EDIT-${Date.now()}`,
      timestamp,
      entryDate: today,
      userId: operatorId,
      userName: operatorName,
      actionType: 'PRODUCT_UPDATE',
      mainCategory: updatedItem.mainCategory,
      subCategory: updatedItem.subCategory,
      materialCode: updatedItem.materialCode,
      materialDescription: updatedItem.description,
      quantityDelta: delta,
      unit: updatedItem.unit,
      notes: `Product updated: ${updatedItem.materialCode} (Stock changed by ${delta >= 0 ? '+' : ''}${delta} ${updatedItem.unit}).`,
      syncStatus: this.isOffline() ? 'QUEUED_OFFLINE' : 'SYNCED',
    };

    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);

    return updatedItem;
  }

  /**
   * Product Management: Delete Product
   */
  deleteProduct(
    id: string,
    operatorName: string = 'Mr. Kanishka',
    operatorId: string = 'USR-KANISHKA'
  ): boolean {
    const inventory = this.getInventory();
    const target = inventory.find((i) => i.id === id);
    if (!target) return false;

    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const timestamp = `${today} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const tx: LedgerTransaction = {
      id: `TX-DEL-${Date.now()}`,
      timestamp,
      entryDate: today,
      userId: operatorId,
      userName: operatorName,
      actionType: 'PRODUCT_DELETE',
      mainCategory: target.mainCategory,
      subCategory: target.subCategory,
      materialCode: target.materialCode,
      materialDescription: target.description,
      quantityDelta: -target.quantity,
      unit: target.unit,
      notes: `Product SKU deleted: ${target.materialCode} (${target.description}) removed from ${target.subCategory}.`,
      syncStatus: this.isOffline() ? 'QUEUED_OFFLINE' : 'SYNCED',
    };

    const updated = inventory.filter((i) => i.id !== id);
    this.saveInventory(updated);

    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);

    return true;
  }

  /**
   * Inter-Branch & Inter-District Stock Transfers (Move Order #)
   */
  getTransfers(): StockTransfer[] {
    if (typeof window === 'undefined') return INITIAL_TRANSFERS;
    const saved = localStorage.getItem(STORAGE_KEYS.TRANSFERS);
    if (!saved) {
      this.saveTransfers(INITIAL_TRANSFERS);
      return INITIAL_TRANSFERS;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_TRANSFERS;
    }
  }

  saveTransfers(transfers: StockTransfer[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(transfers));
    // Fire-and-forget Firestore sync
    pushTransfersToFirestore(transfers).catch((err) =>
      console.warn('[Firestore] Transfers sync failed:', err)
    );
  }

  /**
   * Execute an Inter-Branch / Inter-District Transfer across any of the 5 categories
   * Decrements stock and creates an immutable Move Order record and Ledger transaction.
   */
  executeTransfer(params: {
    moveOrderNo: string;
    subCategory: SubCategoryCode;
    materialCode: string;
    quantity: number;
    serialNumbers?: string[];
    destinationDistrict: string;
    destinationBranch: string;
    dispatchOfficer: string;
    carrierVehicle?: string;
    notes?: string;
    transferDate?: string;
    operatorId?: string;
    operatorName?: string;
  }): { transfer: StockTransfer; transaction: LedgerTransaction } {
    const {
      moveOrderNo,
      subCategory,
      materialCode,
      quantity,
      serialNumbers = [],
      destinationDistrict,
      destinationBranch,
      dispatchOfficer,
      carrierVehicle,
      notes,
      transferDate = new Date().toISOString().slice(0, 10),
      operatorId = 'USR-KANISHKA',
      operatorName = 'Mr. Kanishka',
    } = params;

    if (!moveOrderNo || !moveOrderNo.trim()) {
      throw new Error('Move Order Number is mandatory for stock transfers.');
    }
    if (quantity <= 0) {
      throw new Error('Transfer quantity must be greater than zero.');
    }

    const inventory = this.getInventory();
    const itemIndex = inventory.findIndex(
      (i) => i.subCategory === subCategory && i.materialCode.toUpperCase() === materialCode.toUpperCase().trim()
    );

    if (itemIndex < 0) {
      throw new Error(`Material "${materialCode}" was not found in category "${subCategory}".`);
    }

    const item = inventory[itemIndex];
    if (item.quantity < quantity) {
      throw new Error(
        `Insufficient on-hand stock for ${item.materialCode}. Available: ${item.quantity} ${item.unit}, Requested: ${quantity} ${item.unit}.`
      );
    }

    // Deduct stock
    item.quantity -= quantity;
    item.lastUpdated = transferDate;

    // Handle serials removal if serialized
    if (item.isSerialized && serialNumbers.length > 0) {
      const serialSet = new Set(serialNumbers);
      item.serialNumbers = (item.serialNumbers || []).filter((s) => !serialSet.has(s));
    }

    inventory[itemIndex] = item;
    this.saveInventory(inventory);

    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timestamp = `${transferDate} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    // Create StockTransfer object
    const transfer: StockTransfer = {
      id: `TR-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      moveOrderNo: moveOrderNo.trim().toUpperCase(),
      transferDate,
      timestamp,
      subCategory,
      mainCategory: item.mainCategory,
      materialCode: item.materialCode,
      materialDescription: item.description,
      quantity,
      unit: item.unit,
      isSerialized: item.isSerialized,
      serialNumbers: serialNumbers.length > 0 ? serialNumbers : undefined,
      destinationDistrict,
      destinationBranch,
      dispatchOfficer,
      carrierVehicle,
      notes: notes?.trim() || `Inter-branch stock transfer to ${destinationBranch} (${destinationDistrict}) under Move Order #${moveOrderNo.trim().toUpperCase()}.`,
      status: 'DISPATCHED',
    };

    const transfers = this.getTransfers();
    transfers.unshift(transfer);
    this.saveTransfers(transfers);

    // Write to immutable Audit Ledger
    const tx: LedgerTransaction = {
      id: `TX-TR-${Date.now()}`,
      timestamp,
      entryDate: transferDate,
      userId: operatorId,
      userName: operatorName,
      actionType: 'INTER_BRANCH_TRANSFER',
      mainCategory: item.mainCategory,
      subCategory: item.subCategory,
      materialCode: item.materialCode,
      materialDescription: item.description,
      quantityDelta: -quantity,
      unit: item.unit,
      serialNumber: serialNumbers.length > 0 ? serialNumbers.join(', ') : undefined,
      moveOrderNo: transfer.moveOrderNo,
      destinationDistrict,
      destinationBranch,
      notes: `Move Order #${transfer.moveOrderNo} to ${destinationBranch} (${destinationDistrict})${carrierVehicle ? ` | Carrier: ${carrierVehicle}` : ''}`,
      syncStatus: this.isOffline() ? 'QUEUED_OFFLINE' : 'SYNCED',
    };

    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);

    return { transfer, transaction: tx };
  }

  /**
   * Sync all offline queued transactions when network is restored
   */
  syncOfflineQueue(): { syncedCount: number } {
    const queue = this.getOfflineQueue();
    if (queue.length === 0) return { syncedCount: 0 };

    const ledger = this.getLedger();
    const syncedIds = new Set(queue.map(q => q.id));

    const updatedLedger = ledger.map(item => {
      if (syncedIds.has(item.id)) {
        return { ...item, syncStatus: 'SYNCED' as const };
      }
      return item;
    });

    this.saveLedger(updatedLedger);
    this.saveOfflineQueue([]);
    return { syncedCount: queue.length };
  }

  /**
   * Reset data to initial demo state
   */
  resetData() {
    this.saveInventory(INITIAL_INVENTORY);
    this.saveLedger(INITIAL_LEDGER);
    this.saveCustomerIssuances(INITIAL_CUSTOMER_ISSUANCES);
    this.saveTransfers(INITIAL_TRANSFERS);
    this.saveOfflineQueue([]);
  }

  /**
   * Authentication Session Management
   */
  getAuthSession(): { email: string; name: string; loggedInAt: string } | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    // Compulsory fresh authentication on every browser refresh/reload
    return false;
  }

  async login(email: string, password: string): Promise<{ success: boolean; user?: UserPersona; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    let users = this.getUsers();
    let found = users.find(
      u => u.email.toLowerCase() === cleanEmail && (u.password || 'tech123') === cleanPass
    );

    // If not found in local cache, query live Firestore database directly
    if (!found) {
      try {
        const remoteUsers = await fetchUsersFromFirestore();
        if (remoteUsers && remoteUsers.length > 0) {
          this.setLiveUsers(remoteUsers);
          users = remoteUsers;
          found = users.find(
            u => u.email.toLowerCase() === cleanEmail && (u.password || 'tech123') === cleanPass
          );
        }
      } catch (err) {
        console.warn('[Firestore] Remote user verification error:', err);
      }
    }

    if (found) {
      this.setUserOnlineStatus(found.id, true);
      const updatedUser = { ...found, isOnline: true, lastActive: 'Just now' };

      const session = {
        email: cleanEmail,
        name: found.name,
        role: found.role,
        userId: found.id,
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session));
      this.setActiveUser(updatedUser);
      return { success: true, user: updatedUser };
    }

    return {
      success: false,
      error: 'Invalid SLT credentials. Please contact Kanishka IBT or Pranith (0774726136) for password reset.',
    };
  }

  logout(): void {
    const active = this.getActiveUser();
    if (active && active.id) {
      this.setUserOnlineStatus(active.id, false);
    }
    localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    } catch {
      // safe fallback
    }
  }

  /**
   * System Duplicate & Security Alerts
   */
  getSystemAlerts(): SystemAlert[] {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem(STORAGE_KEYS.SYSTEM_ALERTS);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }

  saveSystemAlerts(alerts: SystemAlert[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.SYSTEM_ALERTS, JSON.stringify(alerts));
  }

  addSystemAlert(alert: Omit<SystemAlert, 'id' | 'timestamp' | 'resolved'>): SystemAlert {
    const alerts = this.getSystemAlerts();
    const newAlert: SystemAlert = {
      ...alert,
      id: `ALT-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      resolved: false,
    };
    alerts.unshift(newAlert);
    this.saveSystemAlerts(alerts);
    return newAlert;
  }

  resolveSystemAlert(alertId: string, resolvedBy: string): void {
    const alerts = this.getSystemAlerts().map(a => {
      if (a.id === alertId) {
        return {
          ...a,
          resolved: true,
          resolvedAt: new Date().toISOString(),
          resolvedBy,
        };
      }
      return a;
    });
    this.saveSystemAlerts(alerts);
  }

  getUnreadAlertsCount(): number {
    return this.getSystemAlerts().filter(a => !a.resolved).length;
  }

  /**
   * 30-Day Audit Ledger Retention & Auto-Prune
   */
  /**
   * Check records older than N days without downloading or deleting
   */
  getLedgerRecordsOlderThan(days: number = 30): LedgerTransaction[] {
    const ledger = this.getLedger();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    const cutoffTime = cutoffDate.getTime();

    return ledger.filter((item) => {
      const itemTime = new Date(item.entryDate || item.timestamp).getTime();
      return !isNaN(itemTime) && itemTime < cutoffTime;
    });
  }

  /**
   * Reset database back to official fresh baseline with accurate on-hand stock
   */
  resetToFreshDatabase(): void {
    if (typeof window === 'undefined') return;
    const fresh = INITIAL_INVENTORY.map((item) => ({
      ...item,
      serialNumbers: [],
    }));
    this.saveInventory(fresh);
    this.saveLedger([]);
    this.saveCustomerIssuances([]);
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify([]));
    this.saveOfflineQueue([]);
  }

  /**
   * 30-Day Audit Ledger Retention & Auto-Prune (Only called on explicit user action)
   */
  pruneLedgerOlderThan(days: number = 30): { pruned: LedgerTransaction[]; remaining: LedgerTransaction[] } {
    const ledger = this.getLedger();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    const cutoffTime = cutoffDate.getTime();

    const pruned: LedgerTransaction[] = [];
    const remaining: LedgerTransaction[] = [];

    for (const item of ledger) {
      const itemTime = new Date(item.entryDate || item.timestamp).getTime();
      if (!isNaN(itemTime) && itemTime < cutoffTime) {
        pruned.push(item);
      } else {
        remaining.push(item);
      }
    }

    if (pruned.length > 0) {
      this.saveLedger(remaining);
    }

    return { pruned, remaining };
  }
}

export const storageService = new StorageService();

