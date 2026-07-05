import * as SQLite from 'expo-sqlite';
import { 
  CREATE_EVENTS_TABLE, 
  CREATE_COMMITMENTS_TABLE, 
  CREATE_REFLECTIONS_TABLE,
  CREATE_SETTINGS_TABLE
} from './schema';

// Open the local SQLite database
export const db = SQLite.openDatabaseSync('ledger.db');

export const initDb = () => {
  db.withTransactionSync(() => {
    db.execSync(CREATE_EVENTS_TABLE);
    db.execSync(CREATE_COMMITMENTS_TABLE);
    db.execSync(CREATE_REFLECTIONS_TABLE);
    db.execSync(CREATE_SETTINGS_TABLE);
  });
};
